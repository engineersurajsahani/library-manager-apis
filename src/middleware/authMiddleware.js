const jwt = require('jsonwebtoken');
require('dotenv').config();

const authMiddleware = (request, response, next) => {
  const { token } = request.headers;

  if (!token) {
    return response
      .status(401)
      .json({ message: 'Unauthorized and token not found' });
  }

  const decodedToken = jwt.verify(token, process.env.JWT_SECRET);

  if (!decodedToken) {
    return response.status(401).json({ message: 'Token is not valid' });
  }

  request.user = decodedToken;

  next();
};

module.exports = authMiddleware;
