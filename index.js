import express from "express";

const app = express();
const PORT = process.env.PORT ?? 8080;

app.get("/", (_req, res) => {
  return res.json({message: "hello there"})
})

app.listen(PORT, () => {
  console.log(`server is running at port ${PORT}`)
})

