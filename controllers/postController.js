const { propfind } = require("../app");
const prisma = require("../db");

async function createPost(req, res) {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({
      message: "Title and content are required",
    });
  }

  try {
    const post = await prisma.post.create({
      data: {
        title,
        content,
        authorId: req.user.userId,
      },
    });
    return res.status(201).json({
      message: "Post created successfully",
      post,
    });
  } catch (error) {
    console.error("Create post error:", error);
    return res.status(500).json({
      message: "Failed to create post",
    });
  }
}

async function getPublishedPosts(req, res) {
  try {
    const posts = await prisma.post.findMany({
      where: {
        published: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return res.status(200).json({
      posts,
    });
  } catch (error) {
    console.error("Get published posts error:", error);
    return res.status(500).json({
      message: "Failed to retrieved posts",
    });
  }
}

async function getPublishedPost(req, res) {
  try {
    const postId = Number(req.params.postId);

    if (!Number.isInteger(postId) || postId <= 0) {
      return res.status(400).json({
        message: "Invalid post ID",
      });
    }
    const post = await prisma.post.findFirst({
      where: {
        id: postId,
        published: true,
      },
    });

    if (!post) {
      return res.status(404).json({
        message: "Post not found",
      });
    }

    return res.status(200).json({
      post,
    });
  } catch (error) {
    console.error("Get published post error:", error);

    return res.status(500).json({
      message: "Failed to retrieve post",
    });
  }
}
async function getAllPosts(req, res) {
  try {
    const posts = await prisma.post.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json({
      posts,
    });
  } catch (error) {
    console.error("Get all posts error:", error);

    return res.status(500).json({
      message: "Failed to retrieve posts",
    });
  }
}

module.exports = {
  createPost,
  getPublishedPosts,
  getPublishedPost,
  getAllPosts,
};
