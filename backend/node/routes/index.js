import {Router} from "express";
import dicomRouter from './dicom-router.js';


const router = Router();

router.get('/dicom-metadata', dicomRouter);

export default router;