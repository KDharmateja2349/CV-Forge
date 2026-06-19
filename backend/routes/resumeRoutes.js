const router = require('express').Router();
const auth = require('../middleware/auth');
const c = require('../controllers/resumeController');

router.get('/', auth, c.list);
router.post('/', auth, c.create);
router.get('/:id', auth, c.get);
router.put('/:id', auth, c.update);
router.delete('/:id', auth, c.remove);
router.get('/:id/pdf', auth, c.downloadPdf);

module.exports = router;
