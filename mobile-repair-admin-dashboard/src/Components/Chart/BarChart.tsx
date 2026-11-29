/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
} from "recharts";

interface BarChartProps {
  allData: {
    month: number;
    totalTechnicians: number;
    totalServiceOrders: number;
  }[];
}

const Bar_Chart: React.FC<BarChartProps> = ({ allData }) => {
  // Convert month number to month name
  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const data = allData?.map((item) => ({
    name: monthNames[item.month - 1],
    serviceOrders: item.totalServiceOrders,
    technicians: item.totalTechnicians,
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background-color shadow-md p-2 rounded-md border border-secondary-color">
          <p className="text-sm font-semibold text-base-color">
            {payload[0].payload.name}
          </p>
          <p className="text-xs text-base-color">
            Service Orders:{" "}
            <span className="font-semibold">
              {payload[0].payload.serviceOrders}
            </span>
          </p>
          <p className="text-xs text-base-color">
            Technicians:{" "}
            <span className="font-semibold">
              {payload[0].payload.technicians}
            </span>
          </p>
        </div>
      );
    }
    return null;
  };

  const tickStyle = { fill: "#fff", fontSize: 12 };

  return (
    <div className="w-full h-96">
      <ResponsiveContainer>
        <BarChart data={data} barCategoryGap={20}>
          <RechartsTooltip content={<CustomTooltip />} />
          <XAxis dataKey="name" tick={{ ...tickStyle }} tickMargin={6} />
          <YAxis
            tick={{ ...tickStyle }}
            axisLine={{
              stroke: "#0861C500",
              strokeWidth: 2,
              strokeDasharray: "7 7",
            }}
            tickMargin={16}
          />
          {/* Reference Lines */}
          {[10, 20, 30, 40, 50, 60].map((y) => (
            <ReferenceLine key={y} y={y} stroke="#E5E5EF" />
          ))}

          {/* Service Orders Bar */}
          <Bar
            dataKey="serviceOrders"
            fill="url(#serviceOrdersGradient)"
            barSize={30}
            radius={[20, 20, 0, 0]}
          />
          {/* Technicians Bar */}
          <Bar
            dataKey="technicians"
            fill="#C70039"
            barSize={30}
            radius={[20, 20, 0, 0]}
          />

          {/* Gradients */}
          <defs>
            <linearGradient
              id="serviceOrdersGradient"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop offset="0%" stopColor="#4A4D78" />
              <stop offset="100%" stopColor="#979AC2" />
            </linearGradient>
          </defs>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Bar_Chart;
