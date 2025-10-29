import React, { useLayoutEffect, useRef, useState } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Timeline from "./Timeline";
import NewReservationPage from "./NewReservationPage";
import { useSelector } from "react-redux";

const Reservation = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );

  return (
    <div className="max-h-screen flex flex-col">
      <Dashboard />
      <div className="flex">
        <Sidebar />
        {/* <div className="flex">
          <Timeline timelineHeight={timelineHeight} /> */}
        {/* <div className="bg-gray-400 flex justify-content-center align-items-center"></div> */}
        {/* </div> */}
        <div
          className="overflow-y-auto bg-[#38373D]"
          style={{ height: timelineHeight }}
        >
          <NewReservationPage />
        </div>
      </div>
    </div>
  );
};

export default Reservation;
