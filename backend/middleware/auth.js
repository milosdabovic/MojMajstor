const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      // Izvuci token iz Authorization headera
      token = req.headers.authorization.split(' ')[1];

      // Verifikacija tokena
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Pronađi korisnika po ID-ju iz tokena i dodaj ga na request objekat
      req.user = await User.findById(decoded.id).select('-password');
      next();
    } catch (error) {
      res.status(401).json({ msg: 'Nije autorizovano, token nevažeći.' });
    }
  }

  if (!token) {
    res.status(401).json({ msg: 'Nije autorizovano, token nije pronađen.' });
  }
};

module.exports = { protect };