import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

import User from "../../models/user.model.js";

export const registerUser = async (data) => {
   // Check if email already exists
   const existingUser = await User.findOne({
      email: data.email.toLowerCase().trim()
   });

   if (existingUser) {
      throw new Error("User already exists.");
   }

   // Hash password
   const hashedPassword = await bcrypt.hash(
      data.password,
      10
   );

   // Create user
   const user = await User.create({
      ...data,
      email: data.email.toLowerCase().trim(),
      password: hashedPassword
   });

   // Remove password before returning
   const userObject = user.toObject();
   delete userObject.password;

   return userObject;
};

export const loginUser = async (
   email,
   password
) => {

   // Find user with password
   const user = await User.findOne({
      email: email.toLowerCase().trim()
   }).select("+password");

   if (!user) {
      throw new Error("Invalid email or password.");
   }

   // Check if account is active
   if (!user.isActive) {
      throw new Error("Your account has been deactivated.");
   }

   // Compare password
   const passwordMatched =
      await bcrypt.compare(
         password,
         user.password
      );

   if (!passwordMatched) {
      throw new Error("Invalid email or password.");
   }

   // Generate JWT
   const token = jwt.sign(
      {
         id: user._id,
         role: user.role,
         organizationId:
            user.organizationId
      },
      process.env.JWT_SECRET,
      {
         expiresIn:
            process.env.JWT_EXPIRES_IN || "7d"
      }
   );

   // Remove password before returning
   const userObject = user.toObject();
   delete userObject.password;

   return {
      user: userObject,
      token
   };
};