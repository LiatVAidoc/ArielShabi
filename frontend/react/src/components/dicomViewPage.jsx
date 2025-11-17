import {useState} from "react";
import S3UrlInput from "./s3UrlInput";
import {fetchDicomMetadata} from "../services/dicomFetcher";
import {CircularProgress} from "@mui/material";

const DicomViewPage = () => {
    const [s3Url, setS3Url] = useState(null);
    const [dicomMetadata, setDicomMetadata] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleSend = async () => {
        setLoading(true);
        const response = await fetchDicomMetadata(s3Url);

        if (!response) {
            setError('Failed to fetch DICOM metadata');
            setLoading(false);
            return;
        }

        setDicomMetadata(response);
        setLoading(false);
    };

    console.log(dicomMetadata);

    return (
        <div>
            <S3UrlInput value={s3Url} onChange={setS3Url} onSend={handleSend} isloading={loading}/>
            {loading ? (
                <CircularProgress/>
            ) : null}
        </div>

    )
}

export default DicomViewPage;