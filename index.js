import express from "express";
import testRouter from "./src/routes/test.route.js"

const app = express();
app.use(express.json())

app.use("/", testRouter);

app.listen(4000, () => console.log("server is running..."))