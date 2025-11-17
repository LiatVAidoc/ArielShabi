import {useState} from "react";
import S3UrlInput from "../s3UrlInput";
import {fetchDicomMetadata} from "../../services/dicomFetcher";
import DicomMetaDataViewer from "./dicomMetaDataViewer";
import SystemLoader from "../SystemLoader";
import "./dicom-view-page.css";

const DicomViewPage = () => {
    const [s3Url, setS3Url] = useState(null);
    const [dicomMetadata, setDicomMetadata] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSend = async () => {
        setLoading(true);
        setError(null);
        setDicomMetadata(null);

        const response = await fetchDicomMetadata(s3Url);

        if (!response) {
            setError('Failed to fetch DICOM metadata');
            setLoading(false);
            return;
        }

        setDicomMetadata(response);
        setLoading(false);
    };

    return (
        <div className="dicom-view-page">
            <S3UrlInput value={s3Url} onChange={setS3Url} onSend={handleSend} isloading={loading}/>
            {
                error ? <div className="dicom-metadata-error">{error}</div> : null
            }
            {loading ? (
                // <CircularProgress className="dicom-metadata-loader"/>
                <SystemLoader className="dicom-metadata-loader"/>
            ) : <DicomMetaDataViewer data={dicomMetadata}/>}
        </div>

    )
}

export default DicomViewPage;