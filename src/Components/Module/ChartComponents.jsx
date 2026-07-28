import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const formatTick = (value) => {
  if (value >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(1)}B`;
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1)}M`;
  if (value >= 1_000) return `${(value / 1_000).toFixed(1)}K`;
  return value;
};

function ChartComponents({ data, type }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={{ left: 10, right: 10, top: 5, bottom: 5 }}>
        <Line
          type="monotone"
          dataKey={type}
          stroke="#3874ff"
          strokeWidth={2}
          dot={false}
        />
        <CartesianGrid stroke="#404042" />
        <YAxis
          dataKey={type}
          domain={["auto", "auto"]}
          width={65}
          tickFormatter={formatTick}
          tick={{ fill: "#aaa", fontSize: 12 }}
        />
        <XAxis dataKey={type} hide />
        <Legend />
        <Tooltip
          formatter={(value) => [`$${value.toLocaleString()}`, type]}
          contentStyle={{ background: "#18181c", border: "1px solid #404042" }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

export default ChartComponents;
