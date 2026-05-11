// server/_core/index.ts
import "dotenv/config";
import express3 from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";

// shared/const.ts
var COOKIE_NAME = "app_session_id";
var ONE_YEAR_MS = 1e3 * 60 * 60 * 24 * 365;
var AXIOS_TIMEOUT_MS = 3e4;
var UNAUTHED_ERR_MSG = "Please login (10001)";
var NOT_ADMIN_ERR_MSG = "You do not have required permission (10002)";

// server/db.ts
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";

// drizzle/schema.ts
import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, json } from "drizzle-orm/mysql-core";
var users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  creditBalance: int("creditBalance").default(0).notNull(),
  stripeCustomerId: varchar("stripeCustomerId", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull()
});
var creditTransactions = mysqlTable("credit_transactions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["purchase", "spend"]).notNull(),
  credits: int("credits").notNull(),
  description: varchar("description", { length: 256 }),
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 128 }),
  stripeSessionId: varchar("stripeSessionId", { length: 128 }),
  createdAt: timestamp("createdAt").defaultNow().notNull()
});
var pdfExports = mysqlTable("pdf_exports", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  calculatorType: varchar("calculatorType", { length: 64 }).notNull(),
  calculatorName: varchar("calculatorName", { length: 128 }).notNull(),
  watermarked: int("watermarked").default(1).notNull(),
  // 1 = watermarked (free), 0 = clean (1 credit)
  creditsSpent: int("creditsSpent").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull()
});
var calculationHistory = mysqlTable("calculation_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  sessionId: varchar("sessionId", { length: 128 }),
  calculatorType: varchar("calculatorType", { length: 64 }).notNull(),
  calculatorName: varchar("calculatorName", { length: 128 }).notNull(),
  inputs: json("inputs").notNull(),
  result: json("result").notNull(),
  shareToken: varchar("shareToken", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull()
});
var userPreferences = mysqlTable("user_preferences", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  theme: mysqlEnum("theme", ["light", "dark"]).default("light").notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull()
});

// server/_core/env.ts
var ENV = {
  appId: process.env.VITE_APP_ID ?? "",
  cookieSecret: process.env.JWT_SECRET ?? "",
  databaseUrl: process.env.DATABASE_URL ?? "",
  oAuthServerUrl: process.env.OAUTH_SERVER_URL ?? "",
  ownerOpenId: process.env.OWNER_OPEN_ID ?? "",
  isProduction: process.env.NODE_ENV === "production",
  forgeApiUrl: process.env.BUILT_IN_FORGE_API_URL ?? "",
  forgeApiKey: process.env.BUILT_IN_FORGE_API_KEY ?? ""
};

// server/db.ts
var _db = null;
async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}
async function upsertUser(user) {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }
  try {
    const values = {
      openId: user.openId
    };
    const updateSet = {};
    const textFields = ["name", "email", "loginMethod"];
    const assignNullable = (field) => {
      const value = user[field];
      if (value === void 0) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };
    textFields.forEach(assignNullable);
    if (user.lastSignedIn !== void 0) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== void 0) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }
    if (!values.lastSignedIn) {
      values.lastSignedIn = /* @__PURE__ */ new Date();
    }
    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = /* @__PURE__ */ new Date();
    }
    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}
async function getUserByOpenId(openId) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return void 0;
  }
  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);
  return result.length > 0 ? result[0] : void 0;
}

// server/_core/cookies.ts
function isSecureRequest(req) {
  if (req.protocol === "https") return true;
  const forwardedProto = req.headers["x-forwarded-proto"];
  if (!forwardedProto) return false;
  const protoList = Array.isArray(forwardedProto) ? forwardedProto : forwardedProto.split(",");
  return protoList.some((proto) => proto.trim().toLowerCase() === "https");
}
function getSessionCookieOptions(req) {
  return {
    httpOnly: true,
    path: "/",
    sameSite: "none",
    secure: isSecureRequest(req)
  };
}

// shared/_core/errors.ts
var HttpError = class extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.name = "HttpError";
  }
};
var ForbiddenError = (msg) => new HttpError(403, msg);

// server/_core/sdk.ts
import axios from "axios";
import { parse as parseCookieHeader } from "cookie";
import { SignJWT, jwtVerify } from "jose";
var isNonEmptyString = (value) => typeof value === "string" && value.length > 0;
var EXCHANGE_TOKEN_PATH = `/webdev.v1.WebDevAuthPublicService/ExchangeToken`;
var GET_USER_INFO_PATH = `/webdev.v1.WebDevAuthPublicService/GetUserInfo`;
var GET_USER_INFO_WITH_JWT_PATH = `/webdev.v1.WebDevAuthPublicService/GetUserInfoWithJwt`;
var OAuthService = class {
  constructor(client) {
    this.client = client;
    console.log("[OAuth] Initialized with baseURL:", ENV.oAuthServerUrl);
    if (!ENV.oAuthServerUrl) {
      console.error(
        "[OAuth] ERROR: OAUTH_SERVER_URL is not configured! Set OAUTH_SERVER_URL environment variable."
      );
    }
  }
  decodeState(state) {
    const redirectUri = atob(state);
    return redirectUri;
  }
  async getTokenByCode(code, state) {
    const payload = {
      clientId: ENV.appId,
      grantType: "authorization_code",
      code,
      redirectUri: this.decodeState(state)
    };
    const { data } = await this.client.post(
      EXCHANGE_TOKEN_PATH,
      payload
    );
    return data;
  }
  async getUserInfoByToken(token) {
    const { data } = await this.client.post(
      GET_USER_INFO_PATH,
      {
        accessToken: token.accessToken
      }
    );
    return data;
  }
};
var createOAuthHttpClient = () => axios.create({
  baseURL: ENV.oAuthServerUrl,
  timeout: AXIOS_TIMEOUT_MS
});
var SDKServer = class {
  client;
  oauthService;
  constructor(client = createOAuthHttpClient()) {
    this.client = client;
    this.oauthService = new OAuthService(this.client);
  }
  deriveLoginMethod(platforms, fallback) {
    if (fallback && fallback.length > 0) return fallback;
    if (!Array.isArray(platforms) || platforms.length === 0) return null;
    const set = new Set(
      platforms.filter((p) => typeof p === "string")
    );
    if (set.has("REGISTERED_PLATFORM_EMAIL")) return "email";
    if (set.has("REGISTERED_PLATFORM_GOOGLE")) return "google";
    if (set.has("REGISTERED_PLATFORM_APPLE")) return "apple";
    if (set.has("REGISTERED_PLATFORM_MICROSOFT") || set.has("REGISTERED_PLATFORM_AZURE"))
      return "microsoft";
    if (set.has("REGISTERED_PLATFORM_GITHUB")) return "github";
    const first = Array.from(set)[0];
    return first ? first.toLowerCase() : null;
  }
  /**
   * Exchange OAuth authorization code for access token
   * @example
   * const tokenResponse = await sdk.exchangeCodeForToken(code, state);
   */
  async exchangeCodeForToken(code, state) {
    return this.oauthService.getTokenByCode(code, state);
  }
  /**
   * Get user information using access token
   * @example
   * const userInfo = await sdk.getUserInfo(tokenResponse.accessToken);
   */
  async getUserInfo(accessToken) {
    const data = await this.oauthService.getUserInfoByToken({
      accessToken
    });
    const loginMethod = this.deriveLoginMethod(
      data?.platforms,
      data?.platform ?? data.platform ?? null
    );
    return {
      ...data,
      platform: loginMethod,
      loginMethod
    };
  }
  parseCookies(cookieHeader) {
    if (!cookieHeader) {
      return /* @__PURE__ */ new Map();
    }
    const parsed = parseCookieHeader(cookieHeader);
    return new Map(Object.entries(parsed));
  }
  getSessionSecret() {
    const secret = ENV.cookieSecret;
    return new TextEncoder().encode(secret);
  }
  /**
   * Create a session token for a Manus user openId
   * @example
   * const sessionToken = await sdk.createSessionToken(userInfo.openId);
   */
  async createSessionToken(openId, options = {}) {
    return this.signSession(
      {
        openId,
        appId: ENV.appId,
        name: options.name || ""
      },
      options
    );
  }
  async signSession(payload, options = {}) {
    const issuedAt = Date.now();
    const expiresInMs = options.expiresInMs ?? ONE_YEAR_MS;
    const expirationSeconds = Math.floor((issuedAt + expiresInMs) / 1e3);
    const secretKey = this.getSessionSecret();
    return new SignJWT({
      openId: payload.openId,
      appId: payload.appId,
      name: payload.name
    }).setProtectedHeader({ alg: "HS256", typ: "JWT" }).setExpirationTime(expirationSeconds).sign(secretKey);
  }
  async verifySession(cookieValue) {
    if (!cookieValue) {
      console.warn("[Auth] Missing session cookie");
      return null;
    }
    try {
      const secretKey = this.getSessionSecret();
      const { payload } = await jwtVerify(cookieValue, secretKey, {
        algorithms: ["HS256"]
      });
      const { openId, appId, name } = payload;
      if (!isNonEmptyString(openId) || !isNonEmptyString(appId) || !isNonEmptyString(name)) {
        console.warn("[Auth] Session payload missing required fields");
        return null;
      }
      return {
        openId,
        appId,
        name
      };
    } catch (error) {
      console.warn("[Auth] Session verification failed", String(error));
      return null;
    }
  }
  async getUserInfoWithJwt(jwtToken) {
    const payload = {
      jwtToken,
      projectId: ENV.appId
    };
    const { data } = await this.client.post(
      GET_USER_INFO_WITH_JWT_PATH,
      payload
    );
    const loginMethod = this.deriveLoginMethod(
      data?.platforms,
      data?.platform ?? data.platform ?? null
    );
    return {
      ...data,
      platform: loginMethod,
      loginMethod
    };
  }
  async authenticateRequest(req) {
    const cookies = this.parseCookies(req.headers.cookie);
    const sessionCookie = cookies.get(COOKIE_NAME);
    const session = await this.verifySession(sessionCookie);
    if (!session) {
      throw ForbiddenError("Invalid session cookie");
    }
    const sessionUserId = session.openId;
    const signedInAt = /* @__PURE__ */ new Date();
    let user = await getUserByOpenId(sessionUserId);
    if (!user) {
      try {
        const userInfo = await this.getUserInfoWithJwt(sessionCookie ?? "");
        await upsertUser({
          openId: userInfo.openId,
          name: userInfo.name || null,
          email: userInfo.email ?? null,
          loginMethod: userInfo.loginMethod ?? userInfo.platform ?? null,
          lastSignedIn: signedInAt
        });
        user = await getUserByOpenId(userInfo.openId);
      } catch (error) {
        console.error("[Auth] Failed to sync user from OAuth:", error);
        throw ForbiddenError("Failed to sync user info");
      }
    }
    if (!user) {
      throw ForbiddenError("User not found");
    }
    await upsertUser({
      openId: user.openId,
      lastSignedIn: signedInAt
    });
    return user;
  }
};
var sdk = new SDKServer();

