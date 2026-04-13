import { useState } from "react";
import { useStrengthByRegionQuery } from "../../../__generated__/graphql";
import type { Equipment, Sex, Event } from "../../../__generated__/graphql";
import { ChartSection } from "../../ChartSection";
import { ChartFilters } from "../../ChartFilters";
import { StrengthByRegionChart } from "./StrengthByRegionChart";

interface StrengthByRegionChartSectionProps {
  country: string;
}

export const StrengthByRegionChartSection = ({
  country,
}: StrengthByRegionChartSectionProps) => {
  const [equipment, setEquipment] = useState<string | null>(null);
  const [sex, setSex] = useState<string | null>(null);
  const [event, setEvent] = useState<string | null>(null);

  const { data, loading, error } = useStrengthByRegionQuery({
    variables: {
      country,
      equipment: equipment as Equipment | null,
      sex: sex as Sex | null,
      event: event as Event | null,
      minCount: 5,
    },
  });

  const regions = data?.strengthByRegion ?? [];

  return (
    <ChartSection
      title={`Strength by Region — ${country}`}
      subtitle="Average Dots score per state/province"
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
      empty={regions.length === 0}
    >
      <StrengthByRegionChart data={regions} />
    </ChartSection>
  );
};
