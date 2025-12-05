import React, { useEffect, useState } from "react";
import Searchbar from "./Searchbar";
import { FaAngleDown } from "react-icons/fa";
const ServicesProducts = ({ allData }) => {
  const [datas, setDatas] = useState(allData);
  const [searchText, setSearchText] = useState("");
  const [initial, setInitial] = useState(true);
  const [selected, setSelected] = useState(1);

  const changeCheck = (service) => {
    const updatedValue = datas.map((data) =>
      data.id === service.id
        ? {
            ...data,
            serviceStatus:
              data.serviceStatus === "unchecked" ? "checked" : "unchecked",
          }
        : data
    );
    setDatas(updatedValue);
  };

  const checkedItems = datas.filter((data) => data.serviceStatus === "checked");

  useEffect(() => {
    if (initial) {
      setSelected(1);
    }
  }, [initial]);

  const services =
    searchText.trim() === ""
      ? []
      : datas.filter((item) =>
          item.services.toLowerCase().includes(searchText?.toLowerCase())
        );

  const count = services.length;
  const [showService, setShowService] = useState(false);
  const [showStatus, setShowStatus] = useState(false);
  const [showbyName, setShowbyName] = useState(false);
  const [showbyTag, setShowbyTag] = useState(false);

  const [service, setService] = useState("select service type");
  const [status, setStatus] = useState("select status");

  const changeService = (servicetype) => {
    setService(servicetype);
    setShowService(false);
  };

  const changeStatus = (statustype) => {
    setStatus(statustype);
    setShowStatus(false);
  };

  const changeItem = (id) => {
    if (id === 1) {
      setShowbyName(true);
      setShowbyTag(false);
    } else {
      setShowbyTag(true);
      setShowbyName(false);
      setInitial(false);
    }
  };
  const radioOptions = [
    {
      id: 1,
      radioname: "Search by name",
    },
    {
      id: 2,
      radioname: "Search by tags",
    },
  ];

  const searchBarValue = [
    {
      id: 1,
      text: "Search service name",
    },
  ];

  const serviceTypes = [
    {
      id: 1,
      title: "Show all service type",
    },
    {
      id: 2,
      title: "Class",
    },
    {
      id: 3,
      title: "Appointment",
    },
    {
      id: 4,
      title: "Facility",
    },
    {
      id: 5,
      title: "Class Pack",
    },
    {
      id: 6,
      title: "Membership",
    },
    {
      id: 7,
      title: "General items",
    },
  ];

  const statusitems = [
    {
      id: 1,
      title: "Show all",
    },
    {
      id: 2,
      title: "Public",
    },
    {
      id: 3,
      title: "Private",
    },
    {
      id: 3,
      title: "Disable",
    },
    {
      id: 3,
      title: "Draft",
    },
  ];
  return (
    <div className="w-full">
      <div className="w-full">
        <div className="grid grid-cols-2 gap-2.5 mb-2.5">
          {radioOptions.map((option) => (
            <div className="w-full flex items-center gap-2.5" key={option.id}>
              <input
                type="radio"
                name="myRadioGroup"
                checked={selected === option.id} // THIS selects radio automatically
                onChange={() => {
                  setSelected(option.id);
                  setInitial(false); // stop initial selection later if needed
                  changeItem(option.id);
                }}
                onClick={() => changeItem(option.id)}
              />
              <span className="text-[#334155] text-[14px] font-geist font-normal">
                {option.radioname}
              </span>
            </div>
          ))}
        </div>
      </div>
      {showbyName || initial ? (
        <div>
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
          <div className="w-full mt-2.5 h-[150px] overflow-y-scroll scrollbar-no-arrows custom-scroll">
            {(searchText.length === 0 ? checkedItems : services).map(
              (service, index) => (
                <div
                  className="w-full flex items-center justify-between mb-2 "
                  key={index}
                >
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={service.serviceStatus === "checked"}
                      onChange={() => changeCheck(service)}
                    />
                    <p className="text-[#374151] text-[14px] font-geist font-normal">
                      {service.services}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="bg-[#F8FAFC] rounded-md p-2 text-[#475467] text-[10px] font-geist font-geist">
                      Class
                    </span>
                    <span className="bg-[#F8FAFC] rounded-md p-2 text-[#039855] text-[10px] font-geist font-medium">
                      Public
                    </span>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      ) : null}

      {showbyTag ? (
        <div className="w-full">
          <div className="w-full relative">
            <p className="mb-2 font-geist font-medium text-[12px] text-[#334155]">
              Service type
            </p>
            <div className="flex items-center justify-between px-2 w-full rounded-md border border-[#E4E4E7] h-11 bg-[#FFFFFF]">
              <span className="font-geist font-normal text-[14px] text-[#64748B] select-none">
                {service}
              </span>
              <FaAngleDown
                className="text-[16px] text-[#71717A] cursor-pointer"
                onClick={() => setShowService(!showService)}
              />
            </div>
            {showService ? (
              <div className="absolute -bottom w-full overflow-y-scroll h-[150px] scrollbar-no-arrows custom-scroll  z-10 rounded-md bg-white border border-[#E4E4E7]">
                {serviceTypes.map((service) => (
                  <div
                    className="p-2 rounded-md hover:bg-[#E4E4E7]"
                    key={service.id}
                    onClick={() => changeService(service.title)}
                  >
                    <p className="select-none font-geist font-normal text-[14px] text-[#09090B]">
                      {service.title}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="w-full relative mt-2.5 ">
            <p className="mb-2 font-geist font-medium text-[12px] text-[#334155]">
              Status
            </p>
            <div className="flex items-center justify-between px-2 w-full rounded-md border border-[#E4E4E7] h-11 bg-[#FFFFFF]">
              <span className="font-geist font-normal text-[14px] text-[#64748B] select-none ">
                {status}
              </span>
              <FaAngleDown
                className="text-[16px] text-[#71717A] cursor-pointer"
                onClick={() => setShowStatus(!showStatus)}
              />
            </div>
            {showStatus ? (
              <div className="absolute z-50 -bottom w-full overflow-y-scroll h-[150px] scrollbar-no-arrows custom-scroll  rounded-md bg-white border border-[#E4E4E7]">
                {statusitems.map((status) => (
                  <div
                    className="p-2 rounded-md hover:bg-[#E4E4E7]"
                    key={status.id}
                    onClick={() => changeStatus(status.title)}
                  >
                    <p className="select-none font-geist font-normal text-[14px] text-[#09090B]">
                      {status.title}
                    </p>
                  </div>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default ServicesProducts;