// server/_core/oauth.ts
function getQueryParam(req, key) {
  const value = req.query[key];
  return typeof value === "string" ? value : void 0;
}
function registerOAuthRoutes(app) {
  app.get("/api/oauth/callback", async (req, res) => {
    const code = getQueryParam(req, "code");
    const state = getQueryParam(req, "state");
    if (!code || !state) {
      res.status(400).json({ error: "code and state are required" });
      return;
    }
    try {
      const tokenResponse = await sdk.exchangeCodeForToken(code, state);
      const userInfo = await sdk.getUserInfo(tokenResponse.accessToken);
      if (!userInfo.openId) {
        res.status(400).json({ error: "openId missing from user info" });
        return;
      }
      await upsertUser({
        openId: userInfo.openId,
        name: userInfo.name || null,
        email: userInfo.email ?? null,
        loginMethod: userInfo.loginMethod ?? userInfo.platform ?? null,
        lastSignedIn: /* @__PURE__ */ new Date()
      });
      const sessionToken = await sdk.createSessionToken(userInfo.openId, {
        name: userInfo.name || "",
        expiresInMs: ONE_YEAR_MS
      });
      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
      res.redirect(302, "/");
    } catch (error) {
      console.error("[OAuth] Callback failed", error);
      res.status(500).json({ error: "OAuth callback failed" });
    }
  });
}

// server/_core/storageProxy.ts
function registerStorageProxy(app) {
  app.get("/manus-storage/*", async (req, res) => {
    const key = req.params[0];
    if (!key) {
      res.status(400).send("Missing storage key");
      return;
    }
    if (!ENV.forgeApiUrl || !ENV.forgeApiKey) {
      res.status(500).send("Storage proxy not configured");
      return;
    }
    try {
      const forgeUrl = new URL(
        "v1/storage/presign/get",
        ENV.forgeApiUrl.replace(/\/+$/, "") + "/"
      );
      forgeUrl.searchParams.set("path", key);
      const forgeResp = await fetch(forgeUrl, {
        headers: { Authorization: `Bearer ${ENV.forgeApiKey}` }
      });
      if (!forgeResp.ok) {
        const body = await forgeResp.text().catch(() => "");
        console.error(`[StorageProxy] forge error: ${forgeResp.status} ${body}`);
        res.status(502).send("Storage backend error");
        return;
      }
      const { url } = await forgeResp.json();
      if (!url) {
        res.status(502).send("Empty signed URL from backend");
        return;
      }
      res.set("Cache-Control", "no-store");
      res.redirect(307, url);
    } catch (err) {
      console.error("[StorageProxy] failed:", err);
      res.status(502).send("Storage proxy error");
    }
  });
}

// server/stripe/webhook.ts
import express from "express";
import Stripe from "stripe";
import { eq as eq2 } from "drizzle-orm";

// server/stripe/products.ts
var CREDIT_BUNDLES = [
  {
    id: "starter",
    name: "Starter Pack",
    credits: 10,
    priceUsd: 4.99,
    description: "10 watermark-free PDF exports",
    popular: false
  },
  {
    id: "value",
    name: "Value Pack",
    credits: 50,
    priceUsd: 19.99,
    description: "50 watermark-free PDF exports",
    popular: true
  },
  {
    id: "pro",
    name: "Pro Pack",
    credits: 100,
    priceUsd: 34.99,
    description: "100 watermark-free PDF exports",
    popular: false
  }
];
function getBundleById(id) {
  return CREDIT_BUNDLES.find((b) => b.id === id);
}
var TLC_CLEAN_EXPORT_PRODUCT = {
  id: "tlc_clean_export",
  name: "TLC Clean Export",
  priceUsd: 1,
  description: "Remove the Terbit watermark from your Total Landed Cost PDF report (single export)"
};

