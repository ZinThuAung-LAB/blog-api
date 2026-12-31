const prisma = require("./db");
const express = require("express");
const authRouter = require("./routes/authRouter");
const postRouter = require("./routes/postRouter");

const app = express();

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth", authRouter);
app.use("/posts", postRouter);

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "OK",
    message: "Blog API is running",
  });
});

app.get("/test-db", async (req, res) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Database query failed.",
    });
  }
});

module.exports = app;
