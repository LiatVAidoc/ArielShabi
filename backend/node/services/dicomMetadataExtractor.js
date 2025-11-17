
// TODO: enable more configurable metadata extraction based on user needs
/**
 * Extracts key metadata from a DICOM data set.
 * @param dataSet
 * @returns {{patientId, studyDate, modality, institutionName, studyDescription}}
 */
const extractDicomMetadata = (dataSet) => {
    return {
        patientId: dataSet.string('x00100020') || 'Unknown',
        studyDate: dataSet.string('x00080020') || 'Unknown',
        modality: dataSet.string('x00080060') || 'Unknown',
        institutionName: dataSet.string('x00080080') || 'Unknown',
        studyDescription: dataSet.string('x00081030') || 'Unknown'
    };
}

export {extractDicomMetadata};