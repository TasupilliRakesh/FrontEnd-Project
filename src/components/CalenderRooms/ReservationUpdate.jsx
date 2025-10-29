import React, { useLayoutEffect, useRef, useState } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Timeline from "./Timeline";
import NewReservationPage from "./NewReservationPage";
import UpdateReservation from "./UpdateReservation";
import { useSelector } from "react-redux";

const ReservationUpdate = () => {
  const dashBoardRef = useRef(null);
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div className="max-h-screen flex flex-col">
      <div ref={dashBoardRef}>
        <Dashboard />
      </div>
      <div className="flex">
        <Sidebar />
        {/* <div className="flex">
          <Timeline timelineHeight={timelineHeight} />
          <div className="bg-gray-400 flex justify-content-center align-items-center"></div>
        </div> */}
        <div
          className="bg-[#38373D] overflow-y-auto"
          style={{ height: timelineHeight }}
        >
          <UpdateReservation />
        </div>
      </div>
    </div>
  );
};

export default ReservationUpdate;
