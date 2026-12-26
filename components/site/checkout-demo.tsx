"use client";

import { useState } from "react";
import { checkCart } from "@/lib/order-rules";

type Props = { cases: number[]; maxes: number[]; initial: { qty: number; caseSize: number; max: number } };
type Cart = { qty: number; caseSize: number; max: number; ms: string };

/** Times one rule check; only ever called from event handlers. */
function timedCheck(qty: number, caseSize: number, max: number): string {
  const t0 = performance.now();
  checkCart(qty, caseSize, max);
  const took = performance.now() - t0;
  return took >= 0.1 ? `${took.toFixed(2)} ms` : "< 0.1 ms";
}

/** "Be the checkout": runs the same rule order as the Order Limits Function, in the browser. */
export function CheckoutDemo({ cases, maxes, initial }: Props) {
  const [cart, setCart] = useState<Cart>({ ...initial, ms: "< 0.1 ms" });
  const v = checkCart(cart.qty, cart.caseSize, cart.max);

  // Time the rule check in the event handler (render must stay pure).
  const update = (patch: Partial<Omit<Cart, "ms">>) => {
    const next = { ...cart, ...patch };
    setCart({ ...next, ms: timedCheck(next.qty, next.caseSize, next.max) });
  };

  return (
    <div className="demo-ctl">
      <div className="demo-groups">
        <fieldset>
          <legend>Sold in cases of</legend>
          <div className="demo-row">
            {cases.map((n) => (
              <button key={n} type="button" className="btnx" aria-pressed={n === cart.caseSize} onClick={() => update({ caseSize: n })}>
                {n}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend>Max per order</legend>
          <div className="demo-row">
            {maxes.map((n) => (
              <button key={n} type="button" className="btnx" aria-pressed={n === cart.max} onClick={() => update({ max: n })}>
                {n}
              </button>
            ))}
          </div>
        </fieldset>
        <div>
          <p className="demo-label" id="qty-label">
            Quantity in cart
          </p>
          <div className="demo-row" role="group" aria-labelledby="qty-label">
            <button type="button" className="btnx" aria-label="One less" onClick={() => update({ qty: Math.max(cart.qty - 1, 1) })}>
              −
            </button>
            <output className="qty" aria-live="polite" data-testid="qty">
              {cart.qty}
            </output>
            <button type="button" className="btnx" aria-label="One more" onClick={() => update({ qty: Math.min(cart.qty + 1, 200) })}>
              +
            </button>
          </div>
        </div>
      </div>
      <div className="verdict" role="status" data-ok={v.ok} data-testid="verdict">
        <span>{v.message}</span>
        <small>rule check: {cart.ms} in your browser</small>
      </div>
    </div>
  );
}
