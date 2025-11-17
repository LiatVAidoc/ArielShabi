import {Router} from "express";
import dicomRouter from './dicomRouter.js';


const router = Router();

router.use('/dicom-metadata', dicomRouter);

export default router;