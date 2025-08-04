import axios from 'axios';

const authEndpoint = "https://accounts.spotify.com/authorize?";
const clientId = "";
const redirectUri = "http://localhost:3000";
const scopes = ["user-library-read", "playlist-read-private"];

export const LoginEndpoint = `${authEndpoint}client_id=${clientId}&redirect_uri=${redirectUri}&scope=${scopes.join(
  "%20"
)}&response_type=token&show_dialog=true`;

// Create an Axios instance
const apiClient = axios.create({
  baseURL: "https://api.spotify.com/v1/",
});

// Function to set the token in the header
export const setClientToken = (token) => {
  apiClient.interceptors.request.use(async function (config) {
    config.headers.Authorization = "Bearer " + token; // Fixed space issue here
    return config;
  });
};

export default apiClient;
