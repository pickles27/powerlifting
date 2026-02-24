import { BodyweightAggregate } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum, toGraphQLEnum } from "../transformers/enumConverters";

interface TotalByBodyweightArgs {
  sex?: string | null;
  equipment?: string | null;
  event?: string | null;
  bodyweightMin?: number | null;
  bodyweightMax?: number | null;
  bucketSize?: number | null;
}

export const totalByBodyweight = async (
  _: unknown,
  args: TotalByBodyweightArgs,
  { pool }: Context,
) => {
  const { sex, equipment, event, bodyweightMin, bodyweightMax } = args;

  const { rows } = await pool.query(
    `
    SELECT bodyweight_bucket, avg_total, median_total, count, sex, equipment
    FROM mv_total_by_bodyweight
    WHERE ($1::text IS NULL OR sex = $1)
      AND ($2::text IS NULL OR equipment = $2)
      AND ($3::text IS NULL OR event = $3)
      AND ($4::numeric IS NULL OR bodyweight_bucket >= $4)
      AND ($5::numeric IS NULL OR bodyweight_bucket <= $5)
    ORDER BY bodyweight_bucket
    `,
    [
      sex ?? null,
      equipment ? toDbEnum(equipment) : null,
      event ?? null,
      bodyweightMin ?? null,
      bodyweightMax ?? null,
    ],
  );

  return rows.map((row) => ({
    bodyweightBucket: parseFloat(row.bodyweight_bucket),
    avgTotal: row.avg_total != null ? parseFloat(row.avg_total) : null,
    medianTotal: row.median_total != null ? parseFloat(row.median_total) : null,
    count: parseInt(row.count, 10),
    sex: row.sex,
    equipment: row.equipment ? toGraphQLEnum(row.equipment) : null,
  })) as BodyweightAggregate[];
};
