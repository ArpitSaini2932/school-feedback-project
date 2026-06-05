
import jwt from "jsonwebtoken";

import bcrypt from "bcryptjs";

import User
from "../../models/user.model.js";

import {
   sendResponse
} from "../../utils/response.js";



// REGISTER

export const register =
async (req, res) => {

   try {

      const {

         fullName,

         email,

         password

      } = req.body;

      const existingUser =
         await User.findOne({

            email
         });

      if (existingUser) {

         return sendResponse(

            res,

            400,

            false,

            "User already exists"
         );
      }

      const hashedPassword =
         await bcrypt.hash(
            password,
            10
         );

      const user =
         await User.create({

            fullName,

            email,

            password:
               hashedPassword
         });

      sendResponse(

         res,

         201,

         true,

         "User registered successfully",

         user
      );

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};



// LOGIN

export const login =
async (req, res) => {

   try {

      const {

         email,

         password

      } = req.body;

      const user =
         await User.findOne({

            email

         }).select("+password");

      if (!user) {

         return sendResponse(

            res,

            400,

            false,

            "Invalid credentials"
         );
      }

      const isPasswordMatched =
         await bcrypt.compare(

            password,

            user.password
         );

      if (!isPasswordMatched) {

         return sendResponse(

            res,

            400,

            false,

            "Invalid credentials"
         );
      }

      const token =
         jwt.sign(

            {

               id: user._id,

               role: user.role,

               organizationId:
                  user.organizationId

            },

            process.env.JWT_SECRET,

            {

               expiresIn: "7d"
            }
         );

      const userWithoutPassword =
         await User.findById(
            user._id
         );

      sendResponse(

         res,

         200,

         true,

         "Login successful",

         {

            token,

            user:
               userWithoutPassword
         }
      );

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};

// GET CURRENT USER

export const getMeController =
async (req, res) => {

   try {

      const user =
         await User.findById(

            req.user.id

         ).select("-password");

      sendResponse(

         res,

         200,

         true,

         "User fetched successfully",

         user
      );

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};
