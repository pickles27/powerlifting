import { RegionStrength } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum } from "../transformers/enumConverters";

interface StrengthByRegionArgs {
  country: string;
  sex?: string | null;
  equipment?: string | null;
  event?: string | null;
  minCount?: number | null;
}

export const strengthByRegion = async (
  _: unknown,
  args: StrengthByRegionArgs,
  { pool }: Context,
) => {
  const { country, sex, equipment, event, minCount = 5 } = args;

  const { rows } = await pool.query(
    `
    SELECT
      state AS region,
      SUM(count)::int AS count,
      SUM(avg_dots * count) / NULLIF(SUM(count), 0) AS avg_dots,
      SUM(avg_total * count) / NULLIF(SUM(count), 0) AS avg_total,
      AVG(median_dots) AS median_dots
    FROM mv_strength_by_region
    WHERE country = $1
      AND ($2::text IS NULL OR sex = $2)
      AND ($3::text IS NULL OR equipment = $3)
      AND ($4::text IS NULL OR event = $4)
    GROUP BY state
    HAVING SUM(count) >= $5
    ORDER BY avg_dots DESC NULLS LAST
    `,
    [
      country,
      sex ?? null,
      equipment ? toDbEnum(equipment) : null,
      event ?? null,
      minCount ?? 5,
    ],
  );

  return rows.map((row) => ({
    region: row.region,
    avgDots: row.avg_dots != null ? parseFloat(row.avg_dots) : null,
    medianDots: row.median_dots != null ? parseFloat(row.median_dots) : null,
    avgTotal: row.avg_total != null ? parseFloat(row.avg_total) : null,
    count: parseInt(row.count, 10),
  })) as RegionStrength[];
};
