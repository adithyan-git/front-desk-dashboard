import React, { useState } from "react";
import Searchbar from "./Searchbar";
import data from "../details";
const People = () => {
  const [searchText, setSearchText] = useState("");
  const people =
    searchText.trim() === ""
      ? []
      : data.filter((item) =>
          item.payer?.toLowerCase().includes(searchText.toLowerCase())
        );
  const count = people.length;

  const searchBarValue = [
    {
      id: 1,
      text: "Search service name",
    },
  ];
  return (
    <div className="w-full">
      <div className="w-full">
        {searchBarValue.map((value) => (
          <Searchbar
            count={count}
            value={searchText}
            onChange={setSearchText}
            placeholder={value.text}
            key={value.id}
          />
        ))}
      </div>

      <div className="mt-2.5 h-[200px] overflow-y-scroll scrollbar-no-arrows custom-scroll">
        {people.map((person) => (
          <div className="flex items-center gap-2.5 mb-2" key={person.id}>
            <input type="checkbox" />
            <p className="font-geist text-[14px] font-normal text-[#374151] ">
              {person.payer}
            </p>
            <span className="p-2 font-geist text-[10px] font-medium text-[#334155] bg-[#F8FAFC] rounded-md">
              Payer
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default People;
