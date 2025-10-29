import React, { useRef } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import AdditionalService from "./AdditionalService";
import { useSelector } from "react-redux";

const AdditionalService1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
    const additionalContainerRef = useRef(null);
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full bg-[#38373D] py-8"
          style={{ height: timelineHeight }}
          ref={additionalContainerRef}
        >
          <AdditionalService additionalContainerRef={additionalContainerRef}/>
        </div>
      </div>
    </div>
  );
};

export default AdditionalService1;
