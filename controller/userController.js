import User from '../model/user.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { hashToken, signToken } from '../utils/token.js';
class userController {

    async  loginUser(req, res){
       const { username, password } = req.body;
       if(!username || !password) {
          return res.status(400).json({
             success : false,
             message : "Please provide username and password"
          });
       }

       const user = await User.findOne({ username });
       if(!user) {
          return res.status(401).json({
             success : false,
             message : "Invalid username or password"
          });
       }

       const isPasswordValid = await bcrypt.compare(password, user.password);
       if(!isPasswordValid) {
          return res.status(401).json({
             success : false,
             message : "Invalid username or password"
          });
       }
       const payload = {
            _id : user._id,
       }

      //  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
       const token = signToken(payload);
       const {exp} = jwt.decode(token);
       user.tokens = user.tokens.filter(t => t.expiresAt > new Date());
       user.tokens.push({
          hash : hashToken(token),
          expiresAt : new Date(exp * 1000),
          deviceInfo : req.headers['user-agent']
       });
       await user.save();

       return res.status(200).json({
          success : true,
          message : "User logged in successfully",
          token
       });
    }

    async registerUser(req, res){
       const { name, username, password, confirmPassword, gender } = req.body;
       if(password !== confirmPassword) {
          return res.status(400).json({
             success : false,
             message : "Password and confirm password do not match"
          });   

       }
       if(!name || !username || !password) {
          return res.status(400).json({
             success : false,
             message : "Please provide name, username and password"
          });
       };

       const checkUser = await User.findOne({
        username
       });
       if(checkUser) {
          return res.status(400).json({
             success : false,
             message : "User already exists"
          });
       }

       try{
           const hashedPassword = await bcrypt.hash(password, 10);
           const newUser = await User.create({ name, username, password: hashedPassword, gender });
           return res.status(201).json({
              success : true,
              data : newUser,
              message : "User registered successfully"
           });
       }catch(error){
          return res.status(500).json({
             success : false,
             message : "Internal server error"
          });
       }
    }

    async getUserDetails(req, res){
       const user = await User.findById(req.userId).select('-password');
       if(!user) {
          return res.status(404).json({
             success : false,
             message : "User not found"
          });
       }
       return res.status(200).json({
          success : true,
          data : user,
          message : "User details fetched successfully"
       });
    }

    async updateUserDetails(req, res, userId){
        try {
            const user = await User.findById(req.userId).select('-password');
            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found"
                });
            }
            Object.assign(user, req.body);
            await user.save();
            return res.status(200).json({
                success: true,
                data: user,
                message: "User details updated successfully"
            });
        } catch (error) {
            console.error(error);
            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    }

    async getUserList(req, res){
        const userList = [
            {
                id : 1,
                name : "John Doe",
                email : "abc@gmail.com"
            },
            {
                id : 2,
                name : "Jane Doe",
                email : "def@gmail.com"
            }
        ];
        res.status(200).json({
            success : true,
            data : userList,
            message : "User list fetched successfully"
        });
    }

    async logoutUser(req, res){
       try {
         await User.updateOne(
            { _id: req.userId },
            { $pull: { tokens: { hash: req.token } } }
         );
          res.status(200).json({ success: true, message: "User logged out successfully" });
       }catch (error) {
          res.status(500).json({ success: false, message: "Internal server error" });
       }
    }

    
}
export default new userController();