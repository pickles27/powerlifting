import { useColorScheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import { useChart } from "../../../hooks/useChart";
import type { CountryStrength } from "../../../__generated__/graphql";

const BAR_COLOR = "#5ccc7a";

interface StrengthByCountryChartProps {
  data: CountryStrength[];
  onSelectCountry: (country: string) => void;
}

export const StrengthByCountryChart = ({
  data,
  onSelectCountry,
}: StrengthByCountryChartProps) => {
  const { mode } = useColorScheme();
  const dark = mode === "dark";

  const series = [
    {
      label: "Avg Dots",
      color: BAR_COLOR,
      x: data.map((_, i) => i),
      y: data.map((d) => d.avgDots ?? 0),
      labels: data.map((d) => d.country),
      onClick: (index: number) => {
        const country = data[index]?.country;
        if (country) onSelectCountry(country);
      },
    },
  ];

  const containerRef = useChart({
    type: "bar",
    series,
    dark,
    showTooltip: true,
    formatX: (v) => data[Math.round(v)]?.country ?? String(Math.round(v)),
    formatY: (v) => v.toFixed(1),
    defaultBounds: { minY: 0 },
  });

  return (
    <Box
      ref={containerRef}
      sx={{ width: "100%", height: 600, borderRadius: 1, overflow: "hidden" }}
    />
  );
};
