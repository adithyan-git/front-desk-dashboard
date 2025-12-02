import React, { useState } from "react";
import { IoIosArrowDown } from "react-icons/io";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import { CiCalendar } from "react-icons/ci";

const SheduleDate = () => {
  const [option, setOption] = useState("All time");
  const [show, setShow] = useState(false);
  const [startDate, setStartDate] = useState();
  const [endDate, setEndDate] = useState();

  const changeOption = (option) => {
    setOption(option);
    setShow(false);
  };

  const selectOption = [
    {
      id: 1,
      option: "All",
    },
    {
      id: 2,
      option: "Custom",
    },
    {
      id: 3,
      option: "Last 30 days",
    },
    {
      id: 4,
      option: "This month",
    },
    {
      id: 5,
      option: "Last month",
    },
    {
      id: 6,
      option: "This quarter",
    },
    {
      id: 7,
      option: "2 quarter ago",
    },
    {
      id: 8,
      option: "this year",
    },
    {
      id: 9,
      option: "last year",
    },
  ];
  return (
    <div className="w-full">
      <div className="w-full">
        <span className="font-geist font-medium text-[12px] text-[#334155]">
          Show orders for
        </span>
        <div className="w-full h-fit relative  mt-2.5">
          <div className="w-full flex justify-between h-11 border border-[#E4E4E7] rounded-md items-center px-3">
            <span className="select-none font-geist font-normal text-[14px] text-[#09090B]">
              {option}
            </span>
            <IoIosArrowDown
              onClick={() => setShow(!show)}
              className="cursor-pointer text-[16px] text-[#71717A]"
            />
          </div>
          {show ? (
            <div className="z-10 w-full absolute h-40 top-50px rounded-md bg-[#FFFFFF] border border-[#E2E8F0] overflow-y-scroll scrollbar-no-arrows custom-scroll   p-2">
              {selectOption.map((option) => (
                <div
                  key={option.id}
                  className="select-none w-full mb-2.5 cursor-pointer font-geist font-normal text-[14px] text-[#09090B] hover:bg-[#e9eded] p-1 rounded-md"
                  onClick={() => changeOption(option.option)}
                >
                  {option.option}
                </div>
              ))}
            </div>
          ) : null}
        </div>
        <div className="grid grid-cols-2 gap-2.5  mt-2.5">
          <div>
            <span className="mb-2.5 text-[12px] font-geist font-medium text-[#334155 ]">
              From
            </span>
            <div className="flex  items-center gap-2.5 h-11 border border-[#E2E8F0] rounded-md pl-2">
              <div>
                <CiCalendar className="text-[16px]" />
              </div>
              <DatePicker
                className="outline-0 w-fit text-[14px] font-geist font-normal text-[#475569 ]"
                placeholderText="pick a date"
                selected={startDate}
                onChange={(date) => setStartDate(date)}
              />
            </div>
          </div>
          <div>
            <span className="mb-2.5 text-[12px] font-geist font-medium text-[#334155 ]">
              To
            </span>
            <div className="flex  items-center gap-2.5 h-11 border border-[#E2E8F0] rounded-md pl-2">
              <div>
                <CiCalendar className="text-[16px]" />
              </div>
              <DatePicker
                className="outline-0 w-fit text-[14px] font-geist font-normal text-[#475569 ]"
                placeholderText="pick a date"
                selected={endDate}
                onChange={(date) => setEndDate(date)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SheduleDate;
