import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../../models/user.model.js";

export const registerUser = async (data) => {
   const existingUser = await User.findOne({
      email: data.email
   });

   if (existingUser) {
      throw new Error("User already exists");
   }

   const hashedPassword = await bcrypt.hash(
      data.password,
      10
   );

   const user = await User.create({
      ...data,
      password: hashedPassword
   });
   user.password = undefined;
   return user;
};

export const loginUser = async (
   email,
   password
) => {
   const user = await User.findOne({ email });

   if (!user) {
      throw new Error("Invalid credentials");
   }

   const isMatch = await bcrypt.compare(
      password,
      user.password
   );

   if (!isMatch) {
      throw new Error("Invalid credentials");
   }

   const token = jwt.sign(
      {
         id: user._id,
         role: user.role,
         organizationId: user.organizationId
      },
      process.env.JWT_SECRET,
      {
         expiresIn: "7d"
      }
   );
    user.password = undefined;
   return {
      user,
      token
   };
};