import Redis from "../../shared/redis.js";

const protect = async (req, res, next) => {
  try {
    const sessionId = req.cookies?.session;
    if (!sessionId) {
      return res.status(401).json({ message: "unauthorized!" });
    }

    const session = await Redis.get(`session-${sessionId}`);
    if (!session) {
      return res.status(401).json({ message: "session expired!" });
    }

    req.user = JSON.parse(session);
    console.log("session user:", req.user); // temporary
    next();
  } catch (e) {
    console.error("Protect error:", e);
    return res.status(500).json({ message: "Protect error" });
  }
};

export default protect ;
