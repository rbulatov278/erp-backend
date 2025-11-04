const express = require('express');
const router = express.Router();
const fileController = require('./controllers/fileController');
const authenticate = require('../auth/middleware/authenticate');
const upload = require('./middleware/upload');

router.post('/upload', authenticate, upload.single('file'), fileController.upload);
router.get('/list', authenticate, fileController.list);
router.get('/:id', authenticate, fileController.getFile);
router.get('/download/:id', authenticate, fileController.download);
router.delete('/delete/:id', authenticate, fileController.remove);
router.put('/update/:id', authenticate, upload.single('file'), fileController.update);

module.exports = router;