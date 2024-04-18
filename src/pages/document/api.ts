import axios  from "axios";

const baseUrl = import.meta.env.VITE_REACT_APP_API_URL;
type APIResult = {
    results: {
      Id: number;
      text: string;
    }[];
  };

export function getDocuments(params) {
    return axios.get<APIResult>(`${baseUrl}/embeddings/getdocuments`, params)
}

export function deleteDocuments(data, headers) {
    return axios.post(`${baseUrl}/embeddings/deletedocuments`, data, headers)
}