import { z } from "zod";


// REGISTER VALIDATION

export const registerSchema =
z.object({

   fullName:
      z.string()
      .min(3)
      .max(100),

   email:
      z.string()
      .email(),

   password:
      z.string()
      .min(6)
      .max(50)

});


// LOGIN VALIDATION

export const loginSchema =
z.object({

   email:
      z.string()
      .email(),

   password:
      z.string()
      .min(6)

});