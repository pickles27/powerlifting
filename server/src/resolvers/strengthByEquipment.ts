import { EquipmentStrength } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum, toGraphQLEnum } from "../transformers/enumConverters";

interface StrengthByEquipmentArgs {
  sex?: string | null;
  event?: string | null;
}

export const strengthByEquipment = async (
  _: unknown,
  args: StrengthByEquipmentArgs,
  { pool }: Context,
) => {
  const { sex, event } = args;

  const { rows } = await pool.query(
    `
    SELECT equipment, weight_class_kg, avg_dots, count, sex
    FROM mv_strength_by_equipment
    WHERE ($1::text IS NULL OR sex = $1)
      AND ($2::text IS NULL OR event = $2)
    ORDER BY equipment, weight_class_kg
    `,
    [
      sex ?? null,
      event ?? null,
    ],
  );

  return rows.map((row) => ({
    equipment: toGraphQLEnum(row.equipment) as EquipmentStrength["equipment"],
    weightClassKg: row.weight_class_kg,
    avgDots: row.avg_dots != null ? parseFloat(row.avg_dots) : null,
    count: parseInt(row.count, 10),
    sex: row.sex ?? null,
  })) as EquipmentStrength[];
};
