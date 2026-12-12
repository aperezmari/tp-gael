const User = require("./User.model.js");
const Hobby = require("./Hobby.model.js");
const Perfil = require("./Perfil.model.js");

User.belongsToMany(Hobby, { through: "userHobbies" });
Hobby.belongsToMany(User, { through: "userHobbies" });

User.hasOne(Perfil, { foreignKey: "IdUser" });
Perfil.belongsTo(User, { foreignKey: "IdUser" });

module.exports = {
    User,
    Hobby,
    Perfil
}
