import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Checkinupdate from "./Checkinupdate";
import { useSelector } from "react-redux";

const Checkinupdate1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full py-8 overflow-y-auto bg-[#38373D]"
          style={{ height: timelineHeight }}
        >
          <Checkinupdate />
        </div>
      </div>
    </div>
  );
};

export default Checkinupdate1;
