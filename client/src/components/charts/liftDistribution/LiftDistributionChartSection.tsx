import { useState } from "react";
import { useTotalByBodyweightQuery } from "../../../__generated__/graphql";
import type { Equipment, Sex, Event } from "../../../__generated__/graphql";
import { ChartSection } from "../../ChartSection";
import { ChartFilters } from "../../ChartFilters";
import { LiftDistributionChart } from "./LiftDistributionChart";

export const LiftDistributionChartSection = () => {
  const [equipment, setEquipment] = useState<string | null>("Raw");
  const [sex, setSex] = useState<string | null>("M");
  const [event, setEvent] = useState<string | null>(null);

  const { data, loading, error } = useTotalByBodyweightQuery({
    variables: {
      equipment: equipment as Equipment | null,
      sex: sex as Sex | null,
      event: event as Event | null,
    },
  });

  const points = data?.totalByBodyweight ?? [];

  return (
    <ChartSection
      title="Lift Distribution by Bodyweight"
      subtitle="Average and median totals across bodyweight buckets"
      filters={
        <ChartFilters
          filters={[
            {
              type: "equipment",
              value: equipment,
              onChange: setEquipment,
            },
            {
              type: "sex",
              value: sex,
              onChange: setSex,
            },
            {
              type: "event",
              value: event,
              onChange: setEvent,
            },
          ]}
        />
      }
      loading={loading}
      error={error}
      empty={points.length === 0}
    >
      <LiftDistributionChart data={points} />
    </ChartSection>
  );
};
