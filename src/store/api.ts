import axios from "axios";

export function login(data) {
   return axios.post("http://localhost:3000/user/account/token/",data)
}

export function register(data) {
   return axios.post("http://localhost:3000/user/account/register/",data)
}

export function getinfo(data) {
   return axios.get("http://localhost:3000/user/account/info/",data)
}