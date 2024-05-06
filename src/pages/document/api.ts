import axios  from "axios";

const baseUrl = import.meta.env.VITE_REACT_APP_API_URL;
type APIResult = {
  results: {
    id: number;
    text: string;
  }[];
};

type UserPersonaResult = {
  results: {
    username: string;
    persona: string;
  }[];
};

export function getDocuments(params) {
    return axios.get<APIResult>(`${baseUrl}/embeddings/getdocuments`, params)
}

export function deleteDocuments(data, headers) {
    return axios.post(`${baseUrl}/embeddings/deletedocuments`, data, headers)
}

export function getHistory(params) {
  return axios.get<APIResult>(`${baseUrl}/chat/getHistory`, params)
}

export function saveChatHistory(data, headers) {
    return axios.post(`${baseUrl}/chat/saveChatHistory`, data, headers)
}

export function getOrdinaryUserPersonaList(params) {
  return axios.get<UserPersonaResult>(`${baseUrl}/getOrdinaryUserPersonaList`, params)
}

export function getUserPersonaList(params) {
  return axios.get<UserPersonaResult>(`${baseUrl}/getUserPersonaList`, params)
}

export function OrdinaryUserUpgrade(data, headers) {
    return axios.post(`${baseUrl}/OrdinaryUserUpgrade`, data, headers)
}

export function OrdinaryUserDemotion(data, headers) {
    return axios.post(`${baseUrl}/OrdinaryUserDemotion`, data, headers)
}

export function DeleteUser(data, headers) {
    return axios.post(`${baseUrl}/DeleteUser`, data, headers)
}

export function ResetUser(data, headers) {
    return axios.post(`${baseUrl}/ResetUser`, data, headers)
}

export function editDocument(data, headers) {
    return axios.post(`${baseUrl}/EditDocuments`, data, headers)
}

export function deleteChatHistory(data, headers) {
    return axios.post(`${baseUrl}/chat/deleteChatHistory`, data, headers)
}



