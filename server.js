const express = require('express');
const bookRouter = require('./src/routes/bookRouter');
const issueBookRouter = require('./src/routes/issueBookRouter');
const userRouter = require('./src/routes/userRouter');
const db = require('./src/config/db');
const { limiter, securityHeaders } = require('./src/middleware/security');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors('*'));
app.use(express.json());

// Security middleware
app.use(securityHeaders);
app.use(limiter);

const PORT = process.env.PORT || 4000;

const requestLoggerMiddleware = (request, response, next) => {
  console.log(`${request.method} ${request.url} ${new Date().toISOString()}`);
  next();
};

app.use(requestLoggerMiddleware);

app.get('/health', (request, response) => {
  response.status(200).json({
    status: 'OK',
    message: 'Server is healthy',
  });
});

app.use('/api/v1/books', bookRouter);
app.use('/api/v1/issue-books', issueBookRouter);
app.use('/api/v1/users', userRouter);

app.listen(PORT, () => {
  console.log('Server is running on port 4000');
});
