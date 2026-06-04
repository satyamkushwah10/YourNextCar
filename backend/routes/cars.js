import { Router } from 'express';
import multer from 'multer';
import * as cars from '../controllers/carController.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 5 * 1024 * 1024 } });

router.get('/', cars.getCars);
router.get('/my', authenticate, cars.getMyCars);
router.get('/recent', authenticate, cars.getRecentlyViewed);
router.get('/:id', cars.getCarById);
router.post('/', authenticate, cars.addCar);
router.put('/:id', authenticate, cars.updateCar);
router.delete('/:id', authenticate, cars.deleteCar);
router.post('/upload', authenticate, upload.single('image'), cars.uploadImage);
router.post('/:carId/view', authenticate, cars.recordView);
router.post('/:carId/report', cars.reportListing);

export default router;
