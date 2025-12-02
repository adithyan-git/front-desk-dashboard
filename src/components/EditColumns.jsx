import React from "react";

const EditColumns = () => {
  const values = [
    { id: 1, name: "Order Created On" },
    { id: 2, name: "Payer" },
    { id: 3, name: "Status" },
    { id: 4, name: "Email" },
    { id: 5, name: "Payer Phone" },
    { id: 6, name: "Service" },
    { id: 7, name: "Scheduled" },
  ];
  return (
    <div className="w-[320px] p-4 h-full rounded-xl bg-white z-50 border border-[#E2E8F0] shadow-[0px_0px_2px_0px] shadow-[#64748B1A]">
      <div>
        <span className=" font-geist font-medium text-[16px] text-[#000000]">
          Edit Columns
        </span>
        <p className="font-geist font-normal text-[14px] text-[#334155]">
          Select the columns to rearrange
        </p>
      </div>
      <div className="my-4  h-[300px] overflow-y-scroll scrollbar-no-arrows custom-scroll">
        {values.map((value) => (
          <div className=" flex items-center gap-2 mb-3 pr-3">
            <input type="checkbox" />
            <div className="w-full h-9 rounded-md flex px-3 items-center border border-[#E2E8F0]">
              <p className="font-geist font-medium text-[14px] text-[#334155]">
                {value.name}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex  justify-between ">
        <div className="w-[138px] h-8 rounded-md flex items-center justify-center border border-[#E2E8F0] cursor-pointer">
          <p className="font-geist font-medium text-[14px] text-[#0F172A]">
            Reset to Default
          </p>
        </div>

        <div className="w-[138px] h-8 rounded-md flex items-center justify-center bg-[#0F172A] cursor-pointer ">
          <p className="font-geist font-medium text-[14px] text-[#FFFFFF]">
            Apply
          </p>
        </div>
      </div>
    </div>
  );
};

export default EditColumns;
