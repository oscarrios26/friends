import Post from "../models/post.js";
import User from "../models/user.js";
import Comment from "../models/comments.js";
import type { Request, Response } from 'express';

export const getPosts = async (req: Request, res: Response): Promise<void> => {
  try {
    const posts = await Post.find();
    res.status(200).json(posts);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getPost = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const post = await Post.findById(id);
    if (post) {
      return res.status(200).json(post);
    }
    return res.status(404).json({ message: "Post not found!" });
  } catch (error: unknown) {
    return res.status(500).json({ error: (error as Error).message });
  }
};

export const getPhotos = async (req: Request, res: Response): Promise<void> => {
  try {
    const posts = await Post.find({ user_id: `${req.params.id}` }).select(
      's3_img _id'
    );
    res.status(200).json(posts);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const createPost = async (req: Request, res: Response): Promise<void> => {
  try {
    const post = new Post(req.body);
    await post.save();
    res.status(201).json(post);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const updatePost = async (req: Request, res: Response): Promise<Response> => {
  try {
    if (await Post.findById(req.params.id)) {
      const updatedPost = await Post.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          new: true,
        }
      );
      return res.status(200).json(updatedPost);
    } else {
      return res.status(404).json({ message: `Post ${req.params.id} does not exist!` });
    }
  } catch (error: unknown) {
    return res.status(500).json({ error: (error as Error).message });
  }
};

export const toggleLike = async (req: Request, res: Response): Promise<Response> => {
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
    return res.status(500).json({ error: (error as Error).message });
  }
};


export const deletePost = async (req: Request, res: Response): Promise<void> => {
  try {
    console.log("Database deletion triggered for ID:", req.params.id);

    const { id } = req.params;
    const deleted = await Post.findByIdAndDelete(id);

    if (deleted) {
      res.status(200).send("Post deleted");
      return;
    }

    res.status(404).json({ error: "Post not found" });
    return;
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
    return;
  }
};

export const getUserPosts = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { userId } = req.params;
    if (typeof userId !== 'string') {
      return res.status(400).json({ message: "Invalid or missing userId parameter" });
    }
    const posts = await Post.find({ user_id: userId });
    if (posts) {
      return res.status(200).json(posts);
    }
    return res.status(404).json({ message: "Post not found!" });
  } catch (error: unknown) {
    return res.status(500).json({ error: (error as Error).message });
  }
};

export const getComments = async (req: Request, res: Response): Promise<void> => {
  try {
    const comments = await Comment.find({ post_id: `${req.params.postId}` });
    const arrayComments = [];
    for (const comment of comments) {
      const userComment = comment.toJSON();
      const commentUser = await User.findById(comment.user_id)
      let bio = {}
      if (commentUser) {
        const userData = commentUser.toJSON();
        bio = userData.bio || "";
      } else {
        bio = "";
      }

      arrayComments.push({ ...userComment, bio: bio });
    }
    res.status(200).json(arrayComments);
  } catch (error: unknown) {
    res.status(500).json({ error: (error as Error).message });
  }
};

export const getComment = async (req: Request, res: Response): Promise<Response> => {
  try {
    const { id } = req.params;
    const comment = await Comment.findById(id);
    if (comment) {
      return res.status(200).json(comment);
    }
    return res.status(404).json({ message: "Post not found!" });
  } catch (error: unknown) {
    return res.status(500).json({ error: (error as Error).message });
  }
};

export const createComment = async (req: Request, res: Response): Promise<Response> => {
  try {
    const comment = new Comment(req.body);
    await comment.save();
    return res.status(201).json(comment);
  } catch (error: unknown) {
    return res.status(500).json({ error: (error as Error).message });
  }
};
