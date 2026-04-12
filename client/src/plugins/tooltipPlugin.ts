/**
 * Custom tooltip plugin — fork of chartai's hoverPlugin with axis pills removed.
 * Shows the crosshair lines, hover dot, and tooltip box only.
 */
import type { ChartPlugin, HoverData, InternalChart } from "chartai/types";
import { ChartManager } from "chartai";

// Inlined from chartai internals
const DEFAULT_FONT = '-apple-system, BlinkMacSystemFont, "Segoe UI", system-ui, sans-serif';
const MARGIN = { left: 55, right: 10, top: 8, bottom: 45 };
const MAX_HOVER_PX = 50;

function dataToScreen(dataX: number, dataY: number, chart: InternalChart, width: number, height: number) {
  const rX = chart.bounds.maxX - chart.bounds.minX;
  const rY = chart.bounds.maxY - chart.bounds.minY;
  const vW = rX / chart.view.zoomX;
  const vH = rY / chart.view.zoomY;
  const vMinX = chart.bounds.minX + chart.view.panX * rX;
  const vMinY = chart.bounds.minY + chart.view.panY * rY;
  return {
    x: (dataX - vMinX) / vW * width,
    y: height * (1 - (dataY - vMinY) / vH),
  };
}

function screenToData(screenX: number, screenY: number, chart: InternalChart, width: number, height: number) {
  const rX = chart.bounds.maxX - chart.bounds.minX;
  const rY = chart.bounds.maxY - chart.bounds.minY;
  const vW = rX / chart.view.zoomX;
  const vH = rY / chart.view.zoomY;
  const vMinX = chart.bounds.minX + chart.view.panX * rX;
  const vMinY = chart.bounds.minY + chart.view.panY * rY;
  return {
    x: vMinX + (screenX / width) * vW,
    y: vMinY + (1 - screenY / height) * vH,
  };
}

function findNearestPoint(chart: InternalChart, screenX: number, screenY: number, width: number, height: number): HoverData | null {
  if (chart.series.length === 0) return null;
  const { x: dataX, y: dataY } = screenToData(screenX, screenY, chart, width, height);
  const rX = chart.bounds.maxX - chart.bounds.minX;
  const vW = rX / chart.view.zoomX;
  const vMinX = chart.bounds.minX + chart.view.panX * rX;
  let bsi = -1, bi = -1, bdx = Infinity, bdy = Infinity;
  for (let s = 0; s < chart.series.length; s++) {
    if ((chart.config as any)?.hiddenSeries?.has(s)) continue;
    const sr = chart.series[s];
    const n = sr.rawX.length;
    if (n === 0) continue;
    let lo = 0, hi = n - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sr.rawX[mid] < dataX) lo = mid + 1;
      else hi = mid;
    }
    let idx = lo;
    if (lo > 0 && Math.abs(sr.rawX[lo - 1] - dataX) < Math.abs(sr.rawX[lo] - dataX)) idx = lo - 1;
    const dx = Math.abs(sr.rawX[idx] - dataX);
    const dy = Math.abs(sr.rawY[idx] - dataY);
    if (dx < bdx || (dx === bdx && dy < bdy)) { bdx = dx; bdy = dy; bsi = s; bi = idx; }
  }
  if (bsi === -1) return null;
  const sr = chart.series[bsi];
  if (Math.abs((sr.rawX[bi] - vMinX) / vW * width - screenX) > MAX_HOVER_PX) return null;
  return { x: sr.rawX[bi], y: sr.rawY[bi], index: bi, screenX, screenY, seriesIndex: bsi, seriesLabel: sr.label };
}

const drawBox = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number, fill: string, stroke: string) => {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 1.5;
  ctx.stroke();
};

interface TooltipState {
  hoverResult: HoverData | null;
  abort: AbortController;
}

const states = new WeakMap<InternalChart, TooltipState>();

