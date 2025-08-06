import { RequestContext } from "../../middleware/context.js";

export type ProblomeSectionControllerType = {
  createOrUpdateProblomeSection: (context: RequestContext) => Promise<any>;
  getAllProblems: (context: RequestContext) => Promise<any>;
  getProblemsByUser: (context: RequestContext) => Promise<any>;
  getProblemById: (context: RequestContext) => Promise<any>;
  updateProblem: (context: RequestContext) => Promise<any>;
  deleteProblem: (context: RequestContext) => Promise<any>;
};
