import { int, mysqlEnum, mysqlTable, text, timestamp, varchar, json, bigint } from "drizzle-orm/mysql-core";

export const users = mysqlTable("users", {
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
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export const creditTransactions = mysqlTable("credit_transactions", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  type: mysqlEnum("type", ["purchase", "spend"]).notNull(),
  credits: int("credits").notNull(),
  description: varchar("description", { length: 256 }),
  stripePaymentIntentId: varchar("stripePaymentIntentId", { length: 128 }),
  stripeSessionId: varchar("stripeSessionId", { length: 128 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const pdfExports = mysqlTable("pdf_exports", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  calculatorType: varchar("calculatorType", { length: 64 }).notNull(),
  calculatorName: varchar("calculatorName", { length: 128 }).notNull(),
  watermarked: int("watermarked").default(1).notNull(), // 1 = watermarked (free), 0 = clean (1 credit)
  creditsSpent: int("creditsSpent").default(0).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const calculationHistory = mysqlTable("calculation_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId"),
  sessionId: varchar("sessionId", { length: 128 }),
  calculatorType: varchar("calculatorType", { length: 64 }).notNull(),
  calculatorName: varchar("calculatorName", { length: 128 }).notNull(),
  inputs: json("inputs").notNull(),
  result: json("result").notNull(),
  shareToken: varchar("shareToken", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export const userPreferences = mysqlTable("user_preferences", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull().unique(),
  theme: mysqlEnum("theme", ["light", "dark"]).default("light").notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;
export type CreditTransaction = typeof creditTransactions.$inferSelect;
export type PdfExport = typeof pdfExports.$inferSelect;
export type CalculationHistory = typeof calculationHistory.$inferSelect;
export type InsertCalculationHistory = typeof calculationHistory.$inferInsert;
export type UserPreferences = typeof userPreferences.$inferSelect;
