import { useMemo } from "react";
import { useColorScheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { useChart } from "../../../hooks/useChart";
import { valueExists } from "../../../utils/valueExists";
import type { SbdDataPoint } from "../../../__generated__/graphql";

const SQUAT_COLOR = "#e05c5c";
const BENCH_COLOR = "#5c9de0";
const DEADLIFT_COLOR = "#5ccc7a";

export const SBDByBodyweightChart = ({ lifts }: { lifts: SbdDataPoint[] }) => {
  const { mode } = useColorScheme();
  const dark = mode === "dark";

  const series = useMemo(
    () => [
      {
        label: "Squat",
        color: SQUAT_COLOR,
        x: lifts
          .filter((l) => valueExists(l.best3SquatKg) && valueExists(l.bodyweightKg))
          .map((l) => l.bodyweightKg as number),
        y: lifts
          .filter((l) => valueExists(l.best3SquatKg) && valueExists(l.bodyweightKg))
          .map((l) => l.best3SquatKg as number),
      },
      {
        label: "Bench",
        color: BENCH_COLOR,
        x: lifts
          .filter((l) => valueExists(l.best3BenchKg) && valueExists(l.bodyweightKg))
          .map((l) => l.bodyweightKg as number),
        y: lifts
          .filter((l) => valueExists(l.best3BenchKg) && valueExists(l.bodyweightKg))
          .map((l) => l.best3BenchKg as number),
      },
      {
        label: "Deadlift",
        color: DEADLIFT_COLOR,
        x: lifts
          .filter((l) => valueExists(l.best3DeadliftKg) && valueExists(l.bodyweightKg))
          .map((l) => l.bodyweightKg as number),
        y: lifts
          .filter((l) => valueExists(l.best3DeadliftKg) && valueExists(l.bodyweightKg))
          .map((l) => l.best3DeadliftKg as number),
      },
    ],
    [lifts]
  );

  const containerRef = useChart({
    type: "scatter",
    series,
    dark,
    showTooltip: true,
    defaultBounds: { minX: 20, minY: 0 },
  });

  return (
    <Box
      ref={containerRef}
      sx={{ width: "100%", height: 400, borderRadius: 1, overflow: "hidden" }}
    />
  );
};
