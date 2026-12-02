import axios from "axios";//axios is a promise-based HTTP client for the browser and node.js. It makes it easy to send asynchronous HTTP requests to REST endpoints and perform CRUD operations. It can be used in plain JavaScript or with frameworks like React, Vue, and Angular.

const api = axios.create({//create an instance of axios with default configuration
  baseURL: "http://localhost:3000",//base URL for the API requests
});

api.interceptors.request.use((config) => {//intercept the request before it is sent
    const user = JSON.parse(localStorage.getItem("user"));//get the user object from local storage
    if (user && user.token) {//if the user object exists and has a token, add the token to the request headers
        config.headers.Authorization = `Bearer ${user.token}`;//add the token to the request headers
    }
    return config;//return the modified config object
});
export default api;