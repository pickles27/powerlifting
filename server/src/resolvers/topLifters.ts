import { LeaderboardEntry } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum, toGraphQLEnum } from "../transformers/enumConverters";

interface TopLiftersArgs {
  sex?: string | null;
  equipment?: string | null;
  event?: string | null;
  weightClassKg?: string | null;
  scoreBy?: string | null;
  limit?: number | null;
}

export const topLifters = async (
  _: unknown,
  args: TopLiftersArgs,
  { pool }: Context,
) => {
  const {
    sex,
    equipment,
    event,
    weightClassKg,
    scoreBy = "DOTS",
    limit = 100,
  } = args;

  const { rows } = await pool.query(
    `
    SELECT name, total_kg, dots, wilks, bodyweight_kg, sex, equipment, date, meet_name
    FROM lifts
    WHERE total_kg IS NOT NULL
      AND ($1::text IS NULL OR sex = $1)
      AND ($2::text IS NULL OR equipment = $2)
      AND ($3::text IS NULL OR event = $3)
      AND ($4::text IS NULL OR weight_class_kg = $4)
    ORDER BY
      CASE $5::text
        WHEN 'DOTS' THEN dots
        WHEN 'WILKS' THEN wilks
        ELSE total_kg
      END DESC NULLS LAST
    LIMIT $6
    `,
    [
      sex ?? null,
      equipment ? toDbEnum(equipment) : null,
      event ?? null,
      weightClassKg ?? null,
      scoreBy ?? "DOTS",
      Math.min(limit ?? 100, 100),
    ],
  );

  return rows.map((row) => ({
    name: row.name,
    total: parseFloat(row.total_kg),
    dots: row.dots != null ? parseFloat(row.dots) : null,
    wilks: row.wilks != null ? parseFloat(row.wilks) : null,
    bodyweightKg: row.bodyweight_kg != null ? parseFloat(row.bodyweight_kg) : null,
    sex: row.sex,
    equipment: row.equipment ? toGraphQLEnum(row.equipment) : null,
    date: row.date ? new Date(row.date).toISOString().split("T")[0] : null,
    meetName: row.meet_name,
  })) as LeaderboardEntry[];
};
