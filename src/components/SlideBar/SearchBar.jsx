import React, { useState } from "react";

import { FiCommand, FiSearch } from "react-icons/fi";
import CommandMenu from "./CammandMenu";

const SearchBar = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="bg-stone-200 mb-4 relative gap-1  flex items-center  rounded px-2 py-1.5 text-sm ">
        <FiSearch className="" />
        <input
          onFocus={(e) => {
            e.target.blur();
            setOpen(true);
          }}
          type="text"
          name="search"
          id="search"
          className=" w-full border-none focus:outline-none placeholder:text-stone-400  rounded "
          placeholder="search  "
        />
        <span className="flex items-center bg-stone-50 gap-0.5 absolute  top-1/2 right-1.5 shadow -translate-y-1/2 text-xs p-1 rounded ">
          <FiCommand /> K
        </span>
      </div>

      <CommandMenu setOpen={setOpen} open={open} />
    </>
  );
};

export default SearchBar;
