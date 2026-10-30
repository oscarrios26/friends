import Post from "../models/post.js";
import type { Request, Response } from 'express';

export const getPosts = async (req: Request, res: Response) => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getPost = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    if (!post) {
      return res.status(404).json({ message: "Post not found!" });
    }
    return res.status(200).json(post);
  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Post not found!" });
    }
    return res.status(500).json({ error: err.message });
  }
};

export const getPhotos = async (req: Request, res: Response) => {
  try {
    const userId = req.params.id;
    const posts = await Post.find({ userId }).select(
      's3_img _id'
    );
    res.status(200).json(posts);
  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === "CastError") {
      return res.status(404).json({ message: "User not found!" });
    }

    return res.status(500).json({ error: err.message });
  }
};

export const createPost = async (req: Request, res: Response) => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.status(201).json(post);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updatePost = async (req: Request, res: Response) => {
  try {
    const postId = req.params.id;
    const updatedPost = await Post.findByIdAndUpdate(
      postId,
      req.body,
      {
        new: true,
      }
    );
    if (!updatedPost) {
      return res.status(404).json({ message: `Post ${postId} does not exist!` });
    }
    return res.status(200).json(updatedPost);
  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Post not found!" });
    }

    return res.status(500).json({ error: err.message });
  }
}


export const toggleLike = async (req: Request, res: Response) => {
  try {
    const { user_id } = req.body;
    const postId = req.params.id;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: `Post ${postId} does not exist!` });
    }
    const hasLiked = post.likes.includes(user_id);

    const updateOperator = hasLiked
      ? { $pull: { likes: user_id } }
      : { $addToSet: { likes: user_id } };

    const updatedPost = await Post.findByIdAndUpdate(
      postId,
      updateOperator,
      { new: true }
    );

    return res.status(200).json({
      message: hasLiked ? "Like removed" : "Like added",
      post: updatedPost
    });

  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Post not found!" });
    }
    return res.status(500).json({ error: err.message });
  }
};


export const deletePost = async (req: Request, res: Response) => {
  try {

    const { id } = req.params;
    const deleted = await Post.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Post not found" });
    }

    return res.status(200).send("Post deleted");
  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Post not found!" });
    }
    return res.status(500).json({ error: err.message });
  }
};

export const getUserPosts = async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    if (typeof userId !== 'string') {
      return res.status(400).json({ message: "Invalid or missing userId parameter" });
    }

    const posts = await Post.find({ user_id: userId });

    if (!posts) {
      return res.status(404).json({ message: "Post not found!" });
    }

    return res.status(200).json(posts);

  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === "CastError") {
      return res.status(404).json({ message: "User not found!" });
    }
    return res.status(500).json({ error: err.message });
  }
};



export const getComment = async (req: Request, res: Response) => {
  try {
    const postId = req.params.id;
    const commentId = req.params.commentId;

    if (!postId || !commentId || typeof postId !== 'string' || typeof commentId !== 'string') {
      return res.status(400).json({ error: "Both post ID and comment ID parameters must be provided." });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: `Post ${postId} does not exist!` });
    }

    const comment = post.comments.id(commentId);

    if (!comment) {
      return res.status(404).json({ message: "Comment not found!" });
    }

    return res.status(200).json(comment);

  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Post or comment not found!" });
    }

    return res.status(500).json({ error: err.message });
  }
};



export const createComment = async (req: Request, res: Response) => {
  try {
    const postId = req.params.id;

    if (!postId || typeof postId !== 'string') {
      return res.status(400).json({ error: "A valid post ID parameter must be provided." });
    }

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: `Post ${postId} does not exist!` });
    }

    const { user_id, comment_msg } = req.body;

    post.comments.push({
      user_id,
      comment_msg
    });

    await post.save();

    return res.status(201).json({ message: "Comment successfully added" });
  } catch (error: unknown) {
    const err = error as Error;
    if (err.name === "CastError") {
      return res.status(404).json({ message: "Post not found!" });
    }

    return res.status(500).json({ error: err.message });
  }
};

