import express from 'express';
import {createUser, getAllUsers, getUser, updateUser, deleteUser, bulkCreateUser, bulkUpdateUser} from '../controllers/userControllers.js'

const router = express.Router();


router.post('/', createUser);
router.get('/', getAllUsers);

router.post('/bulk', bulkCreateUser);
router.put('/logs', bulkUpdateUser);

router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete("/:id", deleteUser);


export default router;