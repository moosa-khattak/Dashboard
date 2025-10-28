import React from "react";
import { FiEye } from "react-icons/fi";
import {
  Radar,
  RadarChart,
  PolarGrid,
  Legend,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

const UsageRadar = () => {
  // #region Sample data
  const data = [
    {
      subject: "Tracking",
      Mobile: 120,
      Desktop: 110,
      fullMark: 150,
    },
    {
      subject: "Builder",
      Mobile: 98,
      Desktop: 130,
      fullMark: 150,
    },
    {
      subject: "Schedule",
      Mobile: 86,
      Desktop: 130,
      fullMark: 150,
    },
    {
      subject: "Al Train",
      Mobile: 99,
      Desktop: 100,
      fullMark: 150,
    },
    {
      subject: "Interval",
      Mobile: 85,
      Desktop: 90,
      fullMark: 150,
    },
    {
      subject: "History",
      Mobile: 65,
      Desktop: 85,
      fullMark: 150,
    },
  ];
  return (
    <div className="col-span-12 lg:col-span-4 border rounded border-stone-300 shadow p-4">
      <div>
        <h3 className="flex items-center gap-1 font-semibold">
          <FiEye />
          Usage
        </h3>
      </div>
      <div className="">
        <RadarChart
          style={{
            width: "100%",
            maxWidth: "500px",
            maxHeight: "80vh",
            aspectRatio: 1,
          }}
          responsive
          outerRadius="80%"
          data={data}
        >
          <PolarGrid />
          <PolarAngleAxis dataKey="subject" />
          <PolarRadiusAxis angle={30} domain={[0, 150]} />
          <Radar
            name="Mobile"
            dataKey="Mobile"
            stroke="#8884d8"
            fill="#8884d8"
            fillOpacity={0.6}
          />
          <Radar
            name="Desktop"
            dataKey="Desktop"
            stroke="#82ca9d"
            fill="#82ca9d"
            fillOpacity={0.6}
          />
          {/* <Legend verticalAlign="bottom" height={16}  /> */}
        </RadarChart>
      </div>
    </div>
  );
};

export default UsageRadar;
