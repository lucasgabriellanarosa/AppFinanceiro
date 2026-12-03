import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
  const { user } = req.cookies;

  if (!user) {
    res.status(401).json({ message: "Usuário não autenticado." });
    return;
  }

  try {
    const decoded = jwt.verify(user, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    res.status(401).json({ message: "Usuário não autorizado." });
    return;
  }
};
