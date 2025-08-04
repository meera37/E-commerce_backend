const users = require("../model/userModel");
const jwt = require('jsonwebtoken')

//register
exports.registerController = async (req, res) => {
    const { username, email, password } = req.body
    console.log(username, email, password);

    try {
        const existingUser = await users.findOne({ email: email }) 

        if (existingUser) {
            res.status(409).json('Already user exists')
        }
        else {
            const newUser = new users({
                username,    
                email,
                password,
            })
            await newUser.save() 
            res.status(201).json(newUser)
        }
    } catch (error) {
        res.status(500).json(error)
    }
}


//login
exports.loginController = async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const existingUser = await users.findOne({ email });
    if (!existingUser) {
      return res.status(404).json("User not found");
    }

    if (existingUser.password !== password) {
      return res.status(401).json("Invalid credentials");
    }

    const isAdmin = email === "admin@gmail.com";

    const token = jwt.sign({ userMail: existingUser.email }, 'secretkey');
    res.status(201).json({ existingUser, token, isAdmin });
  } catch (err) {
    res.status(500).json(err);
  }
};