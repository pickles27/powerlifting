import { FederationCount } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum } from "../transformers/enumConverters";

interface LiftCountByFederationArgs {
  sex?: string | null;
  equipment?: string | null;
  dateMin?: string | null;
  dateMax?: string | null;
  limit?: number | null;
}

export const liftCountByFederation = async (
  _: unknown,
  args: LiftCountByFederationArgs,
  { pool }: Context,
) => {
  const { sex, equipment, limit = 30 } = args;
  // dateMin/dateMax are not applicable to the materialized view (which aggregates all-time data)

  const { rows } = await pool.query(
    `
    SELECT federation, SUM(count)::int AS count
    FROM mv_federation_counts
    WHERE ($1::text IS NULL OR sex = $1)
      AND ($2::text IS NULL OR equipment = $2)
    GROUP BY federation
    ORDER BY count DESC
    LIMIT $3
    `,
    [
      sex ?? null,
      equipment ? toDbEnum(equipment) : null,
      Math.min(limit ?? 30, 100),
    ],
  );

  return rows.map((row) => ({
    federation: row.federation,
    count: parseInt(row.count, 10),
  })) as FederationCount[];
};
