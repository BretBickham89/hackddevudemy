import express from "express";

const app = express();

app.get("/stream", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  let i = 0;
  const timer = setInterval(() => {
    if (i > 10) {
      clearInterval(timer);
      res.end();
    }
    res.write(`data: Token ${i++}\n\n`);
  }, 300);
});

app.listen(3000);
