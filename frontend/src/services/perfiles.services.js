import api from "./api";

//La idea es que veamos el perfil del usuario. 
//Aca van las consultas que se aran al backend

export const getPerfiles = async () => {
  try {
    const response = await api.get("/perfiles"); //esto ocurre al ingresar en dicha "url"
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const getPerfilById = async (id) => {
  try {
    const response = await api.get(`/perfiles/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const createPerfil = async (perfilData) => {
  try {
    const response = await api.post("/perfiles", perfilData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const updatePerfil = async (id, perfilData) => {
  try {
    const response = await api.put(`/perfiles/${id}`, perfilData);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const deletePerfil = async (id) => {
  try {
    const response = await api.delete(`/perfiles/${id}`);
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const registerPerfil = async (perfilData) => {
  try {
    const response = await api.post("/perfiles/register", perfilData);
    return response.data;
  } catch (error) {
    throw error;
  }
};