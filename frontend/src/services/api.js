import axios from "axios";
// Busca nuestra api :)
const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json"
  }
});

export default api; //exporta la api para usarla. 