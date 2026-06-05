import { z } from "zod";

export const createAdminSchema =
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
      .max(50),

   organizationId:
      z.string()
      .min(1)

});