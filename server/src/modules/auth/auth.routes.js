
import express from "express";

import {

   register,

   login,

   getMeController

} from "./auth.controller.js";

import {
   validate
} from "../../middleware/validate.middleware.js";

import {
   protect
} from "../../middleware/auth.middleware.js";

import {

   registerSchema,

   loginSchema

} from "../../validations/auth.validation.js";

const router = express.Router();



// REGISTER

router.post(

   "/register",

   validate(
      registerSchema
   ),

   register
);



// LOGIN

router.post(

   "/login",

   validate(
      loginSchema
   ),

   login
);



// GET CURRENT USER

router.get(

   "/me",

   protect,

   getMeController
);

export default router;
