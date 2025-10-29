import React from "react";
import Dashboard from "../dashboard/Dashboard";

import Sidebar from "../sidebar/Sidebar";
//import AdvancePage from "./AdvancePage";
import { useSelector } from "react-redux";
import Roomavailability from "./roomAvailability";
const RoomAvailability1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex" style={{ height: timelineHeight }}>
        <Sidebar />
        <div className="overflow-x-auto w-full py-8   justify-center ">
          <Roomavailability />
        </div>
      </div>
    </div>
  );
};
export default RoomAvailability1;
