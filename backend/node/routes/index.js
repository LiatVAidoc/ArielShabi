import {Router} from "express";
import dicomRouter from './dicom-router.js';


const router = Router();

router.use('/dicom-metadata', dicomRouter);

export default router;