const validateS3Url = (url) => {
    const s3UrlPattern =/^[^\/\s]+\/.+\.dcm$/;
    return s3UrlPattern.test(url);
};


export {validateS3Url};