import { Resolvers } from "./__generated__/resolvers-types";
import { lifts } from "./resolvers/lifts";
import { sbdByBodyweight } from "./resolvers/sbdByBodyweight";
import { totalByBodyweight } from "./resolvers/totalByBodyweight";
import { topLifters } from "./resolvers/topLifters";
import { totalProgressionByYear } from "./resolvers/totalProgressionByYear";
import { liftCountByFederation } from "./resolvers/liftCountByFederation";

export const resolvers: Resolvers = {
  Query: {
    lifts,
    sbdByBodyweight,
    totalByBodyweight,
    topLifters,
    totalProgressionByYear,
    liftCountByFederation,
  },
  Mutation: {},
};
