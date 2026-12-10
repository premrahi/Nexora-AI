import { getAuth } from "firebase-admin/auth";
import { app } from "../config/firebase.js";
import User from "../models/user.model.js";
import redis from "../../../shared/redis.js";
import Redis from "../../../shared/redis.js";

export const login = async (req, res) => {
  try {
    const { token } = req.body;
    const decoded = getAuth(app).verifyIdToken(token);

    let user = await User.findOne({ // we will look weather the user already exist or not
      firebaseUid: decoded.uid,
    });

    if (!user) { // if user doesnt exist we will create one
      user = await User.create({
        firebaseUid: (await decoded).uid,
        name: (await decoded).name,
        email: (await decoded).email,
        avatar: (await decoded).picture,
      });
    }

    const sessionId = crypto.randomUUID(); //creating session ID for browser

    await Redis.set( // this will set the session id in redis db for fast retrieval
      `session-${sessionId}`,
      JSON.stringify({
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      }),
      "EX",
      7 * 24 * 60 * 60,
    );

    res.cookie("session", sessionId, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    return res.status(200).json(user);
  } catch (e) {
    return res.status(500).json({ message: `login error : ${e}` });
  }
};

export const logout = async (req, res) => {
  try {
    const sessionId = req.cookies?.session;
    await redis.del(`session-${sessionId}`); // deleting session from redis

    res.clearCookie("session"); // clearing cookie from the browser
    res.status(200).json({ message: "logout successfully" });
  } catch (e) {
    return res.status(500).json({ message: `logout error : ${e}` });
  }
};
