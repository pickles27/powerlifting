import { useMemo } from "react";
import { useColorScheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { useChart } from "../../../hooks/useChart";
import type { YearlyAggregate } from "../../../__generated__/graphql";

const AVG_COLOR = "#5c9de0";
const MAX_COLOR = "#e05c5c";

export const StrengthProgressionChart = ({
  data,
}: {
  data: YearlyAggregate[];
}) => {
  const { mode } = useColorScheme();
  const dark = mode === "dark";

  const sorted = useMemo(
    () => [...data].sort((a, b) => a.year - b.year),
    [data]
  );

  const series = useMemo(
    () => [
      {
        label: "Avg Total",
        color: AVG_COLOR,
        x: sorted.filter((d) => d.avgTotal != null).map((d) => d.year),
        y: sorted
          .filter((d) => d.avgTotal != null)
          .map((d) => d.avgTotal as number),
      },
      {
        label: "Max Total",
        color: MAX_COLOR,
        x: sorted.filter((d) => d.maxTotal != null).map((d) => d.year),
        y: sorted
          .filter((d) => d.maxTotal != null)
          .map((d) => d.maxTotal as number),
      },
    ],
    [sorted]
  );

  const containerRef = useChart({
    type: "line",
    series,
    dark,
    showTooltip: true,
    formatX: (v) => String(Math.round(v)),
    formatY: (v) => `${v}kg`,
    defaultBounds: { minY: 0 },
  });

  return (
    <Box
      ref={containerRef}
      sx={{ width: "100%", height: 400, borderRadius: 1, overflow: "hidden" }}
    />
  );
};