export const tooltipPlugin: ChartPlugin = {
  name: "tooltip",

  install(chart, el) {
    const ac = new AbortController();
    const s: TooltipState = { hoverResult: null, abort: ac };
    states.set(chart, s);

    const update = (res: HoverData | null) => {
      if (chart.config.onHover) (chart.config as any).onHover(res);
      if (!(chart.config as any).showTooltip) return;
      s.hoverResult = res;
      ChartManager.drawChart(chart);
    };

    const handleHover = (clientX: number, clientY: number) => {
      if (chart.dragging) return;
      const r = el.getBoundingClientRect();
      update(findNearestPoint(chart, clientX - r.left, clientY - r.top, r.width, r.height));
    };

    el.addEventListener("mousemove", (e) => handleHover(e.clientX, e.clientY), { signal: ac.signal });
    el.addEventListener("touchmove", (e) => {
      if (e.touches.length === 1) handleHover(e.touches[0].clientX, e.touches[0].clientY);
    }, { signal: ac.signal, passive: true });
    ["mouseleave", "pointerdown", "touchend", "touchcancel"].forEach((ev) =>
      el.addEventListener(ev, () => update(null), { signal: ac.signal })
    );
  },

  afterDraw(ctx, chart) {
    const s = states.get(chart);
    if (!s?.hoverResult || !(chart.config as any).showTooltip) return;

    const { hoverResult: hvr } = s;
    const w = chart.width;
    const h = chart.height;
    const margin = MARGIN;
    const dark = ChartManager.isDark;
    const { formatX = String, formatY = String, fontFamily = DEFAULT_FONT } = chart.config as any;

    const { x: px, y: py } = dataToScreen(hvr.x, hvr.y, chart, w, h);
    const mainSeries = chart.series[hvr.seriesIndex] || chart.series[0];
    const rgb = `${Math.round(mainSeries.color.r * 255)},${Math.round(mainSeries.color.g * 255)},${Math.round(mainSeries.color.b * 255)}`;
    const col = `rgb(${rgb})`;

    // Crosshair lines
    ctx.save();
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = `rgba(${rgb},0.4)`;
    ctx.stroke(new Path2D(`M${px} 0V${h - margin.bottom}M${margin.left} ${py}H${w}`));
    ctx.restore();

    // Hover dot
    ctx.beginPath();
    ctx.arc(px, py, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    ctx.strokeStyle = dark ? "rgba(0,0,0,0.6)" : "rgba(255,255,255,0.9)";
    ctx.stroke();

    // Collect series data for tooltip
    const seriesData = chart.series.map((ser, si) => {
      if ((chart.config as any)?.hiddenSeries?.has(si)) return null;
      let l = 0, r = ser.rawX.length - 1;
      while (l <= r) {
        const m = (l + r) >> 1;
        if (Math.abs(ser.rawX[m] - hvr.x) < 0.0001)
          return {
            label: ser.label,
            val: formatY(ser.rawY[m]),
            rawVal: ser.rawY[m],
            col: `rgb(${Math.round(ser.color.r * 255)},${Math.round(ser.color.g * 255)},${Math.round(ser.color.b * 255)})`,
          };
        ser.rawX[m] < hvr.x ? l = m + 1 : r = m - 1;
      }
      return null;
    }).filter((x): x is NonNullable<typeof x> => x !== null);

    seriesData.sort((a, b) => Math.abs(b.rawVal) - Math.abs(a.rawVal));
    const displayData = seriesData.slice(0, 5);
    const remainingCount = seriesData.length - displayData.length;

    // Tooltip box
    ctx.font = `600 10px ${fontFamily}`;
    const boxW = Math.max(...displayData.map((d) => ctx.measureText(d.label + d.val).width)) + 40;
    const boxH = 30 + displayData.length * 18 + (remainingCount > 0 ? 18 : 0);
    let bx = hvr.screenX + 14, by = hvr.screenY - boxH - 6;
    if (bx + boxW > w) bx = hvr.screenX - boxW - 14;
    by = Math.max(4, Math.min(h - boxH - 4, hvr.screenY - boxH - 6));

    drawBox(ctx, bx, by, boxW, boxH, 6,
      dark ? "rgba(28,28,30,0.95)" : "rgba(255,255,255,0.96)",
      "rgba(0,0,0,0.08)"
    );

    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillStyle = dark ? "#888" : "#999";
    ctx.fillText(formatX(hvr.x), bx + 10, by + 15);

    displayData.forEach((sd, i) => {
      const ty = by + 35 + i * 18;
      ctx.fillStyle = sd.col;
      ctx.beginPath();
      ctx.roundRect(bx + 10, ty - 4, 8, 8, 2);
      ctx.fill();
      ctx.fillStyle = dark ? "#eee" : "#1a1a1a";
      ctx.fillText(`${sd.label}: ${sd.val}`, bx + 24, ty);
    });

    if (remainingCount > 0) {
      const ty = by + 35 + displayData.length * 18;
      ctx.fillStyle = dark ? "#666" : "#aaa";
      ctx.fillText(`+${remainingCount} more`, bx + 10, ty);
    }
  },

  uninstall(chart) {
    const s = states.get(chart);
    s?.abort.abort();
    states.delete(chart);
  },
};
