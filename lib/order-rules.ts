export type Verdict = { ok: boolean; message: string };

/** The same rule order the Order Limits Function applies: case multiple first, then max per order. */
export function checkCart(qty: number, caseSize: number, max: number): Verdict {
  if (qty % caseSize !== 0) {
    return { ok: false, message: `✕ Checkout blocked: quantity must be a multiple of ${caseSize}` };
  }
  if (qty > max) {
    return { ok: false, message: `✕ Checkout blocked: max ${max} per order` };
  }
  const cases = qty / caseSize;
  return { ok: true, message: `✓ Checkout allowed: ${qty} items, ${cases} case${cases > 1 ? "s" : ""}` };
}
