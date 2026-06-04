import { Router } from 'express';
import * as admin from '../controllers/adminController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/dashboard', admin.getDashboard);
router.get('/listings', admin.getAllListings);
router.patch('/listings/:id', admin.updateListingStatus);
router.delete('/listings/:id', admin.deleteListing);
router.get('/users', admin.getAllUsers);
router.patch('/users/:id', admin.updateUser);
router.delete('/users/:id', admin.deleteUser);

export default router;
