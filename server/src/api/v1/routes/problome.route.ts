import { withFileUpload } from "../../../utils/file-upload-utils.js";
import { createApiHandler } from "../../../utils/api-factory.js";
import { Router } from "express";
import { ProblomeSectionController } from "../controllers/problome.controller.js";
import {
  problomeSchema,
  problomeUpdateSchema,
} from "../../../schema/problome.schema.js";

export default (router: Router) => {
  router.post(
    "/problome/create",
    createApiHandler(
      ProblomeSectionController.createOrUpdateProblomeSection,
      withFileUpload(
        {
          requireAuth: true,
          useTransaction: true,
          bodySchema: problomeSchema,
        },
        "problome-image",
        {
          convertTextToJson: true,
          validateBeforeAuth: false,
          pathStructure: "problomes",
        }
      )
    )
  );

  router.get(
    "/problome/get-all-problomes",
    createApiHandler(ProblomeSectionController.getAllProblems, {
      useTransaction: true,
      requireAuth: true,
    })
  );

  router.get(
    "/problome/get-all",
    createApiHandler(ProblomeSectionController.getProblemsByUser, {
      useTransaction: true,
      requireAuth: true,
    })
  );

  router.get(
    "/problome/get-by-id/:problomeId",
    createApiHandler(ProblomeSectionController.getProblemById, {
      useTransaction: true,
      requireAuth: true,
    })
  );

  router.put(
    "/problome/:id",
    createApiHandler(
      ProblomeSectionController.updateProblem,
      withFileUpload(
        {
          requireAuth: true,
          useTransaction: true,
          bodySchema: problomeUpdateSchema,
        },
        "problome-image",
        {
          convertTextToJson: true,
          validateBeforeAuth: false,
          pathStructure: "problomes",
        }
      )
    )
  );

  router.delete(
    "/problome/:id",
    createApiHandler(ProblomeSectionController.deleteProblem, {
      useTransaction: true,
      requireAuth: true,
    })
  );
};
