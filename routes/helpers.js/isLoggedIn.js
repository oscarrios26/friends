import jwt from "jsonwebtoken";
import Post from "../../models/post.js";

const verifyPost = async function (req, res, next) {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const user = jwt.verify(token, process.env.REACT_APP_TOKEN_KEY);
    const userId = req.body.userId;
    if (user.id === userId) {
      next();
    } else {
      res.status(403).send("Unauthorized");
    }
  } catch (error) {
    res.status(403).send("Unauthorized");
  }
};

const verifyPut = async function (req, res, next) {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const user = jwt.verify(token, process.env.REACT_APP_TOKEN_KEY);
    const post = await Post.find({ _id: `${req.params.id}` });
    if (post[0].userId === user.id) {
      next();
    } else {
      res.status(403).send("Unauthorized");
    }
  } catch (error) {
    res.status(403).send("Unauthorized");
  }
};

const verifyUser = function (req, res, next) {
  try {
    const token = req.headers.authorization.split(" ")[1];
    const user = jwt.verify(token, process.env.REACT_APP_TOKEN_KEY);
    if (user.id === req.params.id) {
      next();
    }
  } catch (error) {
    res.status(403).send("Unauthorized");
  }
};

export { verifyPost, verifyPut, verifyUser };
