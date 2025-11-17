const validateS3UrlDcm = (url) => {
    const s3UrlPattern =/^[^\/\s]+\/.+\.dcm$/;
    return s3UrlPattern.test(url);
};


export {validateS3UrlDcm};