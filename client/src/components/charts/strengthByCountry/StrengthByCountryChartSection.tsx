import { useState } from "react";
import {
  useStrengthByCountryStrongQuery,
  useStrengthByCountryWeakQuery,
} from "../../../__generated__/graphql";
import type { Equipment, Sex, Event } from "../../../__generated__/graphql";
import { ChartSection } from "../../ChartSection";
import { ChartFilters } from "../../ChartFilters";
import { StrengthByCountryChart } from "./StrengthByCountryChart";
import { StrengthByRegionChartSection } from "../strengthByRegion/StrengthByRegionChartSection";
import Stack from "@mui/material/Stack";

export const StrengthByCountryChartSection = () => {
  const [equipment, setEquipment] = useState<string | null>("Raw");
  const [sex, setSex] = useState<string | null>("M");
  const [event, setEvent] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null);

  const {
    data: strongData,
    loading: strongLoading,
    error: strongError,
  } = useStrengthByCountryStrongQuery({
    variables: {
      equipment: equipment as Equipment | null,
      sex: sex as Sex | null,
      event: event as Event | null,
    },
  });

  const {
    data: weakData,
    loading: weakLoading,
    error: weakError,
  } = useStrengthByCountryWeakQuery({
    variables: {
      equipment: equipment as Equipment | null,
      sex: sex as Sex | null,
      event: event as Event | null,
    },
  });

  const strongCountries = strongData?.strengthByCountry ?? [];
  const weakCountries = weakData?.strengthByCountry ?? [];

  return (
    <Stack gap={6} width="100%">
      <ChartSection
        title="Strongest Countries"
        subtitle="Top 15 countries by average Dots score"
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
        loading={strongLoading}
        error={strongError}
        empty={strongCountries.length === 0}
      >
        <StrengthByCountryChart
          data={strongCountries}
          onSelectCountry={setSelectedCountry}
        />
      </ChartSection>

      <ChartSection
        title="Weakest Countries"
        subtitle="Bottom 15 countries by average Dots score"
        loading={weakLoading}
        error={weakError}
        empty={weakCountries.length === 0}
      >
        <StrengthByCountryChart
          data={weakCountries}
          onSelectCountry={setSelectedCountry}
        />
      </ChartSection>

      {selectedCountry && (
        <StrengthByRegionChartSection country={selectedCountry} />
      )}
    </Stack>
  );
};
