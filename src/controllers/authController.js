const userModel = require('../models/User');
const bcrypt = require('bcrypt');
const generateToken = require('../utils/generateToken');

const registerUser = async (req, res) => {
    try {

        const { name, email, password } = req.body;

        
        if( !name || !email || !password ){
            return res.status(400).json({
                message: "All fields are required"
            });
        }
        
        const findUser = await userModel.findOne({ email });
        
        if(findUser){
            return res.status(400).json({
                message: "User already exists"
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = await userModel.create({
            name,
            email,
            password: hashedPassword
        });

        const token = generateToken(newUser);

        res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                role: newUser.role
            }
        })

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if(!email || !password){
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const userCheck = await userModel.findOne({ email });

        if(!userCheck){
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const passwordCheck = await bcrypt.compare(password, userCheck.password);

        if(!passwordCheck){
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        const token = generateToken(userCheck);

        res.status(200).json({
            message: "User logged in successfully",
            token,
            user: {
                id: userCheck._id,
                name: userCheck.name,
                email: userCheck.email,
                role: userCheck.role
            } 
        });

    } catch (error) {
        res.status(500).json({
            message: "Internal server error"
        });
    }
}

module.exports = {
    registerUser,
    loginUser
};