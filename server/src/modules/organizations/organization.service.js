import Organization from "../../models/organization.model.js";


// CREATE ORGANIZATION

export const createOrganization = async (organizationData) => {

   const existingOrganization =
      await Organization.findOne({
         $or: [
            {
               code: organizationData.code
            },
            {
               name: organizationData.name
            }
         ]
      });

   if (existingOrganization) {
      throw new Error(
         "Organization already exists."
      );
   }

   const organization =
      await Organization.create({
         name: organizationData.name,
         code: organizationData.code,
         email: organizationData.email,
         phone: organizationData.phone,
         address: organizationData.address,
         isActive: true
      });

   return organization;
};


// GET ORGANIZATION

export const getOrganizationByIdService =
async (organizationId) => {

   const organization =
      await Organization.findById(
         organizationId
      );

   if (!organization) {
      throw new Error(
         "Organization not found."
      );
   }

   return organization;
};


// GET ALL ORGANIZATIONS

export const getAllOrganizationsService =
async () => {

   return await Organization
      .find()
      .sort({
         name: 1
      });

};