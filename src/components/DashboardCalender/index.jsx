import React, { useLayoutEffect, useRef, useState } from "react";
import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import Timeline from "./Timeline";

const DashboardCalender = () => {
  const dashBoardRef = useRef(null);
  const [timelineHeight, setTimelineHeight] = useState("100vh");

  useLayoutEffect(() => {
    if (dashBoardRef.current) {
      const dashboardHeight = dashBoardRef.current.offsetHeight;
      setTimelineHeight(`calc(100vh - ${dashboardHeight}px)`);
    }
  }, []);

  return (
    <div className="max-h-screen flex flex-col">
      <div ref={dashBoardRef}>
        <Dashboard />
      </div>
      <div className="flex">
        <div className="border-r border-r-[#999999] border-solid shrink-0">
          <Sidebar isHidden={true} />
        </div>
        <Timeline timelineHeight={timelineHeight} />
      </div>
    </div>
  );
};

export default DashboardCalender;
