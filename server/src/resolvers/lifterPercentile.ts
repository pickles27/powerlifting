import { LifterPercentile } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum, toGraphQLEnum } from "../transformers/enumConverters";

interface LifterPercentileArgs {
  name: string;
  weightClass: string;
  equipment: string;
}

export const lifterPercentile = async (
  _: unknown,
  args: LifterPercentileArgs,
  { pool }: Context,
): Promise<LifterPercentile | null> => {
  const { name, weightClass, equipment } = args;

  const { rows } = await pool.query(
    `
    WITH cohort AS (
      SELECT name,
        MAX(dots) AS best_dots
      FROM lifts
      WHERE weight_class_kg = $2
        AND equipment = $3
        AND dots IS NOT NULL
        AND total_kg IS NOT NULL
      GROUP BY name
    ),
    ranked AS (
      SELECT name, best_dots,
        RANK() OVER (ORDER BY best_dots DESC) AS rank,
        COUNT(*) OVER () AS total
      FROM cohort
    )
    SELECT rank::INT, total::INT,
      ROUND((1 - (rank::float / total)) * 100, 1)::float AS percentile
    FROM ranked
    WHERE name = $1
    LIMIT 1
    `,
    [name, weightClass, toDbEnum(equipment)],
  );

  if (rows.length === 0) {
    return null;
  }

  const row = rows[0];
  return {
    rank: parseInt(row.rank, 10),
    total: parseInt(row.total, 10),
    percentile: parseFloat(row.percentile),
    weightClass,
    equipment: toGraphQLEnum(equipment) as LifterPercentile["equipment"],
  };
};
