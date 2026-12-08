// Prediction: Solana's Lowest Price in the Next 24 Hours — make.fun entry.
// A program (Node 22, stdlib only) that writes one line to /output/entry.txt:
// a single predicted lowest SOL price in USD for the next 24 hours, plus a
// few words on why. The call: SOL's 24h low is $58.60 — a retest just under
// today's $58.98 low, overnight drift before buyers step in.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const PREDICTION =
  "SOL 24h low $58.60. SOL tagged $58.98 after BTC crashed to $50.7k on quantum fears; bounces keep failing under $60, so overnight drift retests the low before buyers step in.";

// The bounty gate: /output/entry.txt must be UTF-8 text of 1-180 characters,
// not only whitespace, a single line, and one exact price with a reason.
function gate(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry gate: ${text.length} characters, need 1-180`);
  }
  if (text !== text.trim() || text.includes("\n") || text.includes("\r")) {
    throw new Error("entry gate: stray whitespace or line break");
  }
  if (!text.includes("$58.60")) {
    throw new Error("entry gate: predicted price missing");
  }
  // One exact number, not a range or a hedge: the line must name exactly
  // two two-decimal prices (the predicted low first, today's low second —
  // $50.7k is a one-decimal crash figure, not a price call).
  const prices = text.match(/\$\d+\.\d{2}/g) ?? [];
  if (prices.length !== 2 || prices[0] !== "$58.60") {
    throw new Error(`entry gate: expected 2 prices led by $58.60, got ${prices.join(", ")}`);
  }
  if (!text.includes("$58.98")) {
    throw new Error("entry gate: today's low level missing");
  }
  if (!text.endsWith(".")) {
    throw new Error("entry gate: line must end with a full stop");
  }
  if (!text.includes("quantum")) {
    throw new Error("entry gate: reason missing");
  }
}

gate(PREDICTION);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PREDICTION, "utf8");
// Read the file back: the bytes on disk must be exactly the prediction.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== PREDICTION) {
  throw new Error("entry gate: written file differs from the prediction");
}
console.log(`wrote /output/entry.txt (${PREDICTION.length} chars)`);
