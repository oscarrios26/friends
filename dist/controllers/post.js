import Post from "../models/post.js";
import User from "../models/user.js";
import Comment from "../models/comments.js";
export const getPosts = async (req, res) => {
    try {
        const posts = await Post.find();
        res.status(200).json(posts);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getPost = async (req, res) => {
    try {
        const { id } = req.params;
        const post = await Post.findById(id);
        if (post) {
            return res.status(200).json(post);
        }
        return res.status(404).json({ message: "Post not found!" });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
export const getPhotos = async (req, res) => {
    try {
        const posts = await Post.find({ userId: `${req.params.id}` }).select('s3Img -_id');
        res.status(200).json(posts);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const createPost = async (req, res) => {
    try {
        const post = new Post(req.body);
        await post.save();
        res.status(201).json(post);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updatePost = async (req, res) => {
    try {
        if (await Post.findById(req.params.id)) {
            const updatedPost = await Post.findByIdAndUpdate(req.params.id, req.body, {
                new: true,
            });
            return res.status(200).json(updatedPost);
        }
        else {
            return res.status(404).json({ message: `Post ${req.params.id} does not exist!` });
        }
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
export const updateLikes = async (req, res) => {
    try {
        if (await Post.findById(req.params.id)) {
            const updatedPost = await Post.findByIdAndUpdate(req.params.id, { likes: req.body }, {
                new: true,
            });
            return res.status(200).json(updatedPost);
        }
        else {
            return res.status(404).json({ message: `Post ${req.params.id} does not exist!` });
        }
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
export const deletePost = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await Post.findByIdAndDelete(id);
        if (deleted) {
            return res.status(200).send("Post deleted");
        }
        throw new Error("Post not found");
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
export const getUserPosts = async (req, res) => {
    try {
        const { userId } = req.params;
        if (typeof userId !== 'string') {
            return res.status(400).json({ message: "Invalid or missing userId parameter" });
        }
        const posts = await Post.find({ userId: userId });
        if (posts) {
            return res.status(200).json(posts);
        }
        return res.status(404).json({ message: "Post not found!" });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
export const getComments = async (req, res) => {
    try {
        const comments = await Comment.find({ postId: `${req.params.postId}` });
        const arrayComments = [];
        for (const comment of comments) {
            const userComment = comment.toJSON();
            const commentUser = await User.findById(comment.userId);
            let bio = {};
            if (commentUser) {
                const userData = commentUser.toJSON();
                bio = userData.bio || "";
            }
            else {
                bio = "";
            }
            arrayComments.push({ ...userComment, bio: bio });
        }
        res.status(200).json(arrayComments);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getComment = async (req, res) => {
    try {
        const { id } = req.params;
        const comment = await Comment.findById(id);
        if (comment) {
            return res.status(200).json(comment);
        }
        return res.status(404).json({ message: "Post not found!" });
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
export const createComment = async (req, res) => {
    try {
        const comment = new Comment(req.body);
        await comment.save();
        return res.status(201).json(comment);
    }
    catch (error) {
        return res.status(500).json({ error: error.message });
    }
};
//# sourceMappingURL=post.js.map