import { describe, it, expect } from "vitest";
import { checkCart } from "@/lib/order-rules";

describe("checkCart", () => {
  it("blocks quantities that are not a case multiple", () => {
    expect(checkCart(8, 6, 24)).toEqual({ ok: false, message: "✕ Checkout blocked: quantity must be a multiple of 6" });
  });
  it("blocks orders over the max", () => {
    expect(checkCart(30, 6, 24)).toEqual({ ok: false, message: "✕ Checkout blocked: max 24 per order" });
  });
  it("allows valid carts and pluralises cases", () => {
    expect(checkCart(6, 6, 24).message).toBe("✓ Checkout allowed: 6 items, 1 case");
    expect(checkCart(12, 6, 24)).toEqual({ ok: true, message: "✓ Checkout allowed: 12 items, 2 cases" });
  });
});
