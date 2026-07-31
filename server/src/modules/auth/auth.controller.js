import {
   registerUser,
   loginUser
} from "./auth.service.js";

import User from "../../models/user.model.js";

import {
   sendResponse
} from "../../utils/response.js";


// REGISTER

export const register = async (req, res) => {
   try {

      const user = await registerUser(req.body);

      return sendResponse(
         res,
         201,
         true,
         "User registered successfully",
         user
      );

   } catch (error) {

      return sendResponse(
         res,
         400,
         false,
         error.message
      );
   }
};


// LOGIN

export const login = async (req, res) => {
   try {

      const result = await loginUser(
         req.body.email,
         req.body.password
      );

      return sendResponse(
         res,
         200,
         true,
         "Login successful",
         result
      );

   } catch (error) {

      return sendResponse(
         res,
         400,
         false,
         error.message
      );
   }
};


// GET CURRENT USER

export const getMeController = async (req, res) => {
   try {

      const user = await User.findById(
         req.user._id
      ).select("-password");

      return sendResponse(
         res,
         200,
         true,
         "User fetched successfully",
         user
      );

   } catch (error) {

      return sendResponse(
         res,
         500,
         false,
         error.message
      );
   }
};