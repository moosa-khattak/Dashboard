import React from 'react'
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

const AccountToggle = () => {
  return (
    <div className="border-b mb-4 mt-2 pb-4 border-stone-300">
      <button className="flex p-1 hover:bg-stone-200 w-full gap-2 relative items-center transition-colors">
        <img
          src="https://api.dicebear.com/9.x/notionists/svg"
          alt=""
          className="bg-violet-500 size-8 rounded shrink-0 shadow"
        />
        <div className="text-start ">
          <span className="text-sm font-bold block">Moosa</span>
          <span className="text-xs block text-stone-500">moosa@gmail.com</span>
        </div>
        
          <FiChevronUp className="absolute top-1/2 right-2 -translate-y-1 text-xs" />
          <FiChevronDown className="absolute top-1/2 right-2 translate-y-1 text-xs " />
       
      </button>
    </div>
  );
}

export default AccountToggle
