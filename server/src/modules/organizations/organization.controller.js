import {
   createOrganization,
   getOrganizationByIdService,
   getAllOrganizationsService
} from "./organization.service.js";

import { sendResponse } from "../../utils/response.js";


// CREATE ORGANIZATION

export const createOrganizationController = async (
   req,
   res
) => {
   try {

      const organization =
         await createOrganization(req.body);

      return sendResponse(
         res,
         201,
         true,
         "Organization created successfully",
         organization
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


// GET ORGANIZATION

export const getOrganizationByIdController = async (
   req,
   res
) => {
   try {

      const organization =
         await getOrganizationByIdService(
            req.params.organizationId
         );

      return sendResponse(
         res,
         200,
         true,
         "Organization fetched successfully",
         organization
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


// GET ALL ORGANIZATIONS

export const getAllOrganizationsController =
async (req, res) => {

   try {

      const organizations =
         await getAllOrganizationsService();

      return sendResponse(
         res,
         200,
         true,
         "Organizations fetched successfully",
         organizations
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