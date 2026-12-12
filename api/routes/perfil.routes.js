const { Router } = require("express");
const {
  PerfilHobby
} = require("../controllers/Perfil.controllers");

const routes = Router();

routes.get("/", PerfilHobby);

module.exports = routes;
