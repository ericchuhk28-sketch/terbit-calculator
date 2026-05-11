import { describe, it, expect } from "vitest";

describe("Email service configuration", () => {
  it("should have RESEND_API_KEY configured in environment", () => {
    const key = process.env.RESEND_API_KEY;
    expect(key).toBeDefined();
    expect(key).not.toBe("");
    expect(key?.startsWith("re_")).toBe(true);
  });

  it("should have RESEND_SENDER_EMAIL configured in environment", () => {
    const email = process.env.RESEND_SENDER_EMAIL;
    expect(email).toBeDefined();
    expect(email).not.toBe("");
    expect(email).toContain("@");
  });

  it("should validate Resend API key format", () => {
    const key = process.env.RESEND_API_KEY || "";
    // Resend API keys start with "re_" and are at least 20 chars
    expect(key.length).toBeGreaterThan(10);
    expect(key.startsWith("re_")).toBe(true);
  });
});
