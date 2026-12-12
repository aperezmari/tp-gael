// Crear un endpoint que me traiga a todos lo Perfiles y los hobbies a los cuales participan

const { User, Perfil } = require("../models/UsersPerfil.js");
const { Hobby } = require("../models/index.js");

const PerfilHobby = async (req, res) => {
  try {
    const consulta = await Perfil.findAll({
      include: { model: User, include: Hobby },
    });

    res.status(200).json(consulta);
  } catch (error) {
    res.status(500).json(error);
  }};

  module.exports = {
    PerfilHobby
  }
