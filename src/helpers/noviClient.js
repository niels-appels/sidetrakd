import axios from "axios";

const noviClient = axios.create({
  baseURL: "https://novi-backend-api-wgsgz.ondigitalocean.app/api",
  headers: {
    "novi-education-project-id": import.meta.env.VITE_NOVI_PROJECT_ID,
  },
});

export default noviClient;