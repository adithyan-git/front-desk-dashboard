import React from "react";
import { CiCalendar } from "react-icons/ci";
import { GoDotFill } from "react-icons/go";
import { HiOutlineHashtag } from "react-icons/hi2";
import { LuCircleDot } from "react-icons/lu";
import { RxPerson } from "react-icons/rx";
import data from "../details";
const Table = ({ width }) => {
  return (
    <div
      className={`${
        width ? "w-full" : "max-2xl:w-[1280px]"
      }   border border-[#E2E8F0] rounded-t-md`}
    >
      <table className="w-full rounded-t-md">
        <tr className="w-full bg-[#EBEEF0]  px-4 border-b border-[#E2E8F0] sticky top-0 ">
          <th className="rounded-tl-md">
            <div className="py-2 px-4">
              <div className="w-3.5 h-3.5 rounded-sm border border-[#E5E7EB] bg-white "></div>
            </div>
          </th>
          <th>
            <div className="flex items-center gap-1.5 py-2 px-4">
              <CiCalendar className="text-[14px] text-[#64748B]" />

              <span className="text-[12px] font-medium  text-[#64748B] font-geist">
                Created On
              </span>
            </div>
          </th>
          <th>
            <div className="flex items-center gap-1.5 py-2 px-4">
              <RxPerson className="text-[14px] text-[#64748B]" />
              <span className="text-[12px] font-medium  text-[#64748B] font-geist">
                Payer
              </span>
            </div>
          </th>
          <th>
            <div className="flex items-center gap-1.5 py-2 px-4">
              <LuCircleDot className="text-[14px] text-[#64748B]" />
              <span className="text-[12px] font-medium  text-[#64748B] font-geist">
                Status
              </span>
            </div>
          </th>
          <th>
            <div className="flex items-center gap-1.5 py-2 px-4">
              <HiOutlineHashtag className="text-[14px] text-[#64748B]" />
              <span className="text-[12px] font-medium  text-[#64748B] font-geist">
                Email
              </span>
            </div>
          </th>
          <th>
            <div className="flex items-center gap-1.5 py-2 px-4 ">
              <HiOutlineHashtag className="text-[14px] text-[#64748B]" />
              <span className="text-[12px] font-medium  text-[#64748B] font-geist">
                Payer Phone
              </span>
            </div>
          </th>
          <th>
            <div className="flex items-center gap-1.5 py-2 px-4">
              <HiOutlineHashtag className="text-[14px] text-[#64748B]" />
              <span className="text-[12px] font-medium  text-[#64748B] font-geist">
                Services
              </span>
            </div>
          </th>
          <th className="rounded-tr-md">
            <div className="flex items-center gap-1.5 py-2 px-4">
              <CiCalendar className="text-[14px] text-[#64748B]" />
              <span className="text-[12px] font-medium  text-[#64748B] font-geist">
                Scheduled
              </span>
            </div>
          </th>
        </tr>
        {data.map((item, index) => (
          <tr key={index} className="border-b border-[#E2E8F0]">
            <td>
              <div className="py-2.5 px-4">
                <input type="checkbox" className="border-2 border-[#E5E7EB] " />
              </div>
            </td>
            <td>
              <div className="py-2.5 px-4">
                <span className="text-[12px] font-medium  text-[#374151] font-geist">
                  {item.createdOn}
                </span>
              </div>
            </td>
            <td>
              <div className="py-2.5 px-4">
                <span className="text-[12px] font-medium  text-[#374151] font-geist">
                  {item.payer}
                </span>
              </div>
            </td>
            <td>
              <div className="py-2.5 px-4">
                <span
                  className={`flex items-center gap-1.5 text-[12px] font-medium  ${
                    item.status === "Lead"
                      ? "text-[#3B82F6]"
                      : item.status === "Inactive"
                      ? "text-black"
                      : item.status === "Active"
                      ? "text-[#15803D]"
                      : "text-red-500"
                  } font-geist ${
                    item.status === "Lead"
                      ? "bg-[#EFF6FF]"
                      : item.status === "Inactive"
                      ? "bg-[#F1F5F9]"
                      : item.status === "Active"
                      ? "bg-[#F0FDF9]"
                      : "bg-red-500"
                  } w-fit px-2.5  py-2 rounded-2xl `}
                >
                  <GoDotFill
                    className={` ${
                      item.status === "Lead"
                        ? "text-[#3B82F6]"
                        : item.status === "Inactive"
                        ? "text-black"
                        : item.status === "Active"
                        ? "text-[#15803D]"
                        : "text-red-500"
                    } `}
                  />
                  {item.status}
                </span>
              </div>
            </td>
            <td>
              <div className="py-2.5 px-4">
                <span className="text-[12px] font-medium  text-[#374151] font-geist">
                  {item.email}
                </span>
              </div>
            </td>
            <td>
              <div className="py-2.5 px-4">
                <span className="text-[12px] font-medium  text-[#374151] font-geist">
                  {item.payerPhone}
                </span>
              </div>
            </td>
            <td>
              <div className="py-2.5 px-4">
                <span className="text-[12px] font-medium  text-[#374151] font-geist">
                  {item.services}
                </span>
              </div>
            </td>
            <td>
              <div className="py-2.5 px-4">
                <span className="text-[12px] font-medium  text-[#374151] font-geist">
                  {item.scheduled}
                </span>
              </div>
            </td>
          </tr>
        ))}
      </table>
    </div>
  );
};

export default Table;
