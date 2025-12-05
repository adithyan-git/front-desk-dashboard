import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Waitlist from "../components/Waitlist";
import MyContext from "../myContext";
import values from "../editDetails";
const Dashboard = () => {
  const [width, setWidth] = useState(false);
  const [resetValue, setResetValue] = useState(values);
  const [initialValue, setInitialValue] = useState(values);
  return (
    <div className="bg-[#F8FAFC] h-dvh]">
      <div className="flex h-dvh">
        <div
          className={`${
            width ? " w-fit " : "w-[17%]"
          } max-xl:w-fit  transition-all duration-1000 ease-in-out`}
        >
          <Sidebar setWidth={setWidth} />
        </div>
        <div className={` ${width ? "w-full" : "  w-[83%] "} max-xl:w-full  `}>
          <MyContext.Provider
            value={{ initialValue, resetValue, setInitialValue }}
          >
            <Waitlist width={width} />
          </MyContext.Provider>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
