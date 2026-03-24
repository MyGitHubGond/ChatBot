import axios from "axios";

const API = axios.create({
  baseURL:
    "https://chatbot-backend.onrender.com/api",
});

export default API;