// server/stripe/webhook.ts
function registerStripeWebhook(app) {
  app.post(
    "/api/stripe/webhook",
    express.raw({ type: "application/json" }),
    async (req, res) => {
      const stripeKey = process.env.STRIPE_SECRET_KEY;
      const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
      if (!stripeKey || !webhookSecret) {
        console.error("[Stripe Webhook] Missing Stripe keys");
        return res.status(500).json({ error: "Stripe not configured" });
      }
      const stripe = new Stripe(stripeKey, { apiVersion: "2026-04-22.dahlia" });
      const sig = req.headers["stripe-signature"];
      let event;
      try {
        event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
      } catch (err) {
        console.error("[Stripe Webhook] Signature verification failed:", err.message);
        return res.status(400).json({ error: "Invalid signature" });
      }
      console.log(`[Stripe Webhook] Event: ${event.type} (${event.id})`);
      if (event.id.startsWith("evt_test_")) {
        console.log("[Stripe Webhook] Test event detected, returning verification response");
        return res.json({ verified: true });
      }
      try {
        if (event.type === "checkout.session.completed") {
          const session = event.data.object;
          const purchaseType = session.metadata?.purchase_type ?? "credit_bundle";
          if (purchaseType === "tlc_clean_export") {
            await fulfillTlcCleanExport(session);
          } else {
            await fulfillCreditPurchase(session);
          }
        }
      } catch (err) {
        console.error("[Stripe Webhook] Fulfillment error:", err);
        return res.status(500).json({ error: "Fulfillment failed" });
      }
      return res.json({ received: true });
    }
  );
}
async function fulfillTlcCleanExport(session) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const userId = parseInt(session.metadata?.user_id ?? "0", 10);
  const exportToken = session.metadata?.export_token ?? "";
  if (!userId || !exportToken) {
    console.error("[Stripe Webhook] TLC export: missing metadata", { userId, exportToken });
    return;
  }
  await db.insert(pdfExports).values({
    userId,
    calculatorType: `paid:${exportToken}`,
    calculatorName: "Total Landed Cost Calculator",
    watermarked: 0,
    creditsSpent: 0
  });
  console.log(`[Stripe Webhook] TLC clean export fulfilled: user ${userId}, token ${exportToken}`);
}
async function fulfillCreditPurchase(session) {
  const db = await getDb();
  if (!db) throw new Error("Database unavailable");
  const userId = parseInt(session.metadata?.user_id ?? "0", 10);
  const bundleId = session.metadata?.bundle_id ?? "";
  const bundle = getBundleById(bundleId);
  if (!userId || !bundle) {
    console.error("[Stripe Webhook] Missing metadata:", { userId, bundleId });
    return;
  }
  const existing = await db.select({ id: creditTransactions.id }).from(creditTransactions).where(eq2(creditTransactions.stripeSessionId, session.id)).limit(1);
  if (existing.length > 0) {
    console.log("[Stripe Webhook] Already fulfilled session:", session.id);
    return;
  }
  const userRow = await db.select({ creditBalance: users.creditBalance, stripeCustomerId: users.stripeCustomerId }).from(users).where(eq2(users.id, userId)).limit(1);
  const currentBalance = userRow[0]?.creditBalance ?? 0;
  const newBalance = currentBalance + bundle.credits;
  await db.update(users).set({
    creditBalance: newBalance,
    stripeCustomerId: session.customer ?? userRow[0]?.stripeCustomerId
  }).where(eq2(users.id, userId));
  await db.insert(creditTransactions).values({
    userId,
    type: "purchase",
    credits: bundle.credits,
    description: `Purchased ${bundle.name} (${bundle.credits} credits)`,
    stripePaymentIntentId: session.payment_intent ?? void 0,
    stripeSessionId: session.id
  });
  console.log(`[Stripe Webhook] Fulfilled: user ${userId} +${bundle.credits} credits (balance: ${newBalance})`);
}

// server/_core/systemRouter.ts
import { z } from "zod";

// server/_core/notification.ts
import { TRPCError } from "@trpc/server";
var TITLE_MAX_LENGTH = 1200;
var CONTENT_MAX_LENGTH = 2e4;
var trimValue = (value) => value.trim();
var isNonEmptyString2 = (value) => typeof value === "string" && value.trim().length > 0;
var buildEndpointUrl = (baseUrl) => {
  const normalizedBase = baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`;
  return new URL(
    "webdevtoken.v1.WebDevService/SendNotification",
    normalizedBase
  ).toString();
};
var validatePayload = (input) => {
  if (!isNonEmptyString2(input.title)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification title is required."
    });
  }
  if (!isNonEmptyString2(input.content)) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Notification content is required."
    });
  }
  const title = trimValue(input.title);
  const content = trimValue(input.content);
  if (title.length > TITLE_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification title must be at most ${TITLE_MAX_LENGTH} characters.`
    });
  }
  if (content.length > CONTENT_MAX_LENGTH) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: `Notification content must be at most ${CONTENT_MAX_LENGTH} characters.`
    });
  }
  return { title, content };
};
async function notifyOwner(payload) {
  const { title, content } = validatePayload(payload);
  if (!ENV.forgeApiUrl) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service URL is not configured."
    });
  }
  if (!ENV.forgeApiKey) {
    throw new TRPCError({
      code: "INTERNAL_SERVER_ERROR",
      message: "Notification service API key is not configured."
    });
  }
  const endpoint = buildEndpointUrl(ENV.forgeApiUrl);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        accept: "application/json",
        authorization: `Bearer ${ENV.forgeApiKey}`,
        "content-type": "application/json",
        "connect-protocol-version": "1"
      },
      body: JSON.stringify({ title, content })
    });
    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      console.warn(
        `[Notification] Failed to notify owner (${response.status} ${response.statusText})${detail ? `: ${detail}` : ""}`
      );
      return false;
    }
    return true;
  } catch (error) {
    console.warn("[Notification] Error calling notification service:", error);
    return false;
  }
}

// server/_core/trpc.ts
import { initTRPC, TRPCError as TRPCError2 } from "@trpc/server";
import superjson from "superjson";
var t = initTRPC.context().create({
  transformer: superjson
});
var router = t.router;
var publicProcedure = t.procedure;
var requireUser = t.middleware(async (opts) => {
  const { ctx, next } = opts;
  if (!ctx.user) {
    throw new TRPCError2({ code: "UNAUTHORIZED", message: UNAUTHED_ERR_MSG });
  }
  return next({
    ctx: {
      ...ctx,
      user: ctx.user
    }
  });
});
var protectedProcedure = t.procedure.use(requireUser);
var adminProcedure = t.procedure.use(
  t.middleware(async (opts) => {
    const { ctx, next } = opts;
    if (!ctx.user || ctx.user.role !== "admin") {
      throw new TRPCError2({ code: "FORBIDDEN", message: NOT_ADMIN_ERR_MSG });
    }
    return next({
      ctx: {
        ...ctx,
        user: ctx.user
      }
    });
  })
);

// server/_core/systemRouter.ts
var systemRouter = router({
  health: publicProcedure.input(
    z.object({
      timestamp: z.number().min(0, "timestamp cannot be negative")
    })
  ).query(() => ({
    ok: true
  })),
  notifyOwner: adminProcedure.input(
    z.object({
      title: z.string().min(1, "title is required"),
      content: z.string().min(1, "content is required")
    })
  ).mutation(async ({ input }) => {
    const delivered = await notifyOwner(input);
    return {
      success: delivered
    };
  })
});

// server/routers/credits.ts
import { z as z2 } from "zod";
import Stripe2 from "stripe";
import { eq as eq3, desc, and } from "drizzle-orm";

