import axios from "axios";
import config from "../config";

const url = config.SERVER_URL + '/api/dicom-metadata';

const fetchDicomMetadata = async (dicomUrl) => {
    try {
        const response = await axios.post(url, {url: dicomUrl});

        return response.data;
    } catch (error) {
        //TODO: check error response status and handle accordingly
        //TODO: Logger
        console.error('Error fetching DICOM metadata:', error);
        return null;
    }
};

export {fetchDicomMetadata};