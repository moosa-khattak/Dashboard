import React from 'react'
import { FiCalendar } from 'react-icons/fi';

const TopBar = () => {
  return (
    <div className="border-b mb-4 mt-2 pb-4 px-4 border-stone-300">
      <div className="flex items-center flex-col sm:flex-row gap-5 sm;gap-0  justify-between  ">
        <div>
          <span className="font-bold text-sm block">Good Morning Moosa !</span>
          <span className="text-xs text-stone-500">Tuesday, 28 oct 2025</span>
        </div>

        <button className="py-1 bg-stone-300 flex  items-center gap-2 px-3 hover:bg-violet-100 hover:text-violet-700 rounded">
          <FiCalendar />
          Pre 6 month
        </button>
      </div>
    </div>
  );
}

export default TopBar
