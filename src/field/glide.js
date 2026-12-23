/**
 * A number that eases to where it is sent and stops there without passing it.
 * Clicks move scenes through these, so a second click mid-way simply turns round.
 */
export function glide(v = 0, speed = 4) {
  let rate = 0;
  return {
    to: v,
    v,
    step(dt) {
      const e = Math.exp(-speed * dt);
      const d = this.v - this.to;
      const k = (rate + speed * d) * dt;
      rate = (rate - speed * k) * e;
      this.v = this.to + (d + k) * e;
    },
  };
}
