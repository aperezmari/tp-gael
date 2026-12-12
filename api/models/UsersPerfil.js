
const User = require("./User.model.js")
const Perfil = require("./Perfil.model.js")

User.hasOne(Perfil,{
   foreignKey:"IdUser" 
   
})

Perfil.belongsTo(User, {foreignKey: "IdUser"})

module.exports = {User, Perfil};