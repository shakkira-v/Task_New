import jwt from "jsonwebtoken";

const protect = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // token undo check
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ message: "No token" });
    }

    // token extract
    const token = authHeader.split(" ")[1];

    // verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // user id store cheyyuka
    req.user = decoded.userId;

    next(); // next route il pokum
  } catch (error) {
    return res.status(401).json({ message: "Not authorized" });
  }
};

export default protect;
