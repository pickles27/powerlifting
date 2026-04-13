import { Resolvers } from "./__generated__/resolvers-types";
import { lifts } from "./resolvers/lifts";
import { sbdByBodyweight } from "./resolvers/sbdByBodyweight";
import { totalByBodyweight } from "./resolvers/totalByBodyweight";
import { topLifters } from "./resolvers/topLifters";
import { totalProgressionByYear } from "./resolvers/totalProgressionByYear";
import { liftCountByFederation } from "./resolvers/liftCountByFederation";
import { strengthByCountry } from "./resolvers/strengthByCountry";
import { strengthByRegion } from "./resolvers/strengthByRegion";
import { strengthByAge } from "./resolvers/strengthByAge";
import { strengthByEquipment } from "./resolvers/strengthByEquipment";
import { strengthByTestedStatus } from "./resolvers/strengthByTestedStatus";
import { competitorGrowthByYear } from "./resolvers/competitorGrowthByYear";
import { careerLengthDistribution } from "./resolvers/careerLengthDistribution";
import { lifterHistory } from "./resolvers/lifterHistory";
import { lifterPercentile } from "./resolvers/lifterPercentile";

export const resolvers: Resolvers = {
  Query: {
    lifts,
    sbdByBodyweight,
    totalByBodyweight,
    topLifters,
    totalProgressionByYear,
    liftCountByFederation,
    strengthByCountry,
    strengthByRegion,
    strengthByAge,
    strengthByEquipment,
    strengthByTestedStatus,
    competitorGrowthByYear,
    careerLengthDistribution,
    lifterHistory,
    lifterPercentile,
  },
  Mutation: {},
};
