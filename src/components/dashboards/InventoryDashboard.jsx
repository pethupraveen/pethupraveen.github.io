import { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line,
  BarChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import {
  inventoryFlow,
  inventoryAgeing,
  purchaseOrders,
  reorderList,
  categories,
} from "../../data/sampleData.js";
import { Card, Stat, Pill } from "../ui.jsx";
import {
  FilterBar,
  ToggleGroup,
  TableWrap,
  ChartCard,
  chartDefaults,
  DashboardLayout,
  th,
  thNum,
  td,
  tdNum,
  tdStrong,
  URGENCY_TONE,
  PO_TONE,
} from "./shared.jsx";

export default function InventoryDashboard() {
  const [category, setCategory] = useState("All");

  const pos = useMemo(
    () =>
      category === "All"
        ? purchaseOrders
        : purchaseOrders.filter((p) => p.category === category),
    [category]
  );

  const totals = useMemo(() => {
    const ordered = pos.reduce((s, p) => s + p.ordered, 0);
    const received = pos.reduce((s, p) => s + p.received, 0);
    const pending = pos.reduce((s, p) => s + p.pending, 0);
    const open = pos.filter((p) => p.pending > 0).length;
    return { ordered, received, pending, open };
  }, [pos]);

  const filters = (
    <ToggleGroup
      label="Category"
      value={category}
      onChange={setCategory}
      options={["All", ...categories].map((c) => ({ value: c, label: c }))}
    />
  );

  const stats = [
    { label: "Stock ordered", value: totals.ordered.toLocaleString("en-IN"), sub: "Units on PO" },
    { label: "Stock received", value: totals.received.toLocaleString("en-IN"), sub: "Units booked in" },
    { label: "Pending stock", value: totals.pending.toLocaleString("en-IN"), sub: "Ordered minus received" },
    { label: "Open purchase orders", value: String(totals.open), sub: "With pending quantity" },
  ];

  return (
    <DashboardLayout filters={filters} stats={stats}>
      <div className="grid gap-6 lg:grid-cols-5">
        <ChartCard
          className="lg:col-span-3"
          title="Stock ordered, received and pending"
          subtitle="Units by month, sample data"
        >
          <ComposedChart data={inventoryFlow} margin={{ top: 4, right: 8, left: -12, bottom: 0 }}>
            <CartesianGrid {...chartDefaults.gridProps} />
            <XAxis dataKey="month" {...chartDefaults.axisProps} />
            <YAxis {...chartDefaults.axisProps} axisLine={false} />
            <Tooltip {...chartDefaults.chartTooltip} />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Bar dataKey="ordered" name="Ordered" fill="#93c5fd" radius={[6, 6, 0, 0]} />
            <Bar dataKey="received" name="Received" fill="#2563eb" radius={[6, 6, 0, 0]} />
            <Line
              type="monotone"
              dataKey="pending"
              name="Pending"
              stroke="#0b1b3a"
              strokeWidth={2}
              dot={{ r: 3 }}
            />
          </ComposedChart>
        </ChartCard>

        <ChartCard
          className="lg:col-span-2"
          title="Inventory ageing"
          subtitle="Units by days on hand, sample data"
        >
          <BarChart
            data={inventoryAgeing}
            layout="vertical"
            margin={{ top: 4, right: 16, left: 24, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" horizontal={false} />
            <XAxis type="number" {...chartDefaults.axisProps} axisLine={false} />
            <YAxis type="category" dataKey="bucket" width={86} {...chartDefaults.axisProps} />
            <Tooltip {...chartDefaults.chartTooltip} />
            <Bar dataKey="units" name="Units" fill="#2563eb" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ChartCard>
      </div>

      <Card>
        <h3 className="text-sm font-bold tracking-tight text-navy-900">
          Purchase order tracker
        </h3>
        <p className="mt-1 mb-4 text-xs text-ink-500">
          {pos.length} purchase orders, sample data
        </p>
        <TableWrap caption="Purchase order tracker, sample data">
          <thead>
            <tr>
              <th scope="col" className={th}>PO number</th>
              <th scope="col" className={th}>Vendor</th>
              <th scope="col" className={th}>Category</th>
              <th scope="col" className={thNum}>Ordered</th>
              <th scope="col" className={thNum}>Received</th>
              <th scope="col" className={thNum}>Pending</th>
              <th scope="col" className={th}>Status</th>
            </tr>
          </thead>
          <tbody>
            {pos.map((p) => (
              <tr key={p.po} className="hover:bg-ink-50">
                <td className={tdStrong}>{p.po}</td>
                <td className={td}>{p.vendor}</td>
                <td className={td}>{p.category}</td>
                <td className={tdNum}>{p.ordered.toLocaleString("en-IN")}</td>
                <td className={tdNum}>{p.received.toLocaleString("en-IN")}</td>
                <td className={tdNum}>{p.pending.toLocaleString("en-IN")}</td>
                <td className={td}>
                  <Pill tone={PO_TONE[p.status] ?? "neutral"}>{p.status}</Pill>
                </td>
              </tr>
            ))}
            {pos.length === 0 && (
              <tr>
                <td className={td} colSpan={7}>
                  No purchase orders in this category.
                </td>
              </tr>
            )}
          </tbody>
        </TableWrap>
      </Card>

      <Card>
        <h3 className="text-sm font-bold tracking-tight text-navy-900">
          Reorder tracking
        </h3>
        <p className="mt-1 mb-4 text-xs text-ink-500">
          SKUs at or below their reorder level, sample data
        </p>
        <TableWrap caption="Reorder tracking, sample data">
          <thead>
            <tr>
              <th scope="col" className={th}>SKU</th>
              <th scope="col" className={thNum}>Available</th>
              <th scope="col" className={thNum}>Reorder level</th>
              <th scope="col" className={thNum}>Suggested order</th>
              <th scope="col" className={th}>Urgency</th>
            </tr>
          </thead>
          <tbody>
            {reorderList.map((r) => (
              <tr key={r.sku} className="hover:bg-ink-50">
                <td className={tdStrong}>{r.sku}</td>
                <td className={tdNum}>{r.available}</td>
                <td className={tdNum}>{r.reorderLevel}</td>
                <td className={tdNum}>{r.suggested}</td>
                <td className={td}>
                  <Pill tone={URGENCY_TONE[r.urgency] ?? "neutral"}>{r.urgency}</Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
      </Card>
    </DashboardLayout>
  );
}
