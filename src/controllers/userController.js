const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const register = async (request, response) => {
  try {
    const { name, username, email, password } = request.body;

    console.log('Register :- ', name, username, email, password);

    if (!name || !username || !email || !password) {
      return response.status(400).json({ message: 'All fields are required' });
    }

    const existingUsername = await User.findOne({ username: username });

    if (existingUsername) {
      return response.status(400).json({ message: 'Username already exists' });
    }

    const existingEmail = await User.findOne({ email: email });

    if (existingEmail) {
      return response.status(400).json({ message: 'Email already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = {
      name,
      username,
      email,
      password: hashedPassword,
      role: 'STUDENT',
      status: 'ACTIVE',
    };

    console.log('newUser :- ', newUser);

    const user = new User(newUser);
    await user.save();
    response
      .status(201)
      .json({ message: 'User registered successfully', data: newUser });
  } catch (error) {
    response.status(500).json({ message: error.message });
  }
};

const login = async (request, response) => {
  try {
    const { username, password } = request.body;
    console.log('Login :- ', username, password);

    const user = await User.findOne({ username: username });

    if (!user) {
      return response.status(404).json({ message: 'Username is not found' });
    }

    console.log('User :- ', user);

    const isMatch = await bcrypt.compare(password, user.password);

    console.log('isMatch :- ', isMatch);

    if (!isMatch) {
      return response.status(400).json({ message: 'Password is incorrect' });
    }

    const token = jwt.sign(
      {
        userId: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    response
      .status(200)
      .json({ message: 'User logged in successfully', data: { token } });
  } catch (error) {
    response.status(500).json({ message: error.message });
  }
};

const profile = (request, response) => {
  try {
    const user = request.user;
    response.status(200).json({ message: 'User profile', data: user });
  } catch (error) {
    response.status(500).json({ message: error.message });
  }
};

module.exports = { register, login, profile };
