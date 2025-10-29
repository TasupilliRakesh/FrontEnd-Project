import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Customerhistory from "./Customerhistory"
import { useSelector } from "react-redux";

const Customerhistory1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full bg-[#38373D] py-8"
          style={{ height: timelineHeight }}
        >
          <Customerhistory />
        </div>
      </div>
    </div>
  );
};

export default Customerhistory1;