// server/pdf/pdfGenerator.ts
import PDFDocument from "pdfkit";
import path from "path";
import fs from "fs";
var GREEN = "#1a6b2e";
var YELLOW = "#f0c419";
var GREY_DARK = "#1f2937";
var GREY_MID = "#6b7280";
var GREY_LIGHT = "#f3f4f6";
var WHITE = "#ffffff";
var LOGO_LOCAL = path.join(process.cwd(), "server", "pdf", "terbit-logo.png");
function ensureLogoExists() {
  if (fs.existsSync(LOGO_LOCAL)) return;
  const candidates = [
    path.join(process.env.HOME ?? "/home/ubuntu", "webdev-static-assets", "TerbitLogo16July2024_7237176b.png"),
    path.join(process.env.HOME ?? "/home/ubuntu", "webdev-static-assets", "TerbitLogo16July2024.png")
  ];
  for (const src of candidates) {
    if (fs.existsSync(src)) {
      fs.mkdirSync(path.dirname(LOGO_LOCAL), { recursive: true });
      fs.copyFileSync(src, LOGO_LOCAL);
      return;
    }
  }
}
function drawPage(doc, sections, opts, isFirstPage, startSectionIdx, startRowIdx) {
  const pageW = doc.page.width;
  const pageH = doc.page.height;
  const marginL = 50;
  const marginR = 50;
  const contentW = pageW - marginL - marginR;
  doc.rect(0, 0, pageW, 80).fill(GREEN);
  if (fs.existsSync(LOGO_LOCAL)) {
    try {
      doc.image(LOGO_LOCAL, marginL, 12, { height: 56, fit: [160, 56] });
    } catch {
      doc.fillColor(WHITE).fontSize(22).font("Helvetica-Bold").text("TERBIT", marginL, 28);
    }
  } else {
    doc.fillColor(WHITE).fontSize(22).font("Helvetica-Bold").text("TERBIT", marginL, 28);
  }
  doc.fillColor(WHITE).fontSize(11).font("Helvetica-Bold").text(opts.calculatorName, marginL, 22, { width: contentW, align: "right" });
  doc.fillColor(YELLOW).fontSize(9).font("Helvetica").text("We save you time", marginL, 38, { width: contentW, align: "right" });
  doc.rect(0, 80, pageW, 4).fill(YELLOW);
  if (opts.watermarked) {
    doc.save();
    doc.fillColor(GREEN).opacity(0.06).fontSize(80).font("Helvetica-Bold");
    const cx = pageW / 2;
    const cy = pageH / 2;
    doc.rotate(-45, { origin: [cx, cy] });
    doc.text("TERBIT", cx - 150, cy - 40, { width: 300, align: "center" });
    doc.rotate(45, { origin: [cx, cy] });
    doc.opacity(1);
    doc.restore();
  }
  const metaY = 96;
  const dateStr = (opts.generatedAt ?? /* @__PURE__ */ new Date()).toLocaleString("en-MY", {
    timeZone: "Asia/Kuala_Lumpur",
    dateStyle: "long",
    timeStyle: "short"
  });
  doc.fillColor(GREY_MID).fontSize(8).font("Helvetica").text(
    `Generated: ${dateStr}${opts.userName ? `  \xB7  User: ${opts.userName}` : ""}  \xB7  terbit-my.com`,
    marginL,
    metaY,
    { width: contentW }
  );
  doc.moveTo(marginL, metaY + 16).lineTo(pageW - marginR, metaY + 16).strokeColor(GREY_LIGHT).lineWidth(1).stroke();
  const footerY = pageH - 48;
  doc.rect(0, footerY, pageW, 48).fill(GREEN);
  doc.fillColor(WHITE).fontSize(8).font("Helvetica").text(
    "Terbit Calculator  \xB7  terbit-my.com  \xB7  We save you time",
    marginL,
    footerY + 10,
    { width: contentW, align: "center" }
  );
  doc.fillColor(YELLOW).fontSize(7).text(
    "This report is for informational purposes only. Verify results before making financial decisions.",
    marginL,
    footerY + 26,
    { width: contentW, align: "center" }
  );
  if (opts.watermarked) {
    doc.fillColor(GREY_MID).opacity(0.7).fontSize(7).font("Helvetica").text(
      "Remove watermark: spend 1 Terbit credit per export at terbit-my.com",
      marginL,
      footerY - 14,
      { width: contentW, align: "center" }
    );
    doc.opacity(1);
  }
  let curY = metaY + 28;
  const bottomLimit = footerY - 16;
  let si = startSectionIdx;
  let ri = startRowIdx;
  while (si < sections.length) {
    const section = sections[si];
    const rows = section.rows.slice(ri);
    if (curY + 24 > bottomLimit) {
      return { nextSectionIdx: si, nextRowIdx: ri, hasMore: true };
    }
    doc.rect(marginL, curY, contentW, 24).fill(GREEN);
    doc.fillColor(WHITE).fontSize(10).font("Helvetica-Bold").text(section.title.toUpperCase(), marginL + 10, curY + 7, { width: contentW - 20 });
    curY += 24;
    for (let r = 0; r < rows.length; r++) {
      if (curY + 20 > bottomLimit) {
        return { nextSectionIdx: si, nextRowIdx: ri + r, hasMore: true };
      }
      const row = rows[r];
      const rowBg = (ri + r) % 2 === 0 ? WHITE : GREY_LIGHT;
      doc.rect(marginL, curY, contentW, 20).fill(rowBg);
      doc.fillColor(GREY_DARK).fontSize(9).font("Helvetica").text(row.label, marginL + 10, curY + 5, { width: contentW * 0.55 });
      doc.fillColor(GREEN).fontSize(9).font("Helvetica-Bold").text(
        row.value,
        marginL + contentW * 0.58,
        curY + 5,
        { width: contentW * 0.38, align: "right" }
      );
      curY += 20;
    }
    curY += 14;
    si++;
    ri = 0;
  }
  return { nextSectionIdx: si, nextRowIdx: 0, hasMore: false };
}
function generatePdf(options) {
  return new Promise((resolve, reject) => {
    ensureLogoExists();
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 0, bottom: 0, left: 0, right: 0 },
      autoFirstPage: true,
      info: {
        Title: `${options.calculatorName} \u2014 Terbit`,
        Author: "Terbit Calculator",
        Subject: `${options.calculatorName} Results`,
        Creator: "Terbit (terbit-my.com)"
      }
    });
    const chunks = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
    let state = drawPage(doc, options.sections, options, true, 0, 0);
    while (state.hasMore) {
      doc.addPage({ size: "A4", margins: { top: 0, bottom: 0, left: 0, right: 0 } });
      state = drawPage(doc, options.sections, options, false, state.nextSectionIdx, state.nextRowIdx);
    }
    doc.end();
  });
}

