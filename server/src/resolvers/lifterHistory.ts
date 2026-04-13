import { Lift } from "../__generated__/resolvers-types";
import { Context } from "../context";
import { toGraphQLEnum } from "../transformers/enumConverters";

interface LifterHistoryArgs {
  name: string;
}

export const lifterHistory = async (
  _: unknown,
  args: LifterHistoryArgs,
  { pool }: Context,
) => {
  const { name } = args;

  const { rows } = await pool.query(
    `
    SELECT *
    FROM lifts
    WHERE name = $1
    ORDER BY date DESC
    `,
    [name],
  );

  return rows.map((row) => ({
    id: row.id,
    name: row.name,
    sex: row.sex,
    event: row.event,
    equipment: row.equipment ? toGraphQLEnum(row.equipment) : row.equipment,
    age: row.age != null ? parseFloat(row.age) : null,
    ageClass: row.age_class ?? null,
    birthYearClass: row.birth_year_class ?? null,
    division: row.division ?? null,
    bodyweightKg: row.bodyweight_kg != null ? parseFloat(row.bodyweight_kg) : null,
    weightClassKg: row.weight_class_kg ?? null,
    squat1Kg: row.squat1_kg != null ? parseFloat(row.squat1_kg) : null,
    squat2Kg: row.squat2_kg != null ? parseFloat(row.squat2_kg) : null,
    squat3Kg: row.squat3_kg != null ? parseFloat(row.squat3_kg) : null,
    squat4Kg: row.squat4_kg != null ? parseFloat(row.squat4_kg) : null,
    best3SquatKg: row.best3_squat_kg != null ? parseFloat(row.best3_squat_kg) : null,
    bench1Kg: row.bench1_kg != null ? parseFloat(row.bench1_kg) : null,
    bench2Kg: row.bench2_kg != null ? parseFloat(row.bench2_kg) : null,
    bench3Kg: row.bench3_kg != null ? parseFloat(row.bench3_kg) : null,
    bench4Kg: row.bench4_kg != null ? parseFloat(row.bench4_kg) : null,
    best3BenchKg: row.best3_bench_kg != null ? parseFloat(row.best3_bench_kg) : null,
    deadlift1Kg: row.deadlift1_kg != null ? parseFloat(row.deadlift1_kg) : null,
    deadlift2Kg: row.deadlift2_kg != null ? parseFloat(row.deadlift2_kg) : null,
    deadlift3Kg: row.deadlift3_kg != null ? parseFloat(row.deadlift3_kg) : null,
    deadlift4Kg: row.deadlift4_kg != null ? parseFloat(row.deadlift4_kg) : null,
    best3DeadliftKg: row.best3_deadlift_kg != null ? parseFloat(row.best3_deadlift_kg) : null,
    totalKg: row.total_kg != null ? parseFloat(row.total_kg) : null,
    place: row.place,
    dots: row.dots != null ? parseFloat(row.dots) : null,
    wilks: row.wilks != null ? parseFloat(row.wilks) : null,
    glossbrenner: row.glossbrenner != null ? parseFloat(row.glossbrenner) : null,
    goodlift: row.goodlift != null ? parseFloat(row.goodlift) : null,
    tested: row.tested ?? null,
    country: row.country ?? null,
    state: row.state ?? null,
    federation: row.federation,
    parentFederation: row.parent_federation ?? null,
    date: row.date ? row.date.toISOString().slice(0, 10) : row.date,
    meetCountry: row.meet_country,
    meetState: row.meet_state ?? null,
    meetTown: row.meet_town ?? null,
    meetName: row.meet_name,
    sanctioned: row.sanctioned ?? null,
  })) as Lift[];
};
