const { User } = require("../models");

const getUsers = async (req, res) => {
  try {
    const users = await User.findAll();
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json(error);
  }
};

const getOldUser = async (req, res) => {
  try {
    const users = await User.findAll();
    if (users.length === 0) {
      return res.status(404).json({ message: "Usuarios no encontrados" });
    }
    let max = 0;
    let maxUser = {};
    for (let i = 0; i < users.length; i++) {
      if (users[i].edad > max) {
        max = users[i].edad;
        maxUser = users[i];
      }
    }
    res.status(200).json(maxUser);
  } catch (error) {
    res.status(500).json(error);
  }
};

const getUserById = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json(error);
  }
};

const createUser = async (req, res) => {
  try {
    const { firstName, lastName, dni, edad, mail } = req.body;
    const newUser = await User.create({ firstName, lastName, dni, edad, mail });
    res.status(201).json(newUser);
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { firstName, lastName, dni, edad, mail } = req.body;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    user.firstName = firstName;
    user.lastName = lastName;
    user.dni = dni;
    user.edad = edad;
    user.mail = mail;
    await user.save();
    res.status(200).json(user);
  } catch (error) {
    res.status(500).json(error);
  }
};

const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const user = await User.findByPk(id);
    if (!user) {
      return res.status(404).json({ message: "Usuario no encontrado" });
    }
    await user.destroy();
    res.status(200).json({ message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).json(error);
  }
};
//TARJETA 1 EMAIL UNICO 

const registerUser = async(req, res) => {
  try {
    const { firstName, lastName, dni, edad, mail } = req.body;
    if (!mail){
      return res.status(400).json({
        message: "Es oblgatorio un mail"
      })
    }

    const existingUser = await User.findOne(
      {
        where: { mail }
      }
    );


    if (existingUser) {
      return res.status(400).json({ message: "Email ya usado"})
    }

    if (!firstName){
      return res.status(400).json({ message: "Es obligatorio un nombre" });
    }
    if (!lastName){
      return res.status(400).json({ message: "Es obligatorio un apellido" });
    }
    if (!dni){
      return res.status(400).json({ message: "Es obligatorio un DNI" });
    }
    if (!edad){
      return res.status(400).json({ message: "Es obligatorio la edad" });
    }
    
    const newUser = await User.create({
      firstName,
      lastName,
      dni,
      edad,
      mail: mail.trim()
    });
    return res.status(201).json({ message: "Registrado ok", 
      user: newUser
    })    
  } catch( error ) {
    console.error("Error para registrar correo del user: ", error)
    return res.status(500).json({message: "Server error"})
  }
}

module.exports = {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getOldUser,
  registerUser
};
