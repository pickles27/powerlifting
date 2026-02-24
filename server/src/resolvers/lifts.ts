import {
  Lift,
  QueryLiftsArgs,
  ResolverFn,
} from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toDbEnum, toGraphQLEnum } from "../transformers/enumConverters";
import { valueExists } from "../utils/valueExists";

export const lifts: ResolverFn<Lift[], {}, Context, QueryLiftsArgs> = async (
  _parent,
  args,
  context,
  _info
) => {
  const { pool } = context;
  const {
    bodyweightMin,
    bodyweightMax,
    dateMin,
    dateMax,
    sex,
    event,
    equipment,
    ageMin,
    ageMax,
    ageClass,
    limit = 500,
    offset = 0,
  } = args;

  const cappedLimit = Math.min(limit ?? 500, 500);

  const where: string[] = [];
  const values: any[] = [];
  let idx = 1;

  if (valueExists(bodyweightMin)) {
    where.push(`bodyweight_kg >= $${idx++}`);
    values.push(bodyweightMin);
  }
  if (valueExists(bodyweightMax)) {
    where.push(`bodyweight_kg <= $${idx++}`);
    values.push(bodyweightMax);
  }
  if (dateMin) {
    where.push(`date >= $${idx++}`);
    values.push(dateMin);
  }
  if (dateMax) {
    where.push(`date <= $${idx++}`);
    values.push(dateMax);
  }
  if (sex) {
    where.push(`sex = $${idx++}`);
    values.push(sex);
  }
  if (event) {
    where.push(`event = $${idx++}`);
    values.push(event);
  }
  if (equipment) {
    where.push(`equipment = $${idx++}`);
    values.push(toDbEnum(equipment));
  }
  if (valueExists(ageMin)) {
    where.push(`age >= $${idx++}`);
    values.push(ageMin);
  }
  if (valueExists(ageMax)) {
    where.push(`age <= $${idx++}`);
    values.push(ageMax);
  }
  if (ageClass) {
    where.push(`age_class = $${idx++}`);
    values.push(ageClass);
  }

  const whereClause = where.length > 0 ? `WHERE ${where.join(" AND ")}` : "";

  const query = `
    SELECT *
    FROM lifts
    ${whereClause}
    ORDER BY date DESC
    LIMIT $${idx++}
    OFFSET $${idx}
  `;
  values.push(cappedLimit, offset);

  const { rows } = await pool.query(query, values);

  return rows.map((row) => ({
    ...row,
    equipment: row.equipment ? toGraphQLEnum(row.equipment) : row.equipment,
  })) as Lift[];
};
