import {Router} from 'express';
import {getDicomMetadata} from '../controllers/dicomController.js';


const router = Router();

router.post('/',getDicomMetadata);


export default router;