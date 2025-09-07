const User = require('../models/User');

// Ažuriranje profila (za majstora: opis)
exports.updateProfile = async (req, res) => {
  const { description } = req.body;
  const user = req.user; // Podaci o korisniku dolaze iz auth middleware-a

  if (user.role !== 'master') {
    return res.status(403).json({ msg: 'Samo majstori mogu ažurirati svoj opis.' });
  }

  try {
    user.description = description || user.description;
    await user.save();
    res.json({ description: user.description });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};

// Dobijanje podataka profila (za trenutno ulogovanog korisnika)
exports.getProfile = async (req, res) => {
  const user = req.user;
  res.json(user);
};
// Upload slike profila
exports.uploadProfilePicture = async (req, res) => {
  
  const user = req.user;
 
  if (!req.file) {
    return res.status(400).json({ msg: 'Nije poslata nijedna slika.' });
  }

  const imageUrl = `http://localhost:5000/uploads/${req.file.filename}`;

  try {
    user.profilePictureUrl = imageUrl;
    await user.save();
    res.json({ msg: 'Slika profila uspješno ažurirana.', profilePictureUrl: imageUrl });
  } catch (error) {
    res.status(500).send('Server Error');
  }
};