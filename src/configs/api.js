import axios from "axios";

const token = localStorage.getItem("token");
const retryCount = localStorage.getItem("retryCount");

const api = axios.create({
  baseURL: "https://fakestoreapi.com/",
  timeout: 5000,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  },
});

// api.interceptors.response.use(
//   (res) => {
//     if (res.request.responseURL === "https://fakestoreapi.com/refresh") {
//       localStorage.setItem(retryCount, 0);
//       localStorage.setItem(token, res.data.token);
//     }

//     return res;
//   },
//   (error) => {
//     if (error.code === 401 && (retryCount ?? 0) === 0) {
//       api
//         .post("/refresh", {
//           refreshToken: `Bearer ${refreshToken}`,
//         })
//         .then();
//     } else if ((retryCount ?? 0 === 1) && error.code === 401) {
//       location.pathname = "/login";
//     }
//   }
// );

export default api;
