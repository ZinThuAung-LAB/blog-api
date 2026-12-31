const { Router } = require("express");
const postController = require("../controllers/postController");
const authenticateToken = require("../middleware/authMiddleware");

const postRouter = Router();

postRouter.post("/", authenticateToken, postController.createPost);
postRouter.get("/", postController.getPublishedPosts);

postRouter.get("/author", authenticateToken, postController.getAllPosts);

postRouter.get("/:postId", postController.getPublishedPost);
postRouter.put("/:postId", authenticateToken, postController.updatePost);

postRouter.patch(
  "/:postId/publish",
  authenticateToken,
  postController.updatePublishStatus,
);

postRouter.delete("/:postId", authenticateToken, postController.deletePost);

module.exports = postRouter;
