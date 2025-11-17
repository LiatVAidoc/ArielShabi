import {Router} from 'express';
import {getDicomMetadata} from '../controllers/dicom-controller.js';


const router = Router();

router.post('/',getDicomMetadata);


export default router;