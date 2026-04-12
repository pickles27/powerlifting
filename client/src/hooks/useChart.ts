import { useEffect, useRef } from "react";
import type { ChartSeries } from "chartai";
import { ChartManager } from "chartai";
import { ScatterChart } from "chartai/charts/scatter";
import { LineChart } from "chartai/charts/line";
import { BarChart } from "chartai/charts/bar";
import { AreaChart } from "chartai/charts/area";
import { labelsPlugin } from "chartai/plugins/labels";
import { tooltipPlugin } from "../plugins/tooltipPlugin";

// MUI default backgrounds as 0-1 RGB for WebGPU
const DARK_BG: [number, number, number] = [0.071, 0.071, 0.071]; // #121212
const LIGHT_BG: [number, number, number] = [1, 1, 1];

interface UseChartOptions {
  type: "scatter" | "line" | "bar" | "area";
  series: ChartSeries[];
  dark: boolean;
  showTooltip?: boolean;
  showAxisLabels?: boolean;
  formatX?: (v: number) => string;
  formatY?: (v: number) => string;
  defaultBounds?: { minX?: number; maxX?: number; minY?: number; maxY?: number };
}

export function useChart({
  type,
  series,
  dark,
  showTooltip = false,
  showAxisLabels = true,
  formatX,
  formatY,
  defaultBounds,
}: UseChartOptions) {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<ReturnType<typeof ChartManager.create> | null>(null);
  // Always holds the latest series so recreations pick up current data
  const seriesRef = useRef(series);
  seriesRef.current = series;

  // Recreate the chart when dark changes — bgColor is baked into the GPU clear
  // color at creation time and can't be patched via configure() after the fact
  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    let cancelled = false;

    chartRef.current?.destroy();
    chartRef.current = null;

    ChartManager.use(ScatterChart);
    ChartManager.use(LineChart);
    ChartManager.use(BarChart);
    ChartManager.use(AreaChart);
    ChartManager.use(labelsPlugin);
    ChartManager.use(tooltipPlugin);

    ChartManager.setTheme(dark);

    ChartManager.init().then(() => {
      if (cancelled || !container) return;
      chartRef.current = ChartManager.create({
        type,
        container,
        series: seriesRef.current,
        bgColor: dark ? DARK_BG : LIGHT_BG,
        defaultBounds,
        showTooltip,
        gridColor: "transparent",
        labelSize: showAxisLabels ? undefined : 0,
        formatX,
        formatY,
      } as any);
    });

    return () => {
      cancelled = true;
      chartRef.current?.destroy();
      chartRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dark]);

  // Update data without recreating
  useEffect(() => {
    chartRef.current?.setData(series);
  }, [series]);

  return containerRef;
}
