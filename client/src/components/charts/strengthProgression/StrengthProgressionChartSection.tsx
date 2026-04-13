import { useState } from "react";
import { useTotalProgressionByYearQuery } from "../../../__generated__/graphql";
import type { Equipment, Sex, Event } from "../../../__generated__/graphql";
import { ChartSection } from "../../ChartSection";
import { ChartFilters } from "../../ChartFilters";
import { StrengthProgressionChart } from "./StrengthProgressionChart";

export const StrengthProgressionChartSection = () => {
  const [equipment, setEquipment] = useState<string | null>("Raw");
  const [sex, setSex] = useState<string | null>("M");
  const [event, setEvent] = useState<string | null>(null);

  const { data, loading, error } = useTotalProgressionByYearQuery({
    variables: {
      equipment: equipment as Equipment | null,
      sex: sex as Sex | null,
      event: event as Event | null,
    },
  });

  const points = data?.totalProgressionByYear ?? [];

  return (
    <ChartSection
      title="Strength Progression Over Time"
      subtitle="Average and maximum totals by year"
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
      <StrengthProgressionChart data={points} />
    </ChartSection>
  );
};
