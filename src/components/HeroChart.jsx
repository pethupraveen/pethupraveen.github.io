import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { salesTrend } from "../data/sampleData.js";

// Recharts needs literal colour values, so the site's brand/ink tokens are
// repeated here rather than referenced. Keep these in step with @theme.
const BRAND_600 = "#2158e0";
const BRAND_400 = "#6fa3fa";
const INK_100 = "#e9edf2";
const INK_500 = "#6b7789";

// Loaded lazily so the hero text paints without waiting for the chart library.
export default function HeroChart() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={salesTrend} margin={{ top: 4, right: 4, left: -22, bottom: 0 }}>
        <defs>
          <linearGradient id="homeAmazon" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={BRAND_600} stopOpacity={0.35} />
            <stop offset="100%" stopColor={BRAND_600} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="homeFlipkart" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={BRAND_400} stopOpacity={0.3} />
            <stop offset="100%" stopColor={BRAND_400} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={INK_100} vertical={false} />
        <XAxis
          dataKey="week"
          tick={{ fontSize: 11, fill: INK_500 }}
          tickLine={false}
          axisLine={{ stroke: INK_100 }}
        />
        <YAxis tick={{ fontSize: 11, fill: INK_500 }} tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{ borderRadius: 12, border: `1px solid ${INK_100}`, fontSize: 12 }}
        />
        <Area
          type="monotone"
          dataKey="Amazon"
          stroke={BRAND_600}
          strokeWidth={2}
          fill="url(#homeAmazon)"
        />
        <Area
          type="monotone"
          dataKey="Flipkart"
          stroke={BRAND_400}
          strokeWidth={2}
          fill="url(#homeFlipkart)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
