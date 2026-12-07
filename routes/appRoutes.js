import express from 'express';
import { home, about, services, adm, postAdm } from '../controllers/appControllers.js';
import { createPost, getPost, post } from '../controllers/postControllers.js';
import { reg, log } from '../controllers/authControllers.js';
import { authMiddleware } from '../middleware/authMiddleware.js';
import { upload } from '../middleware/upload.js';

const router = express.Router();

router.get('/', getPost);
router.post('/posts', upload.single('media'), createPost);
router.get('/about', about);
router.get('/services', getPost);
router.post('/adm', postAdm);
router.get('/posts', post);
router.get('/reg', reg);
router.get('/log', log);

export default router;