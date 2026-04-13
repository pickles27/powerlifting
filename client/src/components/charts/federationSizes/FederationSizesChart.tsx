import { useMemo } from "react";
import { useColorScheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { useChart } from "../../../hooks/useChart";
import type { FederationCount } from "../../../__generated__/graphql";

const BAR_COLOR = "#5c9de0";

export const FederationSizesChart = ({
  data,
}: {
  data: FederationCount[];
}) => {
  const { mode } = useColorScheme();
  const dark = mode === "dark";

  const sorted = useMemo(
    () => [...data].sort((a, b) => b.count - a.count),
    [data]
  );

  const series = useMemo(
    () => [
      {
        label: "Entries",
        color: BAR_COLOR,
        x: sorted.map((_, i) => i),
        y: sorted.map((d) => d.count),
        labels: sorted.map((d) => d.federation),
      },
    ],
    [sorted]
  );

  const containerRef = useChart({
    type: "bar",
    series,
    dark,
    showTooltip: true,
    formatX: (v) => sorted[Math.round(v)]?.federation ?? String(Math.round(v)),
    formatY: (v) => v.toLocaleString(),
    defaultBounds: { minY: 0 },
  });

  return (
    <Box
      ref={containerRef}
      sx={{ width: "100%", height: 400, borderRadius: 1, overflow: "hidden" }}
    />
  );
};
