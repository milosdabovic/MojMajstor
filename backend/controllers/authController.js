const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Funkcija za generisanje JWT tokena
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '1h' });
};

// Registracija korisnika
exports.registerUser = async (req, res) => {
  const { firstName, lastName, email, password, birthYear, role, phoneNumber, city, specialties, description } = req.body;
 
  try {
    let user = await User.findOne({ email });

    if (user) {
      return res.status(400).json({ msg: 'Korisnik sa ovim emailom već postoji.' });
    }

    user = new User({
      firstName,
      lastName,
      email,
      password,
      birthYear,
      role,
      phoneNumber,
      city,
      specialties,
      description
    });

    await user.save();

    res.status(201).json({
      _id: user._id,
      firstName: user.firstName,
      email: user.email,
      role: user.role,
      token: generateToken(user._id)
    });

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Prijava korisnika
exports.loginUser = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        firstName: user.firstName,
        email: user.email,
        role: user.role,
        token: generateToken(user._id)
      });
    } else {
      res.status(401).json({ msg: 'Nevažeći podaci za prijavu.' });
    }

  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};