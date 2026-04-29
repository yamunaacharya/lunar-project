import User from '../Models/user.model.js';

const AuthController = {
    Register: async (req, res) => {
        try{
            //extract the user send data
            const {name,email,password} = req.body;

            //check if all the required fields are provided
            if(!name || !email || !password){
                return res.status(400).json("Please provide name, email and password");
            }
            
            //checks if user is arleady registered
            const existingUser = await User.findOne({
                email: email
            })
            //if user already exists, send an error response
            if(existingUser){
                return res.status(400).json("User with this email already exists");
            }

           //if user is new, create a new user
            const newUser = new User({
                name,
                email,
                password
            })

            await newUser.save();
            //send success response
            res.status(200).json({
            message: "User registered successfully",
            User: newUser
        })
        console.log("new user created:", newUser)
           
        }catch(error){
            console.log("Error during registration:", error);
            res.status(500).json("An error occurred during registration");
        }   
    },
    Login: async (req, res) => {
        try{
            //extract the user send data
            const {email,password} = req.body;

            //check if all the required fields are provided
            if(!email || !password){
                return res.status(400).json("Please provide email and password");
            }
            
            //checks if user is already registered
            const existingUser = await User.findOne({
                email: email
            })
            console.log(existingUser);
            //if user does not exist, send an error response
            if(!existingUser){
                return res.status(400).json("User with this email does not exist");
            }
            if(existingUser.password !== password){
                return res.status(400).json("Invalid password");
            }
            //send success response
            res.status(200).json({
            message: "User logged in successfully",
            User: existingUser
        })

        }catch(error){
            console.log("Error during login:", error);
            res.status(500).json("An error occurred during login");
        }
    }
}

export default AuthController;