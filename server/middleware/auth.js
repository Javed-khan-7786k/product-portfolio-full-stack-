import jwt from 'jsonwebtoken';

export const JWT_SECRET = process.env.JWT_SECRET || 'product_portfolio_jwt_secret_key_2026';

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization || req.headers['authorization'] || req.headers['x-access-token'];
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'Access Denied: Authorization Token Required' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.substring(7) : authHeader;

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({ success: false, message: 'Invalid or Expired Authorization Token' });
  }
};

export const requireAdmin = (req, res, next) => {
  verifyToken(req, res, () => {
    if (req.user && req.user.role === 'admin') {
      next();
    } else {
      return res.status(403).json({ success: false, message: 'Forbidden: Admin Privilege Required' });
    }
  });
};
