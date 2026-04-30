import express from 'express';
import authController from '../controller/authController.js';

const router = express.Router();

router.post('/login', authController.login);
router.post('/user_details', authController.userDetails);
router.post('/logout', authController.logout);

export default router;