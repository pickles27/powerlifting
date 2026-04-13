import { useState } from "react";
import { useLiftCountByFederationQuery } from "../../../__generated__/graphql";
import type { Equipment, Sex } from "../../../__generated__/graphql";
import { ChartSection } from "../../ChartSection";
import { ChartFilters } from "../../ChartFilters";
import { FederationSizesChart } from "./FederationSizesChart";

export const FederationSizesChartSection = () => {
  const [equipment, setEquipment] = useState<string | null>(null);
  const [sex, setSex] = useState<string | null>(null);

  const { data, loading, error } = useLiftCountByFederationQuery({
    variables: {
      equipment: equipment as Equipment | null,
      sex: sex as Sex | null,
      limit: 20,
    },
  });

  const federations = data?.liftCountByFederation ?? [];

  return (
    <ChartSection
      title="Biggest Federations"
      subtitle="Number of competition entries per federation (top 20)"
      filters={
        <ChartFilters
          filters={[
            {
              type: "sex",
              value: sex,
              onChange: setSex,
            },
            {
              type: "equipment",
              value: equipment,
              onChange: setEquipment,
            },
          ]}
        />
      }
      loading={loading}
      error={error}
      empty={federations.length === 0}
    >
      <FederationSizesChart data={federations} />
    </ChartSection>
  );
};
