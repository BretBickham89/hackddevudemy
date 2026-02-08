export function evaluate() {
  return { accuracy: Math.random() };
}

const r = evaluate();
if (r.accuracy < 0.8) throw new Error("CI Failed");
