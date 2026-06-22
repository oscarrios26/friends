import jwt, {} from "jsonwebtoken";
import Post from "../../models/post.js";
const verifyPost = async function (req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({ error: "No authorization token provided" });
            return;
        }
        const token = authHeader.split(" ")[1];
        if (token) {
            const user = jwt.verify(token, process.env.TOKEN_KEY);
            const userId = req.body.userId;
            if (user.id === userId) {
                next();
            }
            else {
                res.status(403).send("Unauthorized");
            }
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
const verifyPut = async function (req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({ error: "No authorization token provided" });
            return;
        }
        const token = authHeader.split(" ")[1];
        if (token) {
            const user = jwt.verify(token, process.env.TOKEN_KEY);
            const post = await Post.find({ _id: `${req.params.id}` });
            if (!post) {
                res.status(403).send("Unauthorized: Resource or user context not found");
                return;
            }
            if (post[0] && post[0].userId === user.id) {
                next();
            }
            else {
                res.status(403).send("Unauthorized");
            }
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
const verifyUser = async function (req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({ error: "No authorization token provided" });
            return;
        }
        const token = authHeader.split(" ")[1];
        if (token) {
            const user = jwt.verify(token, process.env.TOKEN_KEY);
            if (user.id === req.params.id) {
                next();
            }
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export { verifyPost, verifyPut, verifyUser };
//# sourceMappingURL=isLoggedIn.js.map