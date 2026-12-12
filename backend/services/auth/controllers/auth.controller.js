import crypto from "node:crypto";
import { getAuth } from "firebase-admin/auth";
import { app } from "../config/firebase.js";
import User from "../models/user.model.js";
import redis from "../../../shared/redis.js";

const SESSION_TTL = 7 * 24 * 60 * 60; // seconds

export const login = async (req, res) => {
  const { token } = req.body ?? {};
  if (!token) return res.status(400).json({ message: "token is required" });

  let decoded;
  try {
    decoded = await getAuth(app).verifyIdToken(token);
  } catch (e) {
    return res.status(401).json({ message: "invalid or expired token" });
  }

  try {
    const user = await User.findOneAndUpdate(
      { firebaseUid: decoded.uid },
      {
        $set: {
          name: decoded.name,
          email: decoded.email,
          avatar: decoded.picture,
        },
      },
      { new: true, upsert: true, setDefaultsOnInsert: true },
    );

    const sessionId = crypto.randomUUID();

    await redis.set(
      `session-${sessionId}`,
      JSON.stringify({ userId :user._id ,name: user.name, email: user.email, avatar: user.avatar }),
      "EX",
      SESSION_TTL,
    );

    res.cookie("session", sessionId, {
      httpOnly: true,
      secure: false, // true in production (HTTPS)
      sameSite: "strict",
      maxAge: SESSION_TTL * 1000,
    });

    return res.status(200).json(user);
  } catch (e) {
    console.error("login error:", e);
    return res.status(500).json({ message: "login failed" });
  }
};

export const logout = async (req, res) => {
  try {
    const sessionId = req.cookies?.session;
    if (sessionId) await redis.del(`session-${sessionId}`);
    res.clearCookie("session");
    return res.status(200).json({ message: "logged out" });
  } catch (e) {
    console.error("logout error:", e);
    return res.status(500).json({ message: "logout failed" });
  }
};