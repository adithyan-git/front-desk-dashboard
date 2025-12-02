import React, { useState } from "react";
import frontdesk from "../assets/images/frontdesk.webp";
import panel from "../assets/images/panel.webp";
import { HiArrowsRightLeft } from "react-icons/hi2";
import {
  MdKeyboardArrowDown,
  MdOutlineDashboard,
  MdOutlineLibraryAddCheck,
} from "react-icons/md";
import { TbWorld } from "react-icons/tb";
import profileimg from "../assets/images/profileimg.webp";

import { LuCalendarDays, LuHourglass } from "react-icons/lu";
import { GoInbox, GoQuestion } from "react-icons/go";
import { PiArrowSquareOutLight } from "react-icons/pi";
import { IoIosArrowDown } from "react-icons/io";

const Sidebar = ({ setWidth }) => {
  const [closeSidebar, setCloseSidebar] = useState(false);

  const sidebar = () => {
    setCloseSidebar(true);
    setWidth(true);
  };

  const showSidebar = () => {
    setCloseSidebar(false);
    setWidth(false);
  };
  const sideBarMenu = [
    {
      id: 1,
      menuname: "orders",
      icon: <GoInbox />,
    },
    {
      id: 2,
      menuname: "subscription",
      icon: <MdOutlineLibraryAddCheck />,
    },
    {
      id: 3,
      menuname: "calender",
      icon: <LuCalendarDays />,
    },
    {
      id: 4,
      menuname: "waitlist",
      icon: <LuHourglass />,
    },
  ];
  return (
    <div
      className={`w-full h-dvh  flex flex-col justify-between pb-2 pl-2   ${
        closeSidebar ? "pr-0" : "pr-4"
      } max-xl:pr-0 pt-6`}
    >
      <div className="">
        <div
          className={`flex items-center w-full justify-between mb-7  ${
            closeSidebar ? "justify-center" : "justify-between"
          } max-xl:justify-center`}
        >
          <div className="flex items-center gap-2.5 pl-2">
            <img
              src={frontdesk}
              alt="img"
              className="cursor-pointer w-[22px] h-[22px]"
              onClick={() => showSidebar()}
            />
            {closeSidebar ? null : (
              <span className="font-poppins font-bold text-[18px] text-[#262626] max-xl:hidden">
                Front·Desk
              </span>
            )}
          </div>
          {closeSidebar ? null : (
            <div className="h-fit w-fit">
              <img
                src={panel}
                alt="img"
                className="w-4 h-4 object-cover cursor-pointer max-xl:hidden"
                onClick={() => sidebar()}
              />
            </div>
          )}
        </div>
        <div
          className={`flex items-center ${
            closeSidebar ? "justify-center" : "justify-between"
          } max-xl:justify-center  h-10 bg-[#FFFFFF] rounded-md px-3 shadow-[0px_2px_5px_0px] shadow-[#d5dce4] hover:shadow-[#c2c9d5] cursor-pointer`}
        >
          {closeSidebar ? null : (
            <p className="max-xl:hidden font-geist font-medium  text-[12px] text-[#334155] ">
              Location Name
            </p>
          )}
          <HiArrowsRightLeft className="text-[#475569] text-[16px]" />
        </div>

        <div className="w-full mt-1  px-[9.5px]">
          <div className="h-fit w-full p-3 bg-[#eff6fd] shadow-[0px_2px_5px_0px] shadow-[#d5dce4] hover:shadow-[#c2c9d5] rounded-sm cursor-pointer">
            {closeSidebar ? null : (
              <div className="max-xl:hidden flex items-center gap-2.5 ">
                <h6 className="font-bold text-[16px] text-[#334155]">
                  08:30 AM
                </h6>
                <p className="font-medium text-[14px] text-[#334155]">
                  Tue 20 Jan
                </p>
              </div>
            )}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <TbWorld className="text-[13px] text-[#64748B]" />
                {closeSidebar ? null : (
                  <p className="max-xl:hidden font-medium text-[10px] text-[#334155] ">
                    UTC: +5 hours
                  </p>
                )}
              </div>
              {closeSidebar ? null : (
                <div className="max-xl:hidden">
                  <MdKeyboardArrowDown className="text-[16px]" />
                </div>
              )}
            </div>
          </div>
        </div>
        <div>
          <div className="mt-6">
            {sideBarMenu.map((menuitem, index) => (
              <div
                tabIndex={0}
                key={index}
                className={`focus:bg-white focus:shadow-[#c2c9d5] focus:shadow-[0px_2px_5px_0px] flex gap-2 h-10 px-2 items-center mb-0.5 rounded-md hover:shadow-[0px_2px_5px_0px]  hover:shadow-[#c2c9d5] hover:bg-[#FFFFFF] cursor-pointer  ${
                  closeSidebar ? "justify-center" : "null"
                } max-xl:justify-center`}
              >
                <span className="text-[#334155] text-[16px]">
                  {menuitem.icon}
                </span>
                {closeSidebar ? null : (
                  <span className="max-xl:hidden font-medium font-geist text-[12px] text-[#334155] ">
                    {menuitem.menuname}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="">
        <div
          tabIndex={0}
          className={` ${
            closeSidebar ? "justify-center" : "justify-between"
          } max-xl:justify-center flex focus:bg-white focus:shadow-[#c2c9d5] focus:shadow-[0px_2px_5px_0px] items-center justify-between px-2 h-10 cursor-pointer rounded-md  hover:shadow-[0px_2px_5px_0px]  hover:shadow-[#c2c9d5]  hover:bg-[#FFFFFF]`}
        >
          <div className=" flex items-center gap-2">
            <MdOutlineDashboard className="text-[#334155] text-[16px]" />
            {closeSidebar ? null : (
              <span className="max-xl:hidden font-medium font-geist text-[12px] text-[#334155] ">
                Dashboard
              </span>
            )}
          </div>
          {closeSidebar ? null : (
            <div className="max-xl:hidden">
              <PiArrowSquareOutLight className="text-[#334155] text-[16px]" />
            </div>
          )}
        </div>
        <div
          tabIndex={0}
          className={`focus:bg-white focus:shadow-[#c2c9d5] focus:shadow-[0px_2px_5px_0px] flex items-center justify-between mt-4 px-2 py-2.5 cursor-pointer rounded-md  hover:shadow-[0px_2px_5px_0px]  hover:shadow-[#c2c9d5]  hover:bg-[#FFFFFF]  ${
            closeSidebar ? "justify-center" : "justify-between"
          } max-xl:justify-center`}
        >
          <div className="flex items-center gap-2  ">
            <div>
              <img
                src={profileimg}
                alt="img"
                className="w-6 h-6 rounded-[999px] object-cover"
              />
            </div>
            {closeSidebar ? null : (
              <div className="max-xl:hidden">
                <h6 className="font-medium font-geist text-[12px] text-[#334155] leading-2.5">
                  Adithyan
                </h6>
                <span className="font-normal font-geist text-[12px] text-[#64748B] ">
                  adithyann098@gmail.com
                </span>
              </div>
            )}
          </div>
          {closeSidebar ? null : (
            <div className="max-xl:hidden">
              <div>
                <IoIosArrowDown className="text-[#334155] text-[16px]" />
              </div>
            </div>
          )}
        </div>
        <div
          className={` ${
            closeSidebar ? "flex justify-center" : ""
          }   mt-2 px-2 py-2.5 cursor-pointer rounded-md  hover:shadow-[0px_0px_2px_1px] hover:shadow-[#64748B0D] hover:bg-[#FFFFFF]`}
        >
          <div className="flex items-center gap-2 max-xl:justify-center ">
            <div>
              <GoQuestion className="text-[#334155] text-[16px]" />
            </div>
            {closeSidebar ? null : (
              <div className="max-xl:hidden">
                <h6 className="font-normal font-geist text-[12px] text-[#334155] leading-2.5">
                  Help center
                </h6>
                <span className="font-normal font-geist text-[10px] text-[#64748B] ">
                  @2024 Omnify.Inc.
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
