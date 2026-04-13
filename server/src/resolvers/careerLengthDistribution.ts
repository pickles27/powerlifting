import { CareerLength } from "../__generated__/resolvers-types";
import { Context } from "../context";

export const careerLengthDistribution = async (
  _: unknown,
  __: unknown,
  { pool }: Context,
) => {
  const { rows } = await pool.query(
    `
    SELECT
      years_active,
      COUNT(*) AS lifter_count
    FROM (
      SELECT name,
        (EXTRACT(YEAR FROM MAX(date)) - EXTRACT(YEAR FROM MIN(date)))::INT AS years_active
      FROM lifts WHERE date IS NOT NULL GROUP BY name
    ) sub
    GROUP BY years_active
    ORDER BY years_active
    `,
  );

  return rows.map((row) => ({
    yearsActive: parseInt(row.years_active, 10),
    lifterCount: parseInt(row.lifter_count, 10),
  })) as CareerLength[];
};
