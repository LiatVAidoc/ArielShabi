import {downloadDicomFile} from '../services/dicomDownloader.js';

/**
 * Controller to get DICOM metadata from a given file URL.
 * req body should contain {url: "s3-bucket/path/to/dicom.dcm"}
 * @param req
 * @param res
 * @returns {Promise<void>}
 */
const getDicomMetadata = async (req, res) => {
    const dicomFileUrl = req.body?.url;
    if (!dicomFileUrl) {
        res.status(400).send({error: 'Missing DICOM file URL, provide in request body as {url: "s3-bucket/path/to/dicom.dcm"}'});
        return;
    }

    const dicomMetadata = await downloadDicomFile(dicomFileUrl);
    if (!dicomMetadata) {
        res.status(500).send({error: 'Failed to download DICOM file'});
        return;
    }

    res.send(dicomMetadata);
}


export {getDicomMetadata};