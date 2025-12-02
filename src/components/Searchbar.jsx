import React from "react";
import { IoSearch } from "react-icons/io5";

const Searchbar = ({ placeholder, value, onChange, count }) => {

  return (
    <div>
      <div className="flex items-center gap-2.5 w-full h-8 border border-[#E2E8F0]  rounded-md px-2 bg-[#F9FAFB]">
        <IoSearch className="text-[16px] text-[#3F3F46] " />
        <input
          type="search"
          placeholder={placeholder}
          value={value} // controlled input
          onChange={(e) => onChange(e.target.value)}
          className="outline-0 w-full font-geist text-[14px] font-normal text-[#9CA3AF] "
        />
      </div>
      <div className="mt-2.5">
        <p className="font-geist text-[12px] font-normal text-[#0F172A] ">
          Showing {count} results matching{" "}
          <span> {count === 0 ? null : value}</span>
        </p>
      </div>
    </div>
  );
};

export default Searchbar;
