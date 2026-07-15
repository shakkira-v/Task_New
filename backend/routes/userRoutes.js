import express from 'express';
import { userRegistration, login } from '../controller/userController.js';
import protect from '../middleware/auth.js';
const router = express.Router();
router.post('/register', userRegistration);
router.post('/login', login);
router.get("/profile", protect, (req, res) => {
  res.json({
    message: "Profile fetched",
    userId: req.user
  });
});
export default router;