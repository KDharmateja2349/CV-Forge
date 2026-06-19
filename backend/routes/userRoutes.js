const router = require('express').Router();
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const c = require('../controllers/userController');

router.get('/me', auth, c.getMe);
router.put('/me', auth, c.updateMe);
router.put('/me/password', auth, c.changePassword);
router.post('/me/photo', auth, upload.single('photo'), c.uploadPhoto);

module.exports = router;
