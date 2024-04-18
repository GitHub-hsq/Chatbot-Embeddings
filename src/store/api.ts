import axios from "axios";

const apiURL = import.meta.env.VITE_REACT_APP_API_URL;

export function login(data) {
   return axios.post(`${apiURL}/user/account/token/`,data)
}

export function register(data) {
   return axios.post(`${apiURL}/user/account/register/`,data)
}

export function getinfo(data) {
   return axios.get(`${apiURL}/user/account/info/`,data)
}
export function editUserInfo(data, headers) {
   return axios.post(`${apiURL}/user/account/editUserInfo`,data, headers)
}

export function sendTextEmbedding(data, headers) {
   return axios.post(`${apiURL}/chat/uploadText`,data, headers)
}