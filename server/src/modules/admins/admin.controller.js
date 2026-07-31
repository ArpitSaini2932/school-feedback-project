import {
   createAdmin,
   getAdminByIdService,
   getAllAdminsService
} from "./admin.service.js";

import { sendResponse } from "../../utils/response.js";


// CREATE ADMIN

export const createAdminController = async (req, res) => {
   try {

      const admin = await createAdmin(req.body);

      return sendResponse(
         res,
         201,
         true,
         "Admin created successfully",
         admin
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


// GET SINGLE ADMIN

export const getAdminByIdController = async (req, res) => {
   try {

      const admin = await getAdminByIdService(
         req.params.adminId
      );

      return sendResponse(
         res,
         200,
         true,
         "Admin fetched successfully",
         admin
      );

   } catch (error) {

      return sendResponse(
         res,
         404,
         false,
         error.message
      );
   }
};


// GET ALL ADMINS

export const getAllAdminsController = async (req, res) => {
   try {

      const admins =
         await getAllAdminsService();

      return sendResponse(
         res,
         200,
         true,
         "Admins fetched successfully",
         admins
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