// server/email/emailService.ts
import { Resend } from "resend";
var LOGO_URL = "https://terbit-my.com/wp-content/uploads/2024/07/TerbitLogo16July2024.png";
var SENDER_EMAIL = process.env.RESEND_SENDER_EMAIL || "reports@terbit-my.com";
var RESEND_API_KEY = process.env.RESEND_API_KEY || "";
function getResend() {
  if (!RESEND_API_KEY) {
    console.warn("[Email] RESEND_API_KEY not configured \u2014 emails will not be sent.");
    return null;
  }
  return new Resend(RESEND_API_KEY);
}
async function sendTlcReportEmail(opts) {
  const resend = getResend();
  if (!resend) {
    return { success: false, error: "Email service not configured. Please add RESEND_API_KEY." };
  }
  const { toEmail, toName, pdfBuffer, isWatermarked, reportTitle = "Total Landed Cost Report" } = opts;
  const greeting = toName ? `Dear ${toName},` : "Hello,";
  const versionLabel = isWatermarked ? "Standard (Terbit Watermark)" : "Professional (Watermark-Free)";
  const upgradeNote = isWatermarked ? `<p style="margin:16px 0;padding:12px 16px;background:#fef9c3;border-left:4px solid #eab308;border-radius:4px;font-size:13px;color:#713f12;">
        <strong>Tip:</strong> Need a clean, watermark-free version for management presentations?
        Visit <a href="https://terbit-my.com/calculators/procurement/tlc" style="color:#16a34a;">Terbit Calculator</a>
        and pay just US$1.00 to export a professional copy.
       </p>` : "";
  const htmlBody = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">
        <!-- Header -->
        <tr>
          <td style="background:linear-gradient(135deg,#15803d 0%,#166534 100%);padding:28px 32px;text-align:center;">
            <img src="${LOGO_URL}" alt="Terbit" style="height:52px;object-fit:contain;margin-bottom:12px;" />
            <p style="margin:0;color:#bbf7d0;font-size:13px;letter-spacing:0.5px;">We save you time</p>
          </td>
        </tr>
        <!-- Body -->
        <tr>
          <td style="padding:32px;">
            <p style="margin:0 0 16px;font-size:15px;color:#374151;">${greeting}</p>
            <p style="margin:0 0 16px;font-size:15px;color:#374151;line-height:1.6;">
              Thank you for using the <strong>Terbit Total Landed Cost Calculator</strong>.
              Your <strong>${reportTitle}</strong> is attached to this email as a PDF.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;margin:20px 0;">
              <tr>
                <td style="padding:16px 20px;">
                  <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Report Version</p>
                  <p style="margin:0;font-size:15px;font-weight:600;color:#15803d;">${versionLabel}</p>
                </td>
              </tr>
            </table>
            ${upgradeNote}
            <p style="margin:20px 0 8px;font-size:15px;color:#374151;line-height:1.6;">
              The attached PDF contains your full cost breakdown including product cost, freight,
              customs duties, taxes, and all handling charges \u2014 giving you the true landed cost
              per unit for your procurement decision.
            </p>
            <p style="margin:16px 0;font-size:15px;color:#374151;line-height:1.6;">
              Visit <a href="https://terbit-my.com/calculators" style="color:#16a34a;font-weight:600;">Terbit Calculator</a>
              anytime to recalculate with updated figures or compare multiple suppliers side by side.
            </p>
          </td>
        </tr>
        <!-- CTA -->
        <tr>
          <td style="padding:0 32px 32px;text-align:center;">
            <a href="https://terbit-my.com/calculators/procurement/tlc"
               style="display:inline-block;background:#15803d;color:#ffffff;font-weight:600;font-size:14px;padding:12px 28px;border-radius:8px;text-decoration:none;">
              Open TLC Calculator
            </a>
          </td>
        </tr>
        <!-- Footer -->
        <tr>
          <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:20px 32px;text-align:center;">
            <p style="margin:0 0 6px;font-size:12px;color:#9ca3af;">
              \xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Terbit. All rights reserved.
            </p>
            <p style="margin:0;font-size:11px;color:#d1d5db;">
              You received this email because you requested a PDF export from Terbit Calculator.
            </p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
  const textBody = `${greeting}

Thank you for using the Terbit Total Landed Cost Calculator.

Your ${reportTitle} (${versionLabel}) is attached to this email as a PDF.

The report contains your full cost breakdown including product cost, freight, customs duties, taxes, and all handling charges.

Visit https://terbit-my.com/calculators to recalculate or compare suppliers.

\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Terbit. All rights reserved.`;
  try {
    const result = await resend.emails.send({
      from: `Terbit Calculator <${SENDER_EMAIL}>`,
      to: toEmail,
      subject: `Your ${reportTitle} \u2014 Terbit Calculator`,
      html: htmlBody,
      text: textBody,
      attachments: [
        {
          filename: `${reportTitle.replace(/\s+/g, "_")}_${isWatermarked ? "standard" : "professional"}.pdf`,
          content: pdfBuffer
        }
      ]
    });
    if (result.error) {
      console.error("[Email] Resend error:", result.error);
      return { success: false, error: result.error.message };
    }
    return { success: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown email error";
    console.error("[Email] Failed to send:", message);
    return { success: false, error: message };
  }
}

// server/routers/credits.ts
function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) throw new Error("STRIPE_SECRET_KEY not set");
  return new Stripe2(key, { apiVersion: "2026-04-22.dahlia" });
}
var TLC_CALCULATOR_TYPE = "total-landed-cost";
var creditsRouter = router({
  // ── Get current user's credit balance ──────────────────────────────────
  getBalance: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return { balance: 0 };
    const result = await db.select({ creditBalance: users.creditBalance }).from(users).where(eq3(users.id, ctx.user.id)).limit(1);
    return { balance: result[0]?.creditBalance ?? 0 };
  }),
  // ── List available credit bundles (kept for legacy / future use) ────────
  getBundles: publicProcedure.query(() => {
    return CREDIT_BUNDLES;
  }),
  // ── Create Stripe Checkout session for credit bundle purchase ───────────
  createCheckout: protectedProcedure.input(z2.object({ bundleId: z2.string(), origin: z2.string() })).mutation(async ({ ctx, input }) => {
    const bundle = getBundleById(input.bundleId);
    if (!bundle) throw new Error("Invalid bundle");
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: ctx.user.email ?? void 0,
      allow_promotion_codes: true,
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: Math.round(bundle.priceUsd * 100),
            product_data: {
              name: `Terbit ${bundle.name}`,
              description: bundle.description
            }
          },
          quantity: 1
        }
      ],
      client_reference_id: ctx.user.id.toString(),
      metadata: {
        user_id: ctx.user.id.toString(),
        bundle_id: bundle.id,
        credits: bundle.credits.toString(),
        customer_email: ctx.user.email ?? "",
        customer_name: ctx.user.name ?? "",
        purchase_type: "credit_bundle"
      },
      success_url: `${input.origin}/credits?success=1&credits=${bundle.credits}`,
      cancel_url: `${input.origin}/credits?cancelled=1`
    });
    return { url: session.url };
  }),
  // ── Create Stripe Checkout for TLC clean export (US$1.00 one-time) ─────
  createTlcCleanExportCheckout: protectedProcedure.input(
    z2.object({
      origin: z2.string(),
      exportToken: z2.string()
      // opaque token stored server-side to retrieve PDF data
    })
  ).mutation(async ({ ctx, input }) => {
    const stripe = getStripe();
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: ctx.user.email ?? void 0,
      allow_promotion_codes: true,
      line_items: [
        {
          price_data: {
            currency: "usd",
            unit_amount: Math.round(TLC_CLEAN_EXPORT_PRODUCT.priceUsd * 100),
            product_data: {
              name: `Terbit ${TLC_CLEAN_EXPORT_PRODUCT.name}`,
              description: TLC_CLEAN_EXPORT_PRODUCT.description
            }
          },
          quantity: 1
        }
      ],
      client_reference_id: ctx.user.id.toString(),
      metadata: {
        user_id: ctx.user.id.toString(),
        customer_email: ctx.user.email ?? "",
        customer_name: ctx.user.name ?? "",
        purchase_type: "tlc_clean_export",
        export_token: input.exportToken
      },
      success_url: `${input.origin}/procurement/tlc?clean_export=${input.exportToken}&paid=1`,
      cancel_url: `${input.origin}/procurement/tlc?clean_export_cancelled=1`
    });
    return { url: session.url };
  }),
  // ── Store pending TLC export data (keyed by token) ─────────────────────
  storeTlcExportData: protectedProcedure.input(
    z2.object({
      token: z2.string(),
      calculatorName: z2.string(),
      sections: z2.array(
        z2.object({
          title: z2.string(),
          rows: z2.array(z2.object({ label: z2.string(), value: z2.string() }))
        })
      )
    })
  ).mutation(async ({ ctx, input }) => {
    const db = await getDb();
    if (!db) throw new Error("Database unavailable");
    await db.insert(pdfExports).values({
      userId: ctx.user.id,
      calculatorType: `pending:${input.token}`,
      calculatorName: input.calculatorName,
      watermarked: 1,
      creditsSpent: 0
    });
    return { ok: true };
  }),
  // ── Export PDF ─────────────────────────────────────────────────────────
  // TLC: watermarked = free, clean = US$1 via Stripe (token-based)
  // All other calculators: always clean, always free
  exportPdf: protectedProcedure.input(
    z2.object({
      calculatorName: z2.string(),
      calculatorType: z2.string(),
      sections: z2.array(
        z2.object({
          title: z2.string(),
          rows: z2.array(z2.object({ label: z2.string(), value: z2.string() }))
        })
      ),
      removeWatermark: z2.boolean().default(false),
      // For TLC clean export after Stripe payment
      cleanExportToken: z2.string().optional(),
      // Email delivery
      recipientEmail: z2.string().email().optional(),
      recipientName: z2.string().optional()
    })
  ).mutation(async ({ ctx, input }) => {
    const db = await getDb();
    if (!db) throw new Error("Database unavailable");
    const isTlc = input.calculatorType === TLC_CALCULATOR_TYPE;
    if (!isTlc) {
      const opts2 = {
        calculatorName: input.calculatorName,
        calculatorType: input.calculatorType,
        sections: input.sections,
        watermarked: false,
        userName: ctx.user.name ?? void 0,
        generatedAt: /* @__PURE__ */ new Date()
      };
      const pdfBuffer2 = await generatePdf(opts2);
      await db.insert(pdfExports).values({
        userId: ctx.user.id,
        calculatorType: input.calculatorType,
        calculatorName: input.calculatorName,
        watermarked: 0,
        creditsSpent: 0
      });
      const emailTo = input.recipientEmail || ctx.user.email;
      if (emailTo) {
        await sendTlcReportEmail({
          toEmail: emailTo,
          toName: input.recipientName || ctx.user.name || void 0,
          pdfBuffer: pdfBuffer2,
          isWatermarked: false,
          reportTitle: input.calculatorName
        }).catch((e) => console.warn("[Email] Non-critical send failure:", e));
      }
      return { pdf: pdfBuffer2.toString("base64"), watermarked: false, creditsSpent: 0, emailSent: !!emailTo };
    }
    if (!input.removeWatermark) {
      const opts2 = {
        calculatorName: input.calculatorName,
        calculatorType: input.calculatorType,
        sections: input.sections,
        watermarked: true,
        userName: ctx.user.name ?? void 0,
        generatedAt: /* @__PURE__ */ new Date()
      };
      const pdfBuffer2 = await generatePdf(opts2);
      await db.insert(pdfExports).values({
        userId: ctx.user.id,
        calculatorType: input.calculatorType,
        calculatorName: input.calculatorName,
        watermarked: 1,
        creditsSpent: 0
      });
      const tlcEmailTo = input.recipientEmail || ctx.user.email;
      if (tlcEmailTo) {
        await sendTlcReportEmail({
          toEmail: tlcEmailTo,
          toName: input.recipientName || ctx.user.name || void 0,
          pdfBuffer: pdfBuffer2,
          isWatermarked: true,
          reportTitle: input.calculatorName
        }).catch((e) => console.warn("[Email] TLC watermarked send failure:", e));
      }
      return { pdf: pdfBuffer2.toString("base64"), watermarked: true, creditsSpent: 0, emailSent: !!tlcEmailTo };
    }
    if (!input.cleanExportToken) {
      throw new Error("PAYMENT_REQUIRED");
    }
    const paid = await db.select({ id: pdfExports.id }).from(pdfExports).where(
      and(
        eq3(pdfExports.userId, ctx.user.id),
        eq3(pdfExports.calculatorType, `paid:${input.cleanExportToken}`)
      )
    ).limit(1);
    if (paid.length === 0) {
      throw new Error("PAYMENT_NOT_VERIFIED");
    }
    const opts = {
      calculatorName: input.calculatorName,
      calculatorType: input.calculatorType,
      sections: input.sections,
      watermarked: false,
      userName: ctx.user.name ?? void 0,
      generatedAt: /* @__PURE__ */ new Date()
    };
    const pdfBuffer = await generatePdf(opts);
    await db.insert(pdfExports).values({
      userId: ctx.user.id,
      calculatorType: input.calculatorType,
      calculatorName: input.calculatorName,
      watermarked: 0,
      creditsSpent: 0
    });
    const cleanEmailTo = input.recipientEmail || ctx.user.email;
    if (cleanEmailTo) {
      await sendTlcReportEmail({
        toEmail: cleanEmailTo,
        toName: input.recipientName || ctx.user.name || void 0,
        pdfBuffer,
        isWatermarked: false,
        reportTitle: input.calculatorName
      }).catch((e) => console.warn("[Email] TLC clean send failure:", e));
    }
    return { pdf: pdfBuffer.toString("base64"), watermarked: false, creditsSpent: 0, emailSent: !!cleanEmailTo };
  }),
  // ── Get transaction history ────────────────────────────────────────────
  getTransactions: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(creditTransactions).where(eq3(creditTransactions.userId, ctx.user.id)).orderBy(desc(creditTransactions.createdAt)).limit(50);
  }),
  // ── Get export history ────────────────────────────────────────────────
  getExportHistory: protectedProcedure.query(async ({ ctx }) => {
    const db = await getDb();
    if (!db) return [];
    return db.select().from(pdfExports).where(eq3(pdfExports.userId, ctx.user.id)).orderBy(desc(pdfExports.createdAt)).limit(50);
  })
});

