import React, { useContext, useEffect, useRef, useState } from "react";
import { CiFilter, CiSearch } from "react-icons/ci";
import { FiColumns } from "react-icons/fi";
import { LuDownload } from "react-icons/lu";
import { TfiReload } from "react-icons/tfi";
import Table from "./Table";
import AddFilter from "./AddFilter";
import { MdKeyboardArrowDown, MdKeyboardArrowUp } from "react-icons/md";
import { FaAngleLeft, FaAngleRight } from "react-icons/fa";
import EditColumns from "./EditColumns";
import MyContext from "../myContext";
import data from "../details";
const Waitlist = ({ width }) => {
  const [allData, setAlldata] = useState(data);
  const { initialValue, setInitialValue, resetValue } = useContext(MyContext);

  const [showEditColumns, setShowEditColumns] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [show, setShow] = useState(false);
  const popupRefone = useRef(null);
  const buttonRefone = useRef(null);
  const popupReftwo = useRef(null);
  const buttonReftwo = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupRefone.current?.contains(event.target)) return;

      if (buttonRefone.current?.contains(event.target)) return;

      setShow(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const toggleone = () => setShow((prev) => !prev);

  useEffect(() => {
    function handleClickOutside(event) {
      if (popupReftwo.current?.contains(event.target)) return;

      if (buttonReftwo.current?.contains(event.target)) return;

      setShowEditColumns(false);
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggletwo = () => setShowEditColumns((prev) => !prev);

  const [count, setCount] = useState(15);

  const incrementCount = () => {
    setCount(count + 1);
  };

  const decrementCount = () => {
    setCount(count - 1);
  };

  const waitlist = [
    {
      id: 1,
      title: "All Waitlists",
      value: "100",
    },
    {
      id: 2,
      title: "Newly Added",
      value: "50",
    },
    {
      id: 3,
      title: "Leads",
      value: "20",
    },
  ];
  return (
    <div className="py-2 px-2 h-full ">
      <div className="px-4 rounded-md pt-3.5 h-full bg-white flex flex-col justify-between">
        <div className="h-[28%]">
          <div>
            <h6 className="text-[20px] font-semibold text-[#334155] font-geist">
              Waitlist
            </h6>
          </div>

          <div>
            <div className="grid grid-cols-3 mt-8 gap-[15px] pr-[71px]">
              {waitlist.map((listitem, index) => (
                <div
                  tabIndex={0}
                  key={index}
                  className="w-full py-2.5 px-3 border rounded-md border-[#E2E8F0] "
                >
                  <p className="text-[12px] font-semibold text-[#334155] font-geist">
                    {listitem.title}
                    <span className="ml-1.5 text-[10px] font-medium text-[#64748B] font-geist">
                      {listitem.value}
                    </span>
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-between items-center relative ">
              <div
                ref={buttonRefone}
                onClick={toggleone}
                tabIndex={0}
                className="w-fit cursor-pointer  focus:shadow-[#c2c9d5] focus:shadow-[0px_2px_5px_0px] shadow-[0px_2px_5px_0px] shadow-[#d5dce4] hover:shadow-[0px_2px_5px_0px]  hover:shadow-[#c2c9d5]   bg-[#F1F5F9] rounded-md px-3 h-10 flex items-center gap-1.5 relative after:content-[''] after:absolute after:w-0 hover:after:w-full hover:after:transition-all hover:after:duration-500  after:rounded-md after:h-full after:top-0 after:left-0 after:bg-blue-100"
              >
                <CiFilter className="z-10 hover:text-black text-[16px] text-[#334155]" />
                <span className="z-10 hover:text-black select-none text-[12px] font-medium text-[#334155] font-geist">
                  Add Filter
                </span>
              </div>

              {show && (
                <span
                  className="absolute top-11 left-0 z-50 "
                  ref={popupRefone}
                >
                  <MyContext.Provider value={{ allData, setAlldata }}>
                    <AddFilter />
                  </MyContext.Provider>
                </span>
              )}

              <div className="flex items-center gap-9 pr-[26px] ">
                <div className="rounded-sm px-3 h-10 max-w-[230px] w-full flex items-center gap-2.5 shadow-[0px_0px_1px_1px] shadow-[#0000001A]">
                  <CiSearch className="text-[14px] text-[#64748B]" />
                  <input
                    type="search"
                    onChange={(e) => setSearchValue(e.target.value)}
                    className="text-[12px] font-medium text-[#94A3B8] font-geist outline-0"
                    placeholder="Search client"
                  />
                </div>

                <div className="flex items-center gap-9 relative">
                  <TfiReload className="text-[16px] text-[#334155] cursor-pointer hover:rotate-z-180 duration-500" />
                  <FiColumns
                    className="text-[16px] text-[#334155] cursor-pointer"
                    ref={buttonReftwo}
                    onClick={toggletwo}
                  />
                  <LuDownload className="text-[16px] text-[#334155] cursor-pointer" />
                  {showEditColumns && (
                    <div
                      className="absolute top-9 right-0 w-fit h-fit z-50"
                      ref={popupReftwo}
                    >
                      <EditColumns
                        className=""
                        initialValue={initialValue}
                        setInitialValue={setInitialValue}
                        resetValue={resetValue}
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full h-[72%] rounded-t-md  flex flex-col justify-end ">
          <div className="overflow-x-scroll overflow-y-scroll scrollbar-no-arrows rounded-t-md  custom-scroll h-full">
            <Table
              width={width}
              searchValue={searchValue}
              editvalue={initialValue}
            />
          </div>
          <div className=" w-full  flex items-center px-4 justify-between  ">
            <div className="flex items-center gap-8">
              <span className="font-geist font-normal text-[14px] text-[#64748B]">
                Displaying
              </span>
              <div className="h-8  w-[62px] rounded-md bg-[#F8FAFC] flex items-center justify-around shadow-[0px_0px_3px_0px] shadow-gray-400">
                <span className="select-none font-inter font-normal text-[14px] text-[#334155]">
                  {count}
                </span>
                <div>
                  <MdKeyboardArrowUp
                    className="text-[16px] cursor-pointer text-[#334155]"
                    onClick={() => incrementCount()}
                  />
                  <MdKeyboardArrowDown
                    className="text-[16px] text-[#334155] cursor-pointer"
                    onClick={() => decrementCount()}
                  />
                </div>
              </div>
              <span className="select-none font-geist font-medium text-[14px] text-[#64748B]">
                out of <span className=" text-[#18181B]">104</span>
              </span>
            </div>
            <div className="flex items-center gap-7">
              <div className="flex items-center gap-3.5 cursor-pointer">
                <FaAngleLeft className="text-[16px] text-[#334155]" />
                <span className="select-none text-[12px] font-medium text-[#334155] font-geist">
                  Previous
                </span>
              </div>
              <div className="flex gap-4 items-center">
                <div
                  tabIndex={0}
                  className=" relative after:content-[''] after:absolute after:w-full hover:after:h-full hover:after:transition-all hover:after:duration-500  after:rounded-md after:h-0 after:bottom-0 after:left-0 after:bg-blue-100 select-none cursor-pointer  h-8 w-8 rounded-md flex items-center justify-center focus:bg-white focus:shadow-[#c2c9d5] focus:shadow-[0px_2px_5px_0px]  hover:shadow-[0px_2px_5px_0px]  hover:shadow-[#c2c9d5] text-[]"
                >
                  <span className="hover:text-black z-10 text-[12px] font-medium text-[#334155] font-geist">
                    1
                  </span>
                </div>
                <div
                  tabIndex={0}
                  className=" relative after:content-[''] after:absolute after:w-full hover:after:h-full hover:after:transition-all hover:after:duration-500  after:rounded-md after:h-0 after:top-0 after:left-0 after:bg-blue-100 select-none cursor-pointer  h-8 w-8 rounded-md flex items-center justify-center focus:bg-white focus:shadow-[#c2c9d5] focus:shadow-[0px_2px_5px_0px]  hover:shadow-[0px_2px_5px_0px]  hover:shadow-[#c2c9d5] text-[]"
                >
                  <span className="hover:text-black z-10  text-[12px] font-medium text-[#334155] font-geist">
                    2
                  </span>
                </div>
                <div
                  tabIndex={0}
                  className=" relative after:content-[''] after:absolute after:w-full hover:after:h-full hover:after:transition-all hover:after:duration-500  after:rounded-md after:h-0 after:bottom-0 after:left-0 after:bg-blue-100 select-none cursor-pointer  h-8 w-8 rounded-md flex items-center justify-center focus:bg-white focus:shadow-[#c2c9d5] focus:shadow-[0px_2px_5px_0px]  hover:shadow-[0px_2px_5px_0px]  hover:shadow-[#c2c9d5] text-[]"
                >
                  <span className="hover:text-black z-10  text-[12px] font-medium text-[#334155] font-geist">
                    3
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3.5 cursor-pointer">
                <span className="select-none text-[12px] font-medium text-[#334155] font-geist ">
                  Next
                </span>
                <FaAngleRight className="text-[16px] text-[#334155]" />
              </div>

              <div className="h-12 w-12 bg-[#000000] rounded-[100%]"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Waitlist;
