import express from 'express';
import {v4 as uuidv4} from 'uuid';
import {createUser, deleteUser, getId, getUsers, updateUser} from '../controllers/users.js';
const router = express.Router();

router.get('/', getUsers);

router.post( '/',createUser);

router.get('/:id',getId);

router.delete('/:id', deleteUser);

router.patch('/:id',updateUser);

export default router;