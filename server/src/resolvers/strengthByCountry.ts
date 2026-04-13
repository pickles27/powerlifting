import { CountryStrength, CountrySortOrder } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum } from "../transformers/enumConverters";

interface StrengthByCountryArgs {
  sex?: string | null;
  equipment?: string | null;
  event?: string | null;
  minCount?: number | null;
  limit?: number | null;
  order?: CountrySortOrder | null;
}

export const strengthByCountry = async (
  _: unknown,
  args: StrengthByCountryArgs,
  { pool }: Context,
) => {
  const { sex, equipment, event, minCount = 20, limit = 15, order = CountrySortOrder.Desc } = args;

  const orderBy = order === CountrySortOrder.Asc ? "ASC" : "DESC";
  const { rows } = await pool.query(
    `
    SELECT
      country,
      SUM(count)::int AS count,
      SUM(avg_dots * count) / NULLIF(SUM(count), 0) AS avg_dots,
      SUM(avg_total * count) / NULLIF(SUM(count), 0) AS avg_total,
      AVG(median_dots) AS median_dots
    FROM mv_strength_by_country
    WHERE ($1::text IS NULL OR sex = $1)
      AND ($2::text IS NULL OR equipment = $2)
      AND ($3::text IS NULL OR event = $3)
    GROUP BY country
    HAVING SUM(count) >= $4
    ORDER BY avg_dots ${orderBy} NULLS LAST
    LIMIT $5
    `,
    [
      sex ?? null,
      equipment ? toDbEnum(equipment) : null,
      event ?? null,
      minCount ?? 20,
      limit ?? 15,
    ],
  );

  return rows.map((row) => ({
    country: row.country,
    avgDots: row.avg_dots != null ? parseFloat(row.avg_dots) : null,
    medianDots: row.median_dots != null ? parseFloat(row.median_dots) : null,
    avgTotal: row.avg_total != null ? parseFloat(row.avg_total) : null,
    count: parseInt(row.count, 10),
  })) as CountryStrength[];
};
