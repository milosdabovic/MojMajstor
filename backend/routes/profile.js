const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { updateProfile, getProfile, uploadProfilePicture } = require('../controllers/profileController');
const multer = require('multer');
const path = require('path');

// postavljanje multera 
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // odredjivanje foldera za uploads
  },
  filename: (req, file, cb) => {
    cb(null, `${req.user._id}-${Date.now()}${path.extname(file.originalname)}`); // Kreiranje jedinstvenog imena fajla
  }
});

const upload = multer({ storage: storage });

router.get('/', protect, getProfile);
router.put('/update', protect, updateProfile);
router.post('/upload-photo', protect, upload.single('profilePicture'), uploadProfilePicture);

module.exports = router;