import { TestedStrength } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum } from "../transformers/enumConverters";

interface StrengthByTestedStatusArgs {
  sex?: string | null;
  equipment?: string | null;
  event?: string | null;
}

export const strengthByTestedStatus = async (
  _: unknown,
  args: StrengthByTestedStatusArgs,
  { pool }: Context,
) => {
  const { sex, equipment, event } = args;

  const { rows } = await pool.query(
    `
    SELECT year, tested, avg_dots, count
    FROM mv_strength_by_tested
    WHERE ($1::text IS NULL OR sex = $1)
      AND ($2::text IS NULL OR equipment = $2)
      AND ($3::text IS NULL OR event = $3)
    ORDER BY year, tested
    `,
    [
      sex ?? null,
      equipment ? toDbEnum(equipment) : null,
      event ?? null,
    ],
  );

  return rows.map((row) => ({
    year: parseInt(row.year, 10),
    tested: row.tested === 'Yes',
    avgDots: row.avg_dots != null ? parseFloat(row.avg_dots) : null,
    count: parseInt(row.count, 10),
  })) as TestedStrength[];
};
