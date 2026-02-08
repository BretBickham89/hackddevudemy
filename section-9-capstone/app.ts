import express from "express";

const app = express();

app.get("/ask",(req,res)=>{
  res.json({answer:"AI response",sources:["doc1","doc2"]});
});

app.listen(4000);