// server/routers/fx.ts
import { z as z3 } from "zod";
var CACHE_TTL_MS = 60 * 1e3;
var rateCache = /* @__PURE__ */ new Map();
var FRANKFURTER_BASE = "https://api.frankfurter.app";
var STATIC_FALLBACK_RATES_VS_EUR = {
  MYR: 4.7,
  SGD: 1.45,
  THB: 38.5,
  IDR: 17400,
  BND: 1.45,
  SAR: 4.02,
  AED: 3.96,
  KRW: 1480,
  INR: 89.5,
  PHP: 62,
  VND: 27500,
  PKR: 300,
  BDT: 118,
  LKR: 320,
  NGN: 1650,
  EGP: 52,
  ZAR: 20.1,
  BRL: 5.55,
  MXN: 19.8,
  ARS: 1e3,
  TRY: 36.5,
  TWD: 34.5
};
async function fetchRates(base) {
  const cacheKey = base.toUpperCase();
  const cached = rateCache.get(cacheKey);
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.rates;
  }
  const url = `${FRANKFURTER_BASE}/latest?from=${cacheKey}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(8e3) });
  if (!res.ok) throw new Error(`Frankfurter API error: ${res.status}`);
  const data = await res.json();
  const eurToBase = data.rates["EUR"] ? 1 / data.rates["EUR"] : 1;
  const merged = { ...data.rates };
  for (const [code, rateVsEur] of Object.entries(STATIC_FALLBACK_RATES_VS_EUR)) {
    if (!merged[code]) {
      merged[code] = rateVsEur * eurToBase;
    }
  }
  merged[cacheKey] = 1;
  rateCache.set(cacheKey, { base: cacheKey, rates: merged, fetchedAt: Date.now() });
  return merged;
}
var SUPPORTED_CURRENCIES = [
  { code: "USD", name: "US Dollar", flag: "\u{1F1FA}\u{1F1F8}" },
  { code: "EUR", name: "Euro", flag: "\u{1F1EA}\u{1F1FA}" },
  { code: "GBP", name: "British Pound", flag: "\u{1F1EC}\u{1F1E7}" },
  { code: "JPY", name: "Japanese Yen", flag: "\u{1F1EF}\u{1F1F5}" },
  { code: "CNY", name: "Chinese Yuan", flag: "\u{1F1E8}\u{1F1F3}" },
  { code: "MYR", name: "Malaysian Ringgit", flag: "\u{1F1F2}\u{1F1FE}" },
  { code: "SGD", name: "Singapore Dollar", flag: "\u{1F1F8}\u{1F1EC}" },
  { code: "AUD", name: "Australian Dollar", flag: "\u{1F1E6}\u{1F1FA}" },
  { code: "CAD", name: "Canadian Dollar", flag: "\u{1F1E8}\u{1F1E6}" },
  { code: "CHF", name: "Swiss Franc", flag: "\u{1F1E8}\u{1F1ED}" },
  { code: "HKD", name: "Hong Kong Dollar", flag: "\u{1F1ED}\u{1F1F0}" },
  { code: "THB", name: "Thai Baht", flag: "\u{1F1F9}\u{1F1ED}" },
  { code: "IDR", name: "Indonesian Rupiah", flag: "\u{1F1EE}\u{1F1E9}" },
  { code: "SAR", name: "Saudi Riyal", flag: "\u{1F1F8}\u{1F1E6}" },
  { code: "AED", name: "UAE Dirham", flag: "\u{1F1E6}\u{1F1EA}" },
  { code: "BND", name: "Brunei Dollar", flag: "\u{1F1E7}\u{1F1F3}" },
  { code: "KRW", name: "South Korean Won", flag: "\u{1F1F0}\u{1F1F7}" },
  { code: "INR", name: "Indian Rupee", flag: "\u{1F1EE}\u{1F1F3}" },
  { code: "PHP", name: "Philippine Peso", flag: "\u{1F1F5}\u{1F1ED}" },
  { code: "VND", name: "Vietnamese Dong", flag: "\u{1F1FB}\u{1F1F3}" },
  { code: "TWD", name: "Taiwan Dollar", flag: "\u{1F1F9}\u{1F1FC}" },
  { code: "NZD", name: "New Zealand Dollar", flag: "\u{1F1F3}\u{1F1FF}" },
  { code: "SEK", name: "Swedish Krona", flag: "\u{1F1F8}\u{1F1EA}" },
  { code: "NOK", name: "Norwegian Krone", flag: "\u{1F1F3}\u{1F1F4}" },
  { code: "DKK", name: "Danish Krone", flag: "\u{1F1E9}\u{1F1F0}" },
  { code: "BRL", name: "Brazilian Real", flag: "\u{1F1E7}\u{1F1F7}" },
  { code: "MXN", name: "Mexican Peso", flag: "\u{1F1F2}\u{1F1FD}" },
  { code: "ZAR", name: "South African Rand", flag: "\u{1F1FF}\u{1F1E6}" },
  { code: "TRY", name: "Turkish Lira", flag: "\u{1F1F9}\u{1F1F7}" },
  { code: "PKR", name: "Pakistani Rupee", flag: "\u{1F1F5}\u{1F1F0}" }
];
var fxRouter = router({
  // Called when the user opens the FX calculator — fetches fresh rates on demand
  getRates: publicProcedure.input(z3.object({ base: z3.string().length(3).toUpperCase() })).query(async ({ input }) => {
    const rates = await fetchRates(input.base);
    const cache = rateCache.get(input.base.toUpperCase());
    return {
      base: input.base.toUpperCase(),
      rates,
      fetchedAt: cache?.fetchedAt ?? Date.now(),
      currencies: SUPPORTED_CURRENCIES
    };
  }),
  // Lightweight: returns only the rate between two specific currencies
  getRate: publicProcedure.input(z3.object({ from: z3.string().length(3).toUpperCase(), to: z3.string().length(3).toUpperCase() })).query(async ({ input }) => {
    const rates = await fetchRates(input.from);
    const rate = rates[input.to.toUpperCase()];
    if (!rate) throw new Error(`Rate not available for ${input.to}`);
    const cache = rateCache.get(input.from.toUpperCase());
    return {
      from: input.from.toUpperCase(),
      to: input.to.toUpperCase(),
      rate,
      fetchedAt: cache?.fetchedAt ?? Date.now()
    };
  }),
  getCurrencies: publicProcedure.query(() => SUPPORTED_CURRENCIES)
});

// server/routers/contact.ts
import { z as z4 } from "zod";
import { Resend as Resend2 } from "resend";
var SENDER_EMAIL2 = process.env.RESEND_SENDER_EMAIL || "reports@terbit-my.com";
var RESEND_API_KEY2 = process.env.RESEND_API_KEY || "";
var CONTACT_EMAIL = "info@terbit-my.com";
function getResend2() {
  if (!RESEND_API_KEY2) return null;
  return new Resend2(RESEND_API_KEY2);
}
var contactRouter = router({
  sendEnquiry: publicProcedure.input(
    z4.object({
      name: z4.string().min(2).max(100),
      email: z4.string().email(),
      subject: z4.string().min(3).max(200),
      message: z4.string().min(10).max(5e3)
    })
  ).mutation(async ({ input }) => {
    const resend = getResend2();
    if (!resend) {
      console.error("[Contact] RESEND_API_KEY is not configured.");
      throw new Error("Email service is not configured. Please contact us directly at info@terbit-my.com.");
    }
    const { name, email, subject, message } = input;
    const teamHtml = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">
        <tr>
          <td style="background:linear-gradient(135deg,#15803d 0%,#166534 100%);padding:28px 32px;text-align:center;">
            <p style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">New Contact Enquiry</p>
            <p style="margin:6px 0 0;color:#bbf7d0;font-size:13px;">terbit-calculator.com</p>
          </td>
        </tr>
        <tr>
          <td style="padding:32px;">
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;margin-bottom:24px;">
              <tr><td style="padding:16px 20px;">
                <p style="margin:0 0 8px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">From</p>
                <p style="margin:0;font-size:15px;font-weight:600;color:#15803d;">${name}</p>
                <p style="margin:4px 0 0;font-size:14px;color:#374151;">${email}</p>
              </td></tr>
            </table>
            <p style="margin:0 0 6px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Subject</p>
            <p style="margin:0 0 20px;font-size:16px;font-weight:600;color:#111827;">${subject}</p>
            <p style="margin:0 0 6px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Message</p>
            <div style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;padding:16px 20px;font-size:15px;color:#374151;line-height:1.7;white-space:pre-wrap;">${message}</div>
          </td>
        </tr>
        <tr>
          <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:16px 32px;text-align:center;">
            <p style="margin:0;font-size:12px;color:#9ca3af;">\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Terbit. All rights reserved.</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
    const autoReplyHtml = `
