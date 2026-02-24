import { YearlyAggregate } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum, toGraphQLEnum } from "../transformers/enumConverters";

interface TotalProgressionByYearArgs {
  sex?: string | null;
  equipment?: string | null;
  event?: string | null;
  federation?: string | null;
}

export const totalProgressionByYear = async (
  _: unknown,
  args: TotalProgressionByYearArgs,
  { pool }: Context,
) => {
  const { sex, equipment, event, federation } = args;

  const { rows } = await pool.query(
    `
    SELECT year, avg_total, max_total, count, federation, equipment, sex
    FROM mv_yearly_totals
    WHERE ($1::text IS NULL OR sex = $1)
      AND ($2::text IS NULL OR equipment = $2)
      AND ($3::text IS NULL OR event = $3)
      AND ($4::text IS NULL OR federation = $4)
    ORDER BY year
    `,
    [
      sex ?? null,
      equipment ? toDbEnum(equipment) : null,
      event ?? null,
      federation ?? null,
    ],
  );

  return rows.map((row) => ({
    year: parseInt(row.year, 10),
    avgTotal: row.avg_total != null ? parseFloat(row.avg_total) : null,
    maxTotal: row.max_total != null ? parseFloat(row.max_total) : null,
    count: parseInt(row.count, 10),
    federation: row.federation,
    equipment: row.equipment ? toGraphQLEnum(row.equipment) : null,
    sex: row.sex,
  })) as YearlyAggregate[];
};
