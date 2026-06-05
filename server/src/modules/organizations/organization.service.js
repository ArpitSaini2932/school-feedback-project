
import Organization
from "../../models/organization.model.js";



// CREATE ORGANIZATION

export const createOrganization =
async (organizationData) => {

   const existingOrganization =
      await Organization.findOne({

         code:
         organizationData.code
      });

   if (existingOrganization) {

      throw new Error(
         "Organization already exists"
      );
   }

   const organization =
      await Organization.create({

         name:
            organizationData.name,

         code:
            organizationData.code,

         email:
            organizationData.email,

         phone:
            organizationData.phone,

         address:
            organizationData.address
      });

   return organization;
};



// GET SINGLE ORGANIZATION

export const getOrganizationByIdService =
async (organizationId) => {

   return await Organization.findById(
      organizationId
   );
};



// GET ALL ORGANIZATIONS

export const getAllOrganizationsService =
async () => {

   return await Organization.find();
};