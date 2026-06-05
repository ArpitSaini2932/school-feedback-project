import {

   createClassroom,

   getAllClassrooms,

   getClassroomById

} from "./classroom.service.js";

import {
   sendResponse
} from "../../utils/response.js";



export const createClassroomController =
async (req, res) => {

   try {

      const classroom =
         await createClassroom(

            req.body,

            req.user
         );

      sendResponse(

         res,

         201,

         true,

         "Classroom created successfully",

         classroom
      );

   } catch (error) {

      res.status(400).json({

         success: false,

         message:
            error.message
      });
   }
};



export const getAllClassroomsController =
async (req, res) => {

   try {

      const classrooms =
         await getAllClassrooms(

            req.user.organizationId
         );

      sendResponse(

         res,

         200,

         true,

         "Classrooms fetched successfully",

         classrooms
      );

   } catch (error) {

      res.status(500).json({

         success: false,

         message:
            error.message
      });
   }
};



export const getClassroomByIdController =
async (req, res) => {

   try {

      const classroom =
         await getClassroomById(

            req.params.classroomId,

            req.user.organizationId
         );

      if (!classroom) {

         return res.status(404).json({

            success: false,

            message:
               "Classroom not found"
         });
      }

      sendResponse(

         res,

         200,

         true,

         "Classroom fetched successfully",

         classroom
      );

   } catch (error) {

      res.status(500).json({

         success: false,

         message:
            error.message
      });
   }
};