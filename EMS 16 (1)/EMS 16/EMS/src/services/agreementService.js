import api from "../api/axiosInstance";
import { API_ENDPOINTS } from "../api/endpoints";

const getCollection = (responseData) => {
  if (Array.isArray(responseData)) {
    return responseData;
  }

  if (Array.isArray(responseData?.data)) {
    return responseData.data;
  }

  if (Array.isArray(responseData?.agreements)) {
    return responseData.agreements;
  }

  if (Array.isArray(responseData?.data?.agreements)) {
    return responseData.data.agreements;
  }

  if (responseData?.agreement) {
    return [responseData.agreement];
  }

  if (responseData?.data?.agreement) {
    return [responseData.data.agreement];
  }

  return [];
};

export const uploadAgreement = (formData) =>
  api.post(API_ENDPOINTS.agreements.upload, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const getAgreementTemplates = async () => {
  console.log(API_ENDPOINTS.agreements);
  console.log("Endpoint:", API_ENDPOINTS.agreements.getAll);

  const response = await api.get(API_ENDPOINTS.agreements.getAll);

  return getCollection(response.data);
};

export const getAgreementStatus = getAgreementTemplates;
export const getAgreementTypes = getAgreementTemplates;

export const getPendingAgreementCount = async (employeeId) => {
  const response = await api.get(API_ENDPOINTS.agreements.pending(employeeId));
  return getCollection(response.data);
};

export const getSignedAgreementCount = async (employeeId) => {
  const response = await api.get(API_ENDPOINTS.agreements.signed(employeeId));
  return getCollection(response.data);
};

export const viewAgreement = (employeeAgreementId) =>
  api.get(API_ENDPOINTS.agreements.viewAgreement(employeeAgreementId), {
    responseType: "blob",
    dedupe: false,
  });

export const viewSignedAgreement = (employeeAgreementId) =>
  api.get(API_ENDPOINTS.agreements.viewSigned(employeeAgreementId), {
    responseType: "blob",
    dedupe: false,
  });

export const downloadSignedAgreement = (employeeAgreementId) =>
  api.get(API_ENDPOINTS.agreements.downloadSigned(employeeAgreementId), {
    responseType: "blob",
    dedupe: false,
  });

export const signAgreement = ({
  employeeId,
  agreementCode,
  signatureName,
  signedLocation,
  signatureImage,
}) => {
  const formData = new FormData();

  formData.append("SignatureImage", signatureImage);

  return api.post(API_ENDPOINTS.agreements.sign, formData, {
    params: {
      EmployeeId: employeeId,
      AgreementCode: agreementCode,
      SignatureName: signatureName,
      SignedLocation: signedLocation,
    },
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

export const getAdminAgreements = getAgreementTemplates;
export const getMyAgreements = async () => {
  const response = await api.get(API_ENDPOINTS.agreements.myAgreements);
  return getCollection(response.data);
};

export const getPendingCount = getPendingAgreementCount;
export const getSignedCount = getSignedAgreementCount;

export const downloadAgreement = (agreementId) =>
  api.get(API_ENDPOINTS.agreements.download(agreementId), {
    responseType: "blob",
    dedupe: false,
  });

export const getAgreementFile = async (agreementId) => {
  const response = await api.get(API_ENDPOINTS.agreements.filePath(agreementId), {
    dedupe: false,
  });

  return response.data;
};
