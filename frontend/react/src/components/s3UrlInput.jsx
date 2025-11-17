import {Button, TextField} from "@mui/material";
import {useMemo} from "react";
import {validateS3UrlDcm} from "../utils/s3Utils";
import "./s3url-input.css";

const S3UrlInput = ({value: s3Url, onChange: setS3Url, onSend, isloading}) => {
    const isValidS3Url = useMemo(() => !s3Url || validateS3UrlDcm(s3Url), [s3Url]);

    const disableButton = isloading || !s3Url || !isValidS3Url;

    return (
        <div className="s3url-input">
            <TextField error={!isValidS3Url} label="S3 URL" variant="outlined" fullWidth value={s3Url}
                       onChange={(e) => setS3Url(e.target.value)}/>
            <Button disabled={disableButton} variant="contained" color="secondary"
                    onClick={onSend}>Send</Button>
        </div>
    )
};

export default S3UrlInput;