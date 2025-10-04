import express from 'express';
import { Login } from '../models/Login.js';
const router = express.Router();

router.post('/', async (req, res) => {
    const { username, password } = req.body;

    const user = await Login.findOne({ username });
    if (!user) {
        return res.status(404).send('User not found');
    }

    if (user.password !== password) {
        return res.status(401).send('Invalid password');
    }

    res.status(200).send('Login successful');
});

export default router;
