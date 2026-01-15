const isAdmin = (req, res, next) => {
  if (req.userRole !== 'admin') {
    return res.status(403).json({ 
      message: 'Access denied. Admin privileges required.' 
    });
  }
  next();
};

const isUser = (req, res, next) => {
  if (!req.userRole) {
    return res.status(403).json({ 
      message: 'Access denied. User authentication required.' 
    });
  }
  next();
};

module.exports = { isAdmin, isUser };