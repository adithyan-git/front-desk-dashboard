import React, { useContext, useState } from "react";
import { CiCalendar } from "react-icons/ci";
import { GoPeople } from "react-icons/go";
import { MdOutlineDashboard } from "react-icons/md";
import SheduleDate from "./SheduleDate";
import People from "./People";
import ServicesProducts from "./ServicesProducts";
import MyContext from "../myContext";

const AddFilter = () => {
  const { allData, setAlldata } = useContext(MyContext);
  const [initial, setInitial] = useState(true);
  const [sheduleDate, setSheduledate] = useState(false);
  const [people, setPeople] = useState(false);
  const [serviceProducts, setServiceProducts] = useState(false);
  const [background, setBackground] = useState();

  const showItem = (id) => {
    if (id === 1) {
      const showSheduleDate = () => {
        setBackground(id);
        setSheduledate(true);
        setPeople(false);
        setServiceProducts(false);
      };
      showSheduleDate();
    } else if (id === 2) {
      const showPeople = () => {
        setBackground(id);
        setPeople(true);
        setInitial(false);
        setSheduledate(false);
        setServiceProducts(false);
      };
      showPeople();
    } else {
      const showServiceProducts = () => {
        setBackground(id);
        setServiceProducts(true);
        setPeople(false);
        setInitial(false);
        setSheduledate(false);
      };

      showServiceProducts();
    }
  };

  const filterMenu = [
    {
      id: 1,
      title: "Scheduled Date",
      icon: <CiCalendar />,
    },
    {
      id: 2,
      title: "People",
      icon: <GoPeople />,
    },
    {
      id: 3,
      title: "Services / Products",
      icon: <MdOutlineDashboard />,
    },
  ];

  return (
    <div className="w-[612px]  h-[348px] shadow-[0px_0px_2px_0px] flex flex-col justify-between shadow-gray-400 bg-white rounded-md">
      <div className="grid grid-cols-12 h-full rounded-md">
        <div className="col-span-4 bg-[#F8FAFC] h-full py-2 px-2 border-r border-[#E2E8F0] rounded-tl-md">
          <div className="w-full ">
            {filterMenu.map((menuitem) => (
              <div
                onClick={() => showItem(menuitem.id)}
                key={menuitem.id}
                className={`mb-2 flex items-center gap-2 rounded-md  h-10 px-2 ${
                  background === menuitem.id ? "bg-white" : "bg-[#ffffff95]"
                } ${
                  background === menuitem.id
                    ? " shadow-[0px_2px_5px_0px]"
                    : null
                }    shadow-[#c2c9d5]  cursor-pointer`}
              >
                <span className="text-[16px]">{menuitem.icon}</span>
                <span className="select-none font-geist font-medium  text-[14px] text-[#334155]">
                  {menuitem.title}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-8 h-full p-4">
          <div>
            {sheduleDate || initial ? <SheduleDate /> : null}
            {people ? (
              <People allData={allData} setAlldata={setAlldata} />
            ) : null}
            {serviceProducts ? (
              <ServicesProducts allData={allData} setAlldata={setAlldata} />
            ) : null}
          </div>
        </div>
      </div>
      <div className="flex justify-end border-t border-[#E2E8F0] h-14 items-center pr-3 rounded-b-md">
        <div className="flex gap-5">
          <div
            onClick={() => reset()}
            className="flex items-center justify-center relative after:content-[''] after:absolute after:w-0 hover:after:w-full hover:after:transition-all hover:after:duration-500  after:rounded-sm after:h-full after:top-0 after:left-0 after:bg-[#e1e1e3] select-none cursor-pointer h-8 w-[132px] bg-[#F4F4F5] rounded-md text-[#0F172A] font-inter font-medium text-[14px] border border-[#E2E8F0]"
          >
            <p className="z-10">Reset to Default</p>
          </div>
          <div className="group hover:after:border hover:after:border-black  relative after:content-[''] after:absolute after:w-0 hover:after:w-full hover:after:transition-all hover:after:duration-500  after:rounded-sm  after:h-full after:top-0 after:left-0 after:bg-white flex items-center justify-center select-none cursor-pointer h-8 w-[63px] bg-[#0F172A] rounded-md ">
            <p className="z-10 font-inter font-medium text-[14px] text-[#FFFFFF] group-hover:text-black">
              Apply
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddFilter;
