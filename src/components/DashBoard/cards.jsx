import React from "react";
import { FiTrendingDown, FiTrendingUp } from "react-icons/fi";

export  const Cards = () => {
  return (
    <>
      <StateCards
        title={"Gross Revenu"}
        value={"$120,054,5"}
        pillText={"2.75%"}
        trend={"up"}
        period={"From Jan 1st-jul 31st"}
      />
      <StateCards
        title={"Average order"}
        value={"$27.97"}
        pillText={"1.75%"}
        trend={"down"}
        period={"From Jan 1st-jul 31st"}
      />
      <StateCards
        title={"Trailling Years"}
        value={"$270,054,5"}
        pillText={"60.75%"}
        trend={"up"}
        period={"Previous 65 days"}
      />
    </>
  );
};

const StateCards = ({ title, pillText, value, trend, period }) => {
  return (
    <div className="shadow border border-stone-300 rounded p-4  col-span-12 sm:col-span-6 md:col-span-4">
      <div className="flex flex-wrap items-start mb-8 justify-between">
        <div>
          <h3 className="text-stone-500 text-sm mb-2"> {title}</h3>
          <p className="lg:text-3xl md:text-2xl text-xl  font-semibold">
            {value}
          </p>
        </div>
        <span
          className={` flex items-center gap-1 text-xs font-medium px-2 py-1 ${
            trend === "up"
              ? "bg-green-100 text-green-700"
              : "bg-red-100  text-red-700 "
          }`}
        >
          {trend === "up" ? <FiTrendingUp /> : <FiTrendingDown />} {pillText}
        </span>
      </div>

      <p className="text-sm text-stone-500"> {period}</p>
    </div>
  );
};
