import React from "react";
import { FiUser } from "react-icons/fi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";


const data = [
  {
    name: "jan",
    DesKtop: 4000,
    Mobile: 2400,
    amt: 2400,
  },
  {
    name: "feb",
    DesKtop: 3000,
    Mobile: 1398,
    amt: 2210,
  },
  {
    name: "mar",
    DesKtop: 2000,
    Mobile: 9800,
    amt: 2290,
  },
  {
    name: "apr",
    DesKtop: 2780,
    Mobile: 3908,
    amt: 2000,
  },
  {
    name: "may",
    DesKtop: 1890,
    Mobile: 4800,
    amt: 2181,
  },
  {
    name: "jun",
    DesKtop: 2390,
    Mobile: 3800,
    amt: 2500,
  },
  {
    name: "july",
    DesKtop: 2490,
    Mobile: 4400,
    amt: 2100,
  },
  {
    name: "aug",
    DesKtop: 4490,
    Mobile: 6000,
    amt: 2100,
  },
  {
    name: "sep",
    DesKtop: 2390,
    Mobile: 3800,
    amt: 2100,
  },
  {
    name: "oct",
    DesKtop: 3490,
    Mobile: 4300,
    amt: 2100,
  },
  {
    name: "nov",
    DesKtop: 5490,
    Mobile: 7300,
    amt: 2100,
  },
  {
    name: "dec",
    DesKtop: 3490,
    Mobile: 4300,
    amt: 2100,
  },
];
const Graph = () => {
  return (
    <div className="border rounded shadow px-4 col-span-12 lg:col-span-8 border-gray-300">
      <div className="p-4">
        <h3 className="flex items-center gap-1 font-bold ">
          <FiUser /> Activity
        </h3>
      </div>

      <div className="h-64 px-4">
        <LineChart
          style={{
            width: "100%",
            maxWidth: "700px",
            height: "100%",
            maxHeight: "70vh",
            aspectRatio: 1.618,
          }}
          responsive
          data={data}
          margin={{
            top: 5,
            right: 0,
            left: 0,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis width="auto" />
          <Tooltip />
          {/* <Legend  /> */}
          <Line
            type="monotone"
            dataKey="Mobile"
            stroke="#8884d8"
            activeDot={{ r: 8 }}
          />
          <Line type="monotone" dataKey="DesKtop" stroke="#82ca9d" />
        </LineChart>
      </div>
    </div>
  );
};

export default Graph;
