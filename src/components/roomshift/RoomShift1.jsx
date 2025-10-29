import React, { useRef } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import RoomShift from "./RoomShift"
import { useSelector } from "react-redux";

const RoomShift1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  const roomShiftContainerRef = useRef(null);
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full bg-[#38373D] py-8"
          style={{ height: timelineHeight }}
           ref={roomShiftContainerRef}
        >
          <RoomShift roomShiftContainerRef={roomShiftContainerRef} />
        </div>
      </div>
    </div>
  );
};

export default RoomShift1;
