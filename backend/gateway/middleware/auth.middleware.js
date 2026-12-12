import Redis from "../../shared/redis.js";

const protect = async (req, res, next) => {
  try {
    const sessionId = req.cookies?.session;

    if (!sessionId) {
      return res.status(400).json({ message: "unauthorized!" });
    }
    const session = await Redis.get(`session-${sessionId}`);
    if (!session) {
      return res.status(400).json({ message: "session expired!" });
    }

    req.user = JSON.parse(session);
    next();
  } catch (e) {
    return res.status(400).json({ message: "Protect Error ,"(e) });
  }
};


export default protect ;
