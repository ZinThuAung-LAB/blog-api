const { Router } = require("express");
const authController = require("../controllers/authController");
const authenticateToken = require("../middleware/authMiddleware");

const authRouter = Router();

authRouter.post("/login", authController.login);
authRouter.get("/me", authenticateToken, (req, res) => {
  res.status(200).json({
    message: "Authenticated successfully",
    userId: req.user.userId,
  });
});

module.exports = authRouter;
