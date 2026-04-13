import { useState } from "react";
import { useTopLiftersQuery } from "../../../__generated__/graphql";
import type {
  Equipment,
  Sex,
  Event,
  ScoreMetric,
} from "../../../__generated__/graphql";
import { ChartSection } from "../../ChartSection";
import { ChartFilters } from "../../ChartFilters";
import { TopLiftersTable } from "./TopLiftersTable";
import Stack from "@mui/material/Stack";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import FormControl from "@mui/material/FormControl";
import InputLabel from "@mui/material/InputLabel";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";

const WEIGHT_CLASSES = [
  "52",
  "56",
  "60",
  "67.5",
  "75",
  "82.5",
  "90",
  "100",
  "110",
  "125",
  "140",
  "140+",
];

export const TopLiftersChartSection = () => {
  const [equipment, setEquipment] = useState<string | null>("Raw");
  const [sex, setSex] = useState<string | null>(null);
  const [event, setEvent] = useState<string | null>(null);
  const [weightClass, setWeightClass] = useState<string | null>(null);
  const [scoreBy, setScoreBy] = useState<ScoreMetric>("DOTS");

  const { data, loading, error } = useTopLiftersQuery({
    variables: {
      equipment: equipment as Equipment | null,
      sex: sex as Sex | null,
      event: event as Event | null,
      weightClassKg: weightClass,
      scoreBy,
      limit: 25,
    },
  });

  const lifters = data?.topLifters ?? [];

  return (
    <ChartSection
      title="Top Lifters Leaderboard"
      subtitle="Top performers ranked by selected scoring metric"
      filters={
        <Stack gap={1}>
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
              {
                type: "weightClass",
                value: weightClass,
                onChange: setWeightClass,
                options: WEIGHT_CLASSES,
              },
            ]}
          />
          <ToggleButtonGroup
            value={scoreBy}
            exclusive
            size="small"
            onChange={(_e, newValue) => {
              if (newValue) setScoreBy(newValue as ScoreMetric);
            }}
            aria-label="Score by"
          >
            <ToggleButton value="DOTS">Dots</ToggleButton>
            <ToggleButton value="WILKS">Wilks</ToggleButton>
            <ToggleButton value="TOTAL">Total</ToggleButton>
          </ToggleButtonGroup>
        </Stack>
      }
      loading={loading}
      error={error}
      empty={lifters.length === 0}
    >
      <TopLiftersTable data={lifters} />
    </ChartSection>
  );
};
