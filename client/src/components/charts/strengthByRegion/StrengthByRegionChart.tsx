import { useMemo } from "react";
import { useColorScheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { useChart } from "../../../hooks/useChart";
import type { RegionStrength } from "../../../__generated__/graphql";

const BAR_COLOR = "#e0a85c";

export const StrengthByRegionChart = ({
  data,
}: {
  data: RegionStrength[];
}) => {
  const { mode } = useColorScheme();
  const dark = mode === "dark";

  const sorted = useMemo(
    () => [...data].sort((a, b) => (b.avgDots ?? 0) - (a.avgDots ?? 0)),
    [data]
  );

  const series = useMemo(
    () => [
      {
        label: "Avg Dots",
        color: BAR_COLOR,
        x: sorted.map((_, i) => i),
        y: sorted.map((d) => d.avgDots ?? 0),
        labels: sorted.map((d) => d.region),
      },
    ],
    [sorted]
  );

  const containerRef = useChart({
    type: "bar",
    series,
    dark,
    showTooltip: true,
    formatX: (v) => sorted[Math.round(v)]?.region ?? String(Math.round(v)),
    formatY: (v) => v.toFixed(1),
    defaultBounds: { minY: 0 },
  });

  return (
    <Box
      ref={containerRef}
      sx={{ width: "100%", height: 400, borderRadius: 1, overflow: "hidden" }}
    />
  );
};
