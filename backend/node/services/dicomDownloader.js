import fs from 'fs';
import path from 'path';
import {GetObjectCommand, S3Client} from "@aws-sdk/client-s3";
import {fileURLToPath} from 'url';
import dicomParser from "dicom-parser";
import {extractDicomMetadata} from "./dicomMetadataExtractor.js";
import logger from "./logger.js";

const {parseDicom} = dicomParser;

// Define __dirname for ES modules
const __dirname = path.dirname(fileURLToPath(import.meta.url));

let s3Client;

// Setup AWS credentials from secrets.json
try {
    const secrets = JSON.parse(fs.readFileSync(path.join(__dirname, '../secrets.json')));
    s3Client = new S3Client({
        region: secrets.REGION || 'us-east-2',
        credentials: {
            accessKeyId: secrets.AWS_ACCESS_KEY_ID,
            secretAccessKey: secrets.AWS_SECRET_ACCESS_KEY,
            sessionToken: secrets.AWS_SESSION_TOKEN
        }
    });

} catch (error) {
    logger.error('Error loading secrets.json:', error.message);
}

/**
 * Downloads a DICOM file from S3 and extracts its metadata
 * @param {string} s3Path - Path to the DICOM file in S3 (bucket-name/path/to/file.dcm)
 * @returns {Object} - Object containing the DICOM metadata
 */
async function downloadDicomFile(s3Path) {
    if (!s3Client) {
        logger.error('S3 Client not initialized');
        return null;
    }

    try {
        const [bucket, ...keyParts] = s3Path.split('/');

        if (!bucket || keyParts.length === 0) {
            logger.error('path must be in the format bucket-name/path/to/file.dcm');
            return null;
        }
        const key = keyParts.join('/');

        const command = new GetObjectCommand({
            Bucket: bucket,
            Key: key
        });

        const response = await s3Client.send(command);

        const bodyContents = await response.Body.transformToByteArray();
        const buffer = Buffer.from(bodyContents);

        return parseDicomFile(buffer);

    } catch (error) {
        if (error.name === 'NoSuchKey') {
            logger.error(`File not found at S3 path: ${s3Path}`);
        } else {
            logger.error(`Error processing DICOM file ${s3Path}:`, error.message);
        }
        return null; // Return null to indicate failure
    }
}

/**
 * Parses DICOM file and extracts metadata
 * @param {Buffer} buffer - Buffer containing DICOM file data
 * @returns {Object} - Object containing DICOM metadata
 */
function parseDicomFile(buffer) {
    const dataSet = parseDicom(buffer);

    return extractDicomMetadata(dataSet)
}

export {
    downloadDicomFile,
    parseDicomFile
};