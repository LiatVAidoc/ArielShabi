import {Card} from "@mui/material";
import './dicom-metadata-viewer.css';

const DicomMetaDataViewer = ({data}) => {

    return (
        data ? (
            <Card variant="outlined">
                <div className="dicom-metadata-card">
                    <h3>DICOM Metadata</h3>
                    <p><strong>Patient ID:</strong> {data.patientId}</p>
                    <p><strong>Study Date:</strong> {data.studyDate}</p>
                    <p><strong>Modality:</strong> {data.modality}</p>
                    <p><strong>Institution Name:</strong> {data.institutionName}</p>
                    <p><strong>Study Description:</strong> {data.studyDescription}</p>
                </div>
            </Card>
        ) : null
    )
};

export default DicomMetaDataViewer;