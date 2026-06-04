import { Router } from 'express';
import * as wishlist from '../controllers/wishlistController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

router.get('/', authenticate, wishlist.getWishlist);
router.post('/:carId', authenticate, wishlist.toggleWishlist);
router.delete('/:carId', authenticate, wishlist.toggleWishlist);

export default router;
