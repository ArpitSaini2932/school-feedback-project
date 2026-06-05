
import {

   createAdmin,

   getAdminByIdService,

   getAllAdminsService

} from "./admin.service.js";

import {
   sendResponse
} from "../../utils/response.js";



// CREATE ADMIN

export const createAdminController =
async (req, res) => {

   try {

      const admin =
         await createAdmin(
            req.body
         );

      sendResponse(

         res,

         201,

         true,

         "Admin created successfully",

         admin
      );

   } catch (error) {

      res.status(400).json({

         success: false,

         message: error.message
      });
   }
};



// GET SINGLE ADMIN

export const getAdminByIdController =
async (req, res) => {

   try {

      const admin =
         await getAdminByIdService(

            req.params.adminId
         );

      if (!admin) {

         return res.status(404).json({

            success: false,

            message:
               "Admin not found"
         });
      }

      res.status(200).json({

         success: true,

         data: admin
      });

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};



// GET ALL ADMINS

export const getAllAdminsController =
async (req, res) => {

   try {

      const admins =
         await getAllAdminsService();

      res.status(200).json({

         success: true,

         data: admins
      });

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};
