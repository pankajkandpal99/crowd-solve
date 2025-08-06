import {
  AuthenticationError,
  NotFoundError,
} from "../../../error-handler/index.js";
import { RequestContext } from "../../../middleware/context.js";
import { Problem } from "../../../models/problome.model.js";
import { ProblomeSectionControllerType } from "../../../types/controller/problome-controller-type.js";
import { logger } from "../../../utils/logger.js";
import { HttpResponse } from "../../../utils/service-response.js";

export const ProblomeSectionController: ProblomeSectionControllerType = {
  createOrUpdateProblomeSection: async (context: RequestContext) => {
    try {
      const result = await context.withTransaction(async (session) => {
        const userId = context.user?.id;
        const { files } = context;
        const {
          title,
          description,
          location,
          status,
          upvotes,
          uploadPath,
          image,
        } = context.body;

        const problome = new Problem({
          userId,
          title,
          description,
          location,
          status: status || "open",
          upvotes: upvotes || 0,
          uploadPath,
          createdBy: context.user?.id,
        });

        // Handle image upload
        if (files && files.length > 0) {
          problome.image = files[0].publicUrl || "";
        } else if (image && typeof image === "string") {
          problome.image = image;
        }

        console.log("problome : ", problome);

        await problome.save({ session });

        return {
          id: problome._id.toString(),
          title: problome.title,
          description: problome.description,
          location: problome.location,
          status: problome.status,
          upvotes: problome.upvotes,
          image: problome.image,
          createdAt: problome.createdAt,
        };
      });

      return HttpResponse.send(context.res, result, 200);
    } catch (error) {
      logger.error("Error creating problem:", error);
      throw error;
    }
  },

  getAllProblems: async (context: RequestContext) => {
    try {
      const result = await context.withTransaction(async (session) => {
        const problems = await Problem.find({})
          .session(session)
          .sort({ createdAt: -1 })
          .select("-uploadPath -image.path -__v")
          .lean();

        return problems.map((problem) => ({
          ...problem,
          id: problem._id,
          image: problem.image,
        }));
      });

      return HttpResponse.send(context.res, result, 200);
    } catch (error) {
      logger.error("Error fetching all problems:", error);
      throw error;
    }
  },

  getProblemsByUser: async (context: RequestContext) => {
    try {
      const result = await context.withTransaction(async (session) => {
        const userId = context.user?.id;

        if (!userId) {
          throw new NotFoundError("User not authenticated");
        }

        const problems = await Problem.find({ userId })
          .session(session)
          .sort({ createdAt: -1 })
          .select("-uploadPath -image.path -__v")
          .lean();

        // console.log("problomes : ", problems);

        return problems.map((problem) => ({
          ...problem,
          id: problem._id,
          image: problem.image,
        }));
      });

      return HttpResponse.send(context.res, result, 200);
    } catch (error) {
      logger.error("Error fetching user problems:", error);
      throw error;
    }
  },

  getProblemById: async (context: RequestContext) => {
    try {
      const result = await context.withTransaction(async (session) => {
        const { problomeId } = context.params;
        const userId = context.user?.id;

        if (!userId) {
          throw new AuthenticationError(
            "You are not authenticated to get this problome"
          );
        }

        const problem = await Problem.findById(problomeId)
          .session(session)
          .select("-uploadPath -image.path -__v");

        if (!problem) {
          throw new NotFoundError("Problem not found");
        }

        // console.log("problome : ", problem);

        if (!problem) {
          throw new NotFoundError("Problem not found");
        }

        return problem;
      });

      return HttpResponse.send(context.res, result, 200);
    } catch (error) {
      throw error;
    }
  },

  updateProblem: async (context: RequestContext) => {
    try {
      const result = await context.withTransaction(async (session) => {
        const { id } = context.params;
        const updateData = context.body;

        const problem = await Problem.findById({ _id: id }).session(session);

        if (!problem) {
          throw new NotFoundError("Problem not found");
        }

        if (context.files && context.files.length > 0) {
          updateData.image = context.files[0].publicUrl || "";
        } else if (updateData.image && typeof updateData.image === "string") {
          updateData.image = updateData.image;
        } else {
          updateData.image = problem.image;
        }

        if (updateData.status) {
          updateData.status = updateData.status.toLowerCase();
        }

        if (updateData.status) {
          updateData.status = updateData.status.toLowerCase();
        }

        updateData.updatedBy = context.user?.id;

        const updatedProblem = await Problem.findByIdAndUpdate(id, updateData, {
          new: true,
          session,
        }).select("-uploadPath -image.path -__v");

        return updatedProblem;
      });

      return HttpResponse.send(context.res, result, 200);
    } catch (error) {
      throw error;
    }
  },

  deleteProblem: async (context: RequestContext) => {
    try {
      const result = await context.withTransaction(async (session) => {
        const { id } = context.params;

        const problem = await Problem.findByIdAndDelete({ _id: id }).session(
          session
        );
        if (!problem) {
          throw new NotFoundError("Problem not found");
        }

        return {
          success: true,
          message: "Problem deleted successfully",
          deletedId: id,
        };
      });

      return HttpResponse.send(context.res, result, 200);
    } catch (error) {
      throw error;
    }
  },
} as const;
