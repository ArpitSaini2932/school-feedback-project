
import {

   createOrganization,

   getOrganizationByIdService,

   getAllOrganizationsService

} from "./organization.service.js";

import {
   sendResponse
} from "../../utils/response.js";



// CREATE ORGANIZATION

export const createOrganizationController =
async (req, res) => {

   try {

      const organization =
         await createOrganization(
            req.body
         );

      sendResponse(

         res,

         201,

         true,

         "Organization created successfully",

         organization
      );

   } catch (error) {

      res.status(400).json({

         success: false,

         message: error.message
      });
   }
};



// GET SINGLE ORGANIZATION

export const getOrganizationByIdController =
async (req, res) => {

   try {

      const organization =
         await getOrganizationByIdService(

            req.params.organizationId
         );

      if (!organization) {

         return res.status(404).json({

            success: false,

            message:
               "Organization not found"
         });
      }

      res.status(200).json({

         success: true,

         data: organization
      });

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};



// GET ALL ORGANIZATIONS

export const getAllOrganizationsController =
async (req, res) => {

   try {

      const organizations =
         await getAllOrganizationsService();

      res.status(200).json({

         success: true,

         data: organizations
      });

   } catch (error) {

      res.status(500).json({

         success: false,

         message: error.message
      });
   }
};
