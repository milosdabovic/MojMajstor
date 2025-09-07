const User = require('../models/User');

// Pretraga majstora
exports.searchMasters = async (req, res) => {
  const { specialty } = req.query;
  const filter = { role: 'master' };
 
  if (specialty) {
    filter.specialties = { $regex: specialty, $options: 'i' }; // Pretraga po specijalnosti (case-insensitive)
  }

  try {
    const masters = await User.find(filter).select('-password -ratings');
    res.json(masters);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Dobijanje detalja o majstoru
exports.getMasterById = async (req, res) => {
  try {
    const master = await User.findById(req.params.id).select('-password');
    if (!master || master.role !== 'master') {
      return res.status(404).json({ msg: 'Majstor nije pronađen.' });
    }
    // Izracunavanje prosjecne ocjene
    let averageRating = 0;
    if (master.ratings.length > 0) {
      const totalRating = master.ratings.reduce((sum, rating) => sum + rating.rating, 0);
      averageRating = totalRating / master.ratings.length;
    }
    res.json({ ...master.toObject(), averageRating });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// Ocjenjivanje majstora
exports.rateMaster = async (req, res) => {
  const { rating } = req.body;
  const masterId = req.params.id;
  const clientId = req.user._id;

  if (req.user.role !== 'client') {
    return res.status(403).json({ msg: 'Samo klijenti mogu ocjenjivati majstore.' });
  }
 
  try {
    const master = await User.findById(masterId);
    if (!master) {
      return res.status(404).json({ msg: 'Majstor nije pronađen.' });
    }

    // Provjeravamo da li je klijent vec ocijenio majstora
    const existingRating = master.ratings.find(r => r.client.toString() === clientId.toString());
   
    if (existingRating) {
      existingRating.rating = rating; // Auzriramo ocjenu majstora
    } else {
      master.ratings.push({ rating, client: clientId }); // Dodavanje nove ocjene
    }

    await master.save();
    res.json({ msg: 'Ocjena uspješno sačuvana.' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};