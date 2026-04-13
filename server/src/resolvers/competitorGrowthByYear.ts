import { CompetitorGrowth } from "../__generated__/resolvers-types";
import { Context } from "../context";

export const competitorGrowthByYear = async (
  _: unknown,
  __: unknown,
  { pool }: Context,
) => {
  const { rows } = await pool.query(
    `
    SELECT year, total_entries, unique_lifters
    FROM mv_competitor_growth
    ORDER BY year
    `,
  );

  return rows.map((row) => ({
    year: parseInt(row.year, 10),
    totalEntries: parseInt(row.total_entries, 10),
    uniqueLifters: parseInt(row.unique_lifters, 10),
  })) as CompetitorGrowth[];
};
