import { useMemo } from "react";
import { useColorScheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { useChart } from "../../../hooks/useChart";
import type { BodyweightAggregate } from "../../../__generated__/graphql";

const AVG_COLOR = "#5c9de0";
const MEDIAN_COLOR = "#e05c5c";

export const LiftDistributionChart = ({
  data,
}: {
  data: BodyweightAggregate[];
}) => {
  const { mode } = useColorScheme();
  const dark = mode === "dark";

  const sorted = useMemo(
    () => [...data].sort((a, b) => a.bodyweightBucket - b.bodyweightBucket),
    [data]
  );

  const series = useMemo(
    () => [
      {
        label: "Average Total",
        color: AVG_COLOR,
        x: sorted
          .filter((d) => d.avgTotal != null)
          .map((d) => d.bodyweightBucket),
        y: sorted
          .filter((d) => d.avgTotal != null)
          .map((d) => d.avgTotal as number),
      },
      {
        label: "Median Total",
        color: MEDIAN_COLOR,
        x: sorted
          .filter((d) => d.medianTotal != null)
          .map((d) => d.bodyweightBucket),
        y: sorted
          .filter((d) => d.medianTotal != null)
          .map((d) => d.medianTotal as number),
      },
    ],
    [sorted]
  );

  const containerRef = useChart({
    type: "area",
    series,
    dark,
    showTooltip: true,
    formatX: (v) => `${v}kg`,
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