<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:32px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08);max-width:600px;width:100%;">
        <tr>
          <td style="background:linear-gradient(135deg,#15803d 0%,#166534 100%);padding:28px 32px;text-align:center;">
            <img src="https://terbit-my.com/wp-content/uploads/2024/07/TerbitLogo16July2024.png" alt="Terbit" style="height:52px;object-fit:contain;margin-bottom:12px;" />
            <p style="margin:0;color:#bbf7d0;font-size:13px;letter-spacing:0.5px;">We Save You Time</p>
          </td>
        </tr>
        <tr>
          <td style="padding:32px;">
            <p style="margin:0 0 16px;font-size:15px;color:#374151;">Dear ${name},</p>
            <p style="margin:0 0 16px;font-size:15px;color:#374151;line-height:1.6;">
              Thank you for reaching out to <strong>Terbit</strong>. We have received your enquiry and our team will get back to you within <strong>1\u20132 business days</strong>.
            </p>
            <table width="100%" cellpadding="0" cellspacing="0" style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;margin:20px 0;">
              <tr><td style="padding:16px 20px;">
                <p style="margin:0 0 4px;font-size:12px;color:#6b7280;text-transform:uppercase;letter-spacing:0.5px;">Your Enquiry Subject</p>
                <p style="margin:0;font-size:15px;font-weight:600;color:#15803d;">${subject}</p>
              </td></tr>
            </table>
            <p style="margin:16px 0;font-size:15px;color:#374151;line-height:1.6;">
              In the meantime, feel free to explore our <strong>26+ free calculators</strong> at
              <a href="https://terbit-calculator.com" style="color:#16a34a;font-weight:600;">terbit-calculator.com</a>.
            </p>
            <p style="margin:16px 0;font-size:14px;color:#6b7280;line-height:1.6;">
              If your enquiry is urgent, you can also reply directly to this email.
            </p>
          </td>
        </tr>
        <tr>
          <td style="padding:0 32px 32px;text-align:center;">
            <a href="https://terbit-calculator.com"
               style="display:inline-block;background:#15803d;color:#ffffff;font-weight:600;font-size:14px;padding:12px 28px;border-radius:8px;text-decoration:none;">
              Explore Terbit Calculators
            </a>
          </td>
        </tr>
        <tr>
          <td style="background:#f9fafb;border-top:1px solid #e5e7eb;padding:20px 32px;text-align:center;">
            <p style="margin:0 0 6px;font-size:12px;color:#9ca3af;">\xA9 ${(/* @__PURE__ */ new Date()).getFullYear()} Terbit. All rights reserved.</p>
            <p style="margin:0;font-size:11px;color:#d1d5db;">You received this email because you submitted a contact form at terbit-calculator.com.</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
    try {
      await resend.emails.send({
        from: `Terbit Calculator <${SENDER_EMAIL2}>`,
        to: CONTACT_EMAIL,
        replyTo: email,
        subject: `[Contact] ${subject} \u2014 from ${name}`,
        html: teamHtml
      });
      await resend.emails.send({
        from: `Terbit <${SENDER_EMAIL2}>`,
        to: email,
        subject: `We received your message \u2014 Terbit`,
        html: autoReplyHtml
      });
      return { success: true };
    } catch (err) {
      const message2 = err instanceof Error ? err.message : "Unknown error";
      console.error("[Contact] Failed to send email:", message2);
      throw new Error("Failed to send your message. Please try again or email us directly at info@terbit-my.com.");
    }
  })
});

