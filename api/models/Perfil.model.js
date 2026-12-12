const { sequelize } = require("../config/db.js");
const { DataTypes } = require("sequelize");
// Crear un modelo Perfil que sea una relacion uno a uno con Users,
//  debera tener los siguientes datos, mail, contraseña, 
//  url de una imgen de perfil, religion y username
const Perfil = sequelize.define(
  "Perfil",
  {
    mail: {
      type: DataTypes.STRING,
      unique: true,
    },
    contraseña:{
        type: DataTypes.STRING,
        unique : true,
    },
    pfp:{
        type: DataTypes.STRING,
        unique: true,
    },
    religion:{
        type: DataTypes.STRING,
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    }
  },
  {
    tableName: "perfiles",
    timestamps: false,
  },
);

module.exports = Perfil;