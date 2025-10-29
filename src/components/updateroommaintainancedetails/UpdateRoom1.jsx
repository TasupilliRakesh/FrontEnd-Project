import React, { useRef } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import UpdateRoom from "./UpdateRoom";
import { useSelector } from "react-redux";

const UpdateRoom1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  const updateRoomContainerRef = useRef(null);    
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full bg-[#38373D] py-8"
          style={{ height: timelineHeight }}
          ref={updateRoomContainerRef}
        >
          <UpdateRoom updateRoomContainerRef={updateRoomContainerRef} />
        </div>
      </div>
    </div>
  );
};

export default UpdateRoom1;
