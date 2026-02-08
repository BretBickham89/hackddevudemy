import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function analyze(prompt: string) {
  return {
    audience: /for\s+\w+/i.test(prompt),
    length: /\d+\s+words?/i.test(prompt),
    tone: /(formal|casual|professional)/i.test(prompt),
  };
}

rl.question("Enter prompt: ", (input) => {
  console.table(analyze(input));
  rl.close();
});
