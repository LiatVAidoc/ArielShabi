import {downloadDicomFile} from '../dicom-downloader.js';

const getDicomMetadata = async (req, res) => {
    const dicomFileUrl = req.query.url;
    if (!dicomFileUrl) {
        res.status(400).send({error: 'Missing url query parameter'});
        return;
    }

    const dicomFile = await downloadDicomFile(dicomFileUrl);
    if (!dicomFile) {
        res.status(500).send({error: 'Failed to download DICOM file'});
        return;
    }

    // For demonstration, we will just return the size of the downloaded file
    res.send({fileSize: dicomFile.length});
}


export {getDicomMetadata};