import { z } from "zod";

export const createOrganizationSchema =
z.object({

   name:
      z.string()
      .min(3)
      .max(100),

   code:
      z.string()
      .min(2)
      .max(10)
      .toUpperCase(),

   email:
      z.string()
      .email(),

   phone:
      z.string()
      .min(10)
      .max(15),

   address:
      z.string()
      .min(5)
      .max(200)

});