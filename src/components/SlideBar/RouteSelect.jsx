import React from "react";
import { FiDollarSign, FiHome, FiLink, FiPaperclip, FiUser } from "react-icons/fi";

export default function RouteSelect() {
  return (
    <div className="flex flex-col gap-2 ">
      <Route icon={<FiHome />} selected={true} title={"DashBoard"} />
      <Route icon={<FiUser />} selected={false} title={"Team"} />
      <Route icon={<FiPaperclip />} selected={false} title={"Invoice"} />
      <Route icon={<FiLink />} selected={false} title={"Integration"} />
      <Route icon={<FiDollarSign />} selected={false} title={"Finance"} />
    </div>
  );
}

const Route=({selected, icon ,title})=>{
    return (
      <button
        className={`flex items-center gap-2 w-full py-1.5 text-sm justify-start transition-[box-shadow_background-color_color] ${selected ? 
            "bg-white text-stone-950 shadow font-semibold" :
             "hover:bg-stone-200 textg-stone-500 shadow-none"}`}
      >
        {icon}
        <span>{title}</span>
      </button>
    );
}
