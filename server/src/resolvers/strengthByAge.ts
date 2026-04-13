import { AgeStrength } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum, toGraphQLEnum } from "../transformers/enumConverters";

interface StrengthByAgeArgs {
  sex?: string | null;
  equipment?: string | null;
  event?: string | null;
}

export const strengthByAge = async (
  _: unknown,
  args: StrengthByAgeArgs,
  { pool }: Context,
) => {
  const { sex, equipment, event } = args;

  const { rows } = await pool.query(
    `
    SELECT age_bucket, avg_dots, count, sex, equipment
    FROM mv_strength_by_age
    WHERE ($1::text IS NULL OR sex = $1)
      AND ($2::text IS NULL OR equipment = $2)
      AND ($3::text IS NULL OR event = $3)
    ORDER BY age_bucket
    `,
    [
      sex ?? null,
      equipment ? toDbEnum(equipment) : null,
      event ?? null,
    ],
  );

  return rows.map((row) => ({
    ageBucket: parseInt(row.age_bucket, 10),
    avgDots: row.avg_dots != null ? parseFloat(row.avg_dots) : null,
    count: parseInt(row.count, 10),
    sex: row.sex ?? null,
    equipment: row.equipment ? toGraphQLEnum(row.equipment) : null,
  })) as AgeStrength[];
};
