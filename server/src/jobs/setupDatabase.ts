import { pool } from "../db";

async function setupDatabase() {
  console.log("Setting up database...");

  try {
    // Create the lifts table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS lifts (
        id SERIAL PRIMARY KEY,
        source_hash VARCHAR(64) UNIQUE NOT NULL,
        
        -- Lifter information
        name VARCHAR(255) NOT NULL,
        sex VARCHAR(10),
        age NUMERIC(5,2),
        age_class VARCHAR(50),
        birth_year_class VARCHAR(50),
        bodyweight_kg NUMERIC(6,2),
        weight_class_kg VARCHAR(50),
        
        -- Competition information
        event VARCHAR(10),
        equipment VARCHAR(50),
        division VARCHAR(100),
        federation VARCHAR(100),
        parent_federation VARCHAR(100),
        tested VARCHAR(10),
        
        -- Squat attempts
        squat1_kg NUMERIC(6,2),
        squat2_kg NUMERIC(6,2),
        squat3_kg NUMERIC(6,2),
        squat4_kg NUMERIC(6,2),
        best3_squat_kg NUMERIC(6,2),
        
        -- Bench press attempts
        bench1_kg NUMERIC(6,2),
        bench2_kg NUMERIC(6,2),
        bench3_kg NUMERIC(6,2),
        bench4_kg NUMERIC(6,2),
        best3_bench_kg NUMERIC(6,2),
        
        -- Deadlift attempts
        deadlift1_kg NUMERIC(6,2),
        deadlift2_kg NUMERIC(6,2),
        deadlift3_kg NUMERIC(6,2),
        deadlift4_kg NUMERIC(6,2),
        best3_deadlift_kg NUMERIC(6,2),
        
        -- Results
        total_kg NUMERIC(7,2),
        place VARCHAR(20),
        
        -- Scoring systems
        dots NUMERIC(7,4),
        wilks NUMERIC(7,4),
        glossbrenner NUMERIC(7,4),
        goodlift NUMERIC(7,4),
        
        -- Meet information
        date DATE,
        meet_name VARCHAR(255),
        meet_town VARCHAR(255),
        meet_state VARCHAR(100),
        meet_country VARCHAR(100),
        country VARCHAR(100),
        state VARCHAR(100),
        sanctioned VARCHAR(10),
        
        -- Metadata
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
      )
    `);

    console.log("✓ Created lifts table");

    // Create indexes
    const indexes = [
      "CREATE INDEX IF NOT EXISTS idx_lifts_name ON lifts(name)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_sex ON lifts(sex)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_equipment ON lifts(equipment)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_weight_class ON lifts(weight_class_kg)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_event ON lifts(event)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_federation ON lifts(federation)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_date ON lifts(date)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_dots ON lifts(dots DESC)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_wilks ON lifts(wilks DESC)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_total ON lifts(total_kg DESC)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_meet_name_date ON lifts(meet_name, date)",
      "CREATE INDEX IF NOT EXISTS idx_lifts_leaderboard ON lifts(sex, equipment, weight_class_kg, event) WHERE total_kg IS NOT NULL",
    ];

    for (const indexQuery of indexes) {
      await pool.query(indexQuery);
    }

    console.log("✓ Created indexes");

    // Create materialized views for chart queries
    await pool.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS mv_total_by_bodyweight AS
      SELECT
        sex,
        equipment,
        event,
        ROUND(bodyweight_kg / 2.5) * 2.5 AS bodyweight_bucket,
        AVG(total_kg) AS avg_total,
        PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY total_kg) AS median_total,
        COUNT(*) AS count
      FROM lifts
      WHERE total_kg IS NOT NULL
        AND bodyweight_kg IS NOT NULL
        AND sex IS NOT NULL
        AND equipment IS NOT NULL
        AND event IS NOT NULL
      GROUP BY sex, equipment, event, ROUND(bodyweight_kg / 2.5) * 2.5
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS mv_total_by_bodyweight_unique
      ON mv_total_by_bodyweight (sex, equipment, event, bodyweight_bucket)
    `);

    await pool.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS mv_yearly_totals AS
      SELECT
        EXTRACT(YEAR FROM date)::INT AS year,
        sex,
        equipment,
        event,
        federation,
        AVG(total_kg) AS avg_total,
        MAX(total_kg) AS max_total,
        COUNT(*) AS count
      FROM lifts
      WHERE total_kg IS NOT NULL
        AND date IS NOT NULL
        AND sex IS NOT NULL
        AND equipment IS NOT NULL
        AND event IS NOT NULL
        AND federation IS NOT NULL
      GROUP BY EXTRACT(YEAR FROM date)::INT, sex, equipment, event, federation
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS mv_yearly_totals_unique
      ON mv_yearly_totals (year, sex, equipment, event, federation)
    `);

    await pool.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS mv_federation_counts AS
      SELECT
        federation,
        sex,
        equipment,
        COUNT(*) AS count
      FROM lifts
      WHERE federation IS NOT NULL
        AND sex IS NOT NULL
        AND equipment IS NOT NULL
      GROUP BY federation, sex, equipment
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS mv_federation_counts_unique
      ON mv_federation_counts (federation, sex, equipment)
    `);

    await pool.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS mv_strength_by_country AS
      SELECT
        country,
        sex,
        equipment,
        event,
        AVG(dots) AS avg_dots,
        PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY dots) AS median_dots,
        AVG(total_kg) AS avg_total,
        COUNT(*) AS count
      FROM lifts
      WHERE dots IS NOT NULL
        AND dots >= 20
        AND country IS NOT NULL
        AND sex IS NOT NULL
        AND equipment IS NOT NULL
        AND event IS NOT NULL
      GROUP BY country, sex, equipment, event
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS mv_strength_by_country_unique
      ON mv_strength_by_country (country, sex, equipment, event)
    `);

    await pool.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS mv_strength_by_region AS
      SELECT
        country,
        state,
        sex,
        equipment,
        event,
        AVG(dots) AS avg_dots,
        PERCENTILE_CONT(0.5) WITHIN GROUP (ORDER BY dots) AS median_dots,
        AVG(total_kg) AS avg_total,
        COUNT(*) AS count
      FROM lifts
      WHERE dots IS NOT NULL
        AND dots >= 20
        AND country IS NOT NULL
        AND state IS NOT NULL
        AND sex IS NOT NULL
        AND equipment IS NOT NULL
        AND event IS NOT NULL
      GROUP BY country, state, sex, equipment, event
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS mv_strength_by_region_unique
      ON mv_strength_by_region (country, state, sex, equipment, event)
    `);

    await pool.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS mv_strength_by_age AS
      SELECT
        FLOOR(age)::INT AS age_bucket,
        sex, equipment, event,
        AVG(dots) AS avg_dots,
        COUNT(*) AS count
      FROM lifts
      WHERE age IS NOT NULL AND age BETWEEN 13 AND 80
        AND dots IS NOT NULL AND dots >= 20 AND total_kg IS NOT NULL
      GROUP BY age_bucket, sex, equipment, event
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS mv_strength_by_age_unique
      ON mv_strength_by_age (sex, equipment, event, age_bucket)
    `);

    console.log('Created mv_strength_by_age');

    await pool.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS mv_strength_by_equipment AS
      SELECT
        equipment, weight_class_kg, sex, event,
        AVG(dots) AS avg_dots,
        COUNT(*) AS count
      FROM lifts
      WHERE equipment IS NOT NULL AND dots IS NOT NULL AND dots >= 20
        AND weight_class_kg IS NOT NULL AND total_kg IS NOT NULL
      GROUP BY equipment, weight_class_kg, sex, event
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS mv_strength_by_equipment_unique
      ON mv_strength_by_equipment (sex, event, equipment, weight_class_kg)
    `);

    console.log('Created mv_strength_by_equipment');

    await pool.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS mv_strength_by_tested AS
      SELECT
        EXTRACT(YEAR FROM date)::INT AS year,
        tested, sex, equipment, event,
        AVG(dots) AS avg_dots,
        COUNT(*) AS count
      FROM lifts
      WHERE dots IS NOT NULL AND dots >= 20 AND total_kg IS NOT NULL AND date IS NOT NULL
      GROUP BY year, tested, sex, equipment, event
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS mv_strength_by_tested_unique
      ON mv_strength_by_tested (sex, equipment, event, tested, year)
    `);

    console.log('Created mv_strength_by_tested');

    await pool.query(`
      CREATE MATERIALIZED VIEW IF NOT EXISTS mv_competitor_growth AS
      SELECT
        EXTRACT(YEAR FROM date)::INT AS year,
        COUNT(*) AS total_entries,
        COUNT(DISTINCT name) AS unique_lifters
      FROM lifts
      WHERE date IS NOT NULL
      GROUP BY year
    `);

    await pool.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS mv_competitor_growth_unique
      ON mv_competitor_growth (year)
    `);

    console.log('Created mv_competitor_growth');

    console.log("✓ Created materialized views");
    console.log("✅ Database setup complete!");
  } catch (error) {
    console.error("Error setting up database:", error);
    throw error;
  } finally {
    await pool.end();
  }
}

setupDatabase().catch(console.error);