// server/routers.ts
var appRouter = router({
  // if you need to use socket.io, read and register route in server/_core/index.ts, all api should start with '/api/' so that the gateway can route correctly
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true
      };
    })
  }),
  credits: creditsRouter,
  fx: fxRouter,
  contact: contactRouter
});

// server/_core/context.ts
async function createContext(opts) {
  let user = null;
  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    user = null;
  }
  return {
    req: opts.req,
    res: opts.res,
    user
  };
}

// server/_core/vite.ts
import express2 from "express";
import fs3 from "fs";
import { nanoid } from "nanoid";
import path3 from "path";
import { createServer as createViteServer } from "vite";

// vite.config.ts
import { jsxLocPlugin } from "@builder.io/vite-plugin-jsx-loc";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import fs2 from "node:fs";
import path2 from "node:path";
import { defineConfig } from "vite";
import { vitePluginManusRuntime } from "vite-plugin-manus-runtime";
var PROJECT_ROOT = import.meta.dirname;
var LOG_DIR = path2.join(PROJECT_ROOT, ".manus-logs");
var MAX_LOG_SIZE_BYTES = 1 * 1024 * 1024;
var TRIM_TARGET_BYTES = Math.floor(MAX_LOG_SIZE_BYTES * 0.6);
function ensureLogDir() {
  if (!fs2.existsSync(LOG_DIR)) {
    fs2.mkdirSync(LOG_DIR, { recursive: true });
  }
}
function trimLogFile(logPath, maxSize) {
  try {
    if (!fs2.existsSync(logPath) || fs2.statSync(logPath).size <= maxSize) {
      return;
    }
    const lines = fs2.readFileSync(logPath, "utf-8").split("\n");
    const keptLines = [];
    let keptBytes = 0;
    const targetSize = TRIM_TARGET_BYTES;
    for (let i = lines.length - 1; i >= 0; i--) {
      const lineBytes = Buffer.byteLength(`${lines[i]}
`, "utf-8");
      if (keptBytes + lineBytes > targetSize) break;
      keptLines.unshift(lines[i]);
      keptBytes += lineBytes;
    }
    fs2.writeFileSync(logPath, keptLines.join("\n"), "utf-8");
  } catch {
  }
}
function writeToLogFile(source, entries) {
  if (entries.length === 0) return;
  ensureLogDir();
  const logPath = path2.join(LOG_DIR, `${source}.log`);
  const lines = entries.map((entry) => {
    const ts = (/* @__PURE__ */ new Date()).toISOString();
    return `[${ts}] ${JSON.stringify(entry)}`;
  });
  fs2.appendFileSync(logPath, `${lines.join("\n")}
`, "utf-8");
  trimLogFile(logPath, MAX_LOG_SIZE_BYTES);
}
function vitePluginManusDebugCollector() {
  return {
    name: "manus-debug-collector",
    transformIndexHtml(html) {
      if (process.env.NODE_ENV === "production") {
        return html;
      }
      return {
        html,
        tags: [
          {
            tag: "script",
            attrs: {
              src: "/__manus__/debug-collector.js",
              defer: true
            },
            injectTo: "head"
          }
        ]
      };
    },
    configureServer(server) {
      server.middlewares.use("/__manus__/logs", (req, res, next) => {
        if (req.method !== "POST") {
          return next();
        }
        const handlePayload = (payload) => {
          if (payload.consoleLogs?.length > 0) {
            writeToLogFile("browserConsole", payload.consoleLogs);
          }
          if (payload.networkRequests?.length > 0) {
            writeToLogFile("networkRequests", payload.networkRequests);
          }
          if (payload.sessionEvents?.length > 0) {
            writeToLogFile("sessionReplay", payload.sessionEvents);
          }
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ success: true }));
        };
        const reqBody = req.body;
        if (reqBody && typeof reqBody === "object") {
          try {
            handlePayload(reqBody);
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: false, error: String(e) }));
          }
          return;
        }
        let body = "";
        req.on("data", (chunk) => {
          body += chunk.toString();
        });
        req.on("end", () => {
          try {
            const payload = JSON.parse(body);
            handlePayload(payload);
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ success: false, error: String(e) }));
          }
        });
      });
    }
  };
}
var plugins = [react(), tailwindcss(), jsxLocPlugin(), vitePluginManusRuntime(), vitePluginManusDebugCollector()];
var vite_config_default = defineConfig({
  plugins,
  resolve: {
    alias: {
      "@": path2.resolve(import.meta.dirname, "client", "src"),
      "@shared": path2.resolve(import.meta.dirname, "shared"),
      "@assets": path2.resolve(import.meta.dirname, "attached_assets")
    }
  },
  envDir: path2.resolve(import.meta.dirname),
  root: path2.resolve(import.meta.dirname, "client"),
  publicDir: path2.resolve(import.meta.dirname, "client", "public"),
  build: {
    outDir: path2.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true
  },
  server: {
    host: true,
    allowedHosts: [
      ".manuspre.computer",
      ".manus.computer",
      ".manus-asia.computer",
      ".manuscomputer.ai",
      ".manusvm.computer",
      "localhost",
      "127.0.0.1"
    ],
    fs: {
      strict: true,
      deny: ["**/.*"]
    }
  }
});

// server/_core/vite.ts
async function setupVite(app, server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true
  };
  const vite = await createViteServer({
    ...vite_config_default,
    configFile: false,
    server: serverOptions,
    appType: "custom"
  });
  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    try {
      const clientTemplate = path3.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );
      let template = await fs3.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const page = await vite.transformIndexHtml(url, template);
      res.status(200).set({ "Content-Type": "text/html" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e);
      next(e);
    }
  });
}
function serveStatic(app) {
  const distPath = process.env.NODE_ENV === "development" ? path3.resolve(import.meta.dirname, "../..", "dist", "public") : path3.resolve(import.meta.dirname, "public");
  if (!fs3.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }
  app.use(express2.static(distPath));
  app.use("*", (_req, res) => {
    res.sendFile(path3.resolve(distPath, "index.html"));
  });
}

// server/_core/index.ts
function isPortAvailable(port) {
  return new Promise((resolve) => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}
async function findAvailablePort(startPort = 3e3) {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}
async function startServer() {
  const app = express3();
  const server = createServer(app);
  registerStripeWebhook(app);
  app.use(express3.json({ limit: "50mb" }));
  app.use(express3.urlencoded({ limit: "50mb", extended: true }));
  registerStorageProxy(app);
  registerOAuthRoutes(app);
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext
    })
  );
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }
  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);
  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}
startServer().catch(console.error);
