import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import Post from "../models/post.js";
import ErrorLogs from "../models/errorLogs.js";
import random from "random-string-generator";
import nodemailer from "nodemailer";
import dotenv from 'dotenv';
dotenv.config();
const today = new Date();
const exp = new Date(today);
exp.setDate(today.getDate() + 30);
export const signUp = async (req, res) => {
    try {
        const { email, password, first_name, last_name, birthday } = req.body;
        const password_digest = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS));
        const user = new User({
            email,
            password_digest,
            first_name,
            last_name,
            birthday,
        });
        if (user) {
            await user.save();
            const payload = {
                id: user._id,
                first_name: user.first_name,
                last_name: user.last_name,
                birthday: user.birthday,
                email: user.email,
                roles: user.roles,
                exp: Math.floor(exp.getTime() / 1000),
            };
            const token = jwt.sign(payload, process.env.TOKEN_KEY);
            res.status(201).json({ token });
        }
    }
    catch (error) {
        res.status(400).json({ error: error.message });
    }
};
export const signIn = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email: email }).select("username email roles password_digest first_name last_name birthday following bio");
        if (!user) {
            res.status(401).send("Invalid Credentials");
            return;
        }
        if (await bcrypt.compare(password, user.password_digest)) {
            const payload = {
                id: user._id,
                first_name: user.first_name,
                last_name: user.last_name,
                birthday: user.birthday,
                email: user.email,
                roles: user.roles,
                following: user.following,
                bio: user.bio,
                exp: Math.floor(exp.getTime() / 1000),
            };
            const token = jwt.sign(payload, process.env.TOKEN_KEY);
            res.status(200).json({ token });
        }
        else {
            res.status(401).send("Invalid Credentials");
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const verify = async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        if (!authHeader) {
            res.status(401).json({ error: "No authorization token provided" });
            return;
        }
        const token = authHeader.split(" ")[1];
        if (token) {
            const payload = jwt.verify(token, process.env.TOKEN_KEY);
            const user = await User.findOne({ email: payload.email }).select("username email roles password_digest first_name last_name birthday following bio");
            if (!user) {
                res.status(401).send("Invalid Credentials");
                return;
            }
            const payload2 = {
                id: user._id,
                first_name: user.first_name,
                last_name: user.last_name,
                birthday: user.birthday,
                email: user.email,
                roles: user.roles,
                following: user.following,
                bio: user.bio,
                exp: Math.floor(exp.getTime() / 1000),
            };
            res.status(200).json(payload2);
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        res.status(200).json(user);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getFriendsPosts = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        const myPosts = await Post.find({ userId: String(req.params.id) });
        const friendsPosts = [...myPosts];
        if (user) {
            for (const friend of user.following) {
                const posts = await Post.find({ userId: String(friend.userId) });
                friendsPosts.push(...posts);
            }
            const sortedPosts = friendsPosts.sort((a, b) => {
                return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            });
            const arrayPost = [];
            for (const post of sortedPosts) {
                const userPost = post.toObject();
                const postUser = await User.findById(post.userId);
                if (postUser) {
                    const userData = postUser.toJSON();
                    userPost.bio = userData.bio;
                    arrayPost.push(userPost);
                }
            }
            res.status(200).json(arrayPost);
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updateBio = async (req, res) => {
    try {
        if (await User.findById(req.params.id)) {
            const user = await User.findByIdAndUpdate(req.params.id, { bio: req.body }, {
                new: true,
            });
            res.status(200).json(user);
        }
        else {
            res.status(404).json({ error: `User ${req.params.id} does not exist!` });
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updateFollowing = async (req, res) => {
    try {
        if (await User.findById(req.params.id)) {
            const user = await User.findByIdAndUpdate(req.params.id, { $push: { following: req.body } }, { new: true });
            res.status(200).json(user);
        }
        else {
            res.status(404).json({ error: `User ${req.params.id} does not exist!` });
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const updateFollowed = async (req, res) => {
    try {
        if (await User.findById(req.params.id)) {
            const user = await User.findByIdAndUpdate(req.params.id, { $push: { followed: req.body } }, { new: true });
            res.status(200).json(user);
        }
        else {
            res.status(404).json({ error: `User ${req.params.id} does not exist!` });
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const deleteUser = async (req, res) => {
    try {
        const { id } = req.params;
        const deleted = await User.findByIdAndDelete(id);
        if (deleted) {
            res.status(200).send("User deleted");
        }
        else {
            res.status(404).send("User not found");
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getUserSuggestions = async (req, res) => {
    try {
        const users = await User.aggregate([
            { $sample: { size: 20 } },
            { $project: { password_digest: 0 } }
        ]);
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getUserFriends = async (req, res) => {
    try {
        const friends = await User.findById(req.params.id).select('following');
        res.status(200).json(friends);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getUserFriend = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (user) {
            const boolean = user.following.some(user => user.userId === req.params.userId);
            res.status(200).json(boolean);
        }
        else {
            res.status(200).json(false);
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getSearchUsers = async (req, res) => {
    try {
        const users = await User.find({ first_name: String(req.params.first), last_name: String(req.params.last) });
        if (users) {
            res.status(200).json(users);
        }
        else {
            res.status(200).json(false);
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const getSearchBar = async (req, res) => {
    try {
        const users = await User.find({
            $or: [
                { first_name: { $regex: `^${req.params.first}`, $options: 'i' } },
                { last_name: { $regex: `^${req.params.last}`, $options: 'i' } }
            ]
        });
        res.status(200).json(users);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const createLink = async (req, res) => {
    const { email } = req.body;
    try {
        if (email) {
            const token = random(30);
            const user = await User.findOneAndUpdate({ email: email }, { $set: { reset_token: token } }, { new: true, upsert: false });
            if (!user) {
                res.status(404).send('No user found with that email address');
                return;
            }
            const transporter = nodemailer.createTransport({
                host: process.env.EMAIL_HOST,
                port: process.env.EMAIL_PORT,
                auth: {
                    user: process.env.EMAIL_USER,
                    pass: process.env.EMAIL_PASS,
                },
            });
            const mailOptions = {
                from: process.env.EMAIL_USER,
                to: email,
                subject: 'Password Reset',
                text: `Click the following link to reset your password: ${process.env.APP_URL || 'http://localhost:3001/reset-password/'}reset-password/${user._id}/${token}`
            };
            transporter.sendMail(mailOptions, (error, info) => {
                if (error) {
                    res.status(500).send('Error sending email');
                }
                else {
                    res.status(200).send('Check your email for instructions on resetting your password');
                }
            });
        }
        else {
            res.status(404).send('Email not found');
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const authResetLink = async (req, res) => {
    const { token, userId } = req.params;
    try {
        const user = await User.findOne({ _id: userId }).select("reset_token");
        if (!user) {
            res.status(401).send("Invalid Credentials");
            return;
        }
        if (user.reset_token) {
            if (user.reset_token === token) {
                res.status(200).send(true);
            }
            else {
                res.status(200).send(false);
            }
        }
        else {
            res.status(404).send('Invalid or expired token');
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const resetPassword = async (req, res) => {
    const { password } = req.body;
    try {
        const password_digest = await bcrypt.hash(password, Number(process.env.SALT_ROUNDS));
        const user = await User.findByIdAndUpdate(req.params.userId, { password_digest: password_digest }, {
            new: true,
        });
        if (user) {
            res.status(200).send('Password successfully reseted');
            await User.findByIdAndUpdate(req.params.userId, { reset_token: '' }, {
                new: true,
            });
        }
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
export const createErrorLog = async (req, res) => {
    try {
        const errorLog = new ErrorLogs(req.body);
        await errorLog.save();
        res.status(201).json(errorLog);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
};
//# sourceMappingURL=users.js.map