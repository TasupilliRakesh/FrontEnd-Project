import React from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import RoomFacilities from "./RoomFacilities";
import { useSelector } from "react-redux";

const RoomFinal = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex" style={{ height: timelineHeight }}>
        <Sidebar />
        <div className="overflow-x-auto w-full">
          <RoomFacilities />
        </div>
      </div>
    </div>
  );
};

export default RoomFinal;
