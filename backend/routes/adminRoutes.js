const router = require('express').Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');
const c = require('../controllers/adminController');

router.use(auth, admin);
router.get('/users', c.listUsers);
router.delete('/users/:id', c.deleteUser);
router.get('/resumes', c.listResumes);
router.get('/portfolios', c.listPortfolios);

module.exports = router;
