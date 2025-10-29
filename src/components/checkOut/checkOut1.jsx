import React from "react";
import Dashboard from "../dashboard/Dashboard"; 
 
import Sidebar from "../sidebar/Sidebar";
import CheckOut from "./checkOut"; 
import { useSelector } from "react-redux";
 
const CheckOut1 =()=>{ 
  const {timelineHeight   } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar   /> 
        <div 
          className="overflow-x-auto w-full py-8 overflow-y-auto bg-[#38373D]"
          style={{ height: timelineHeight }}
        > 
          <CheckOut /> 
        </div>
      </div>
    </div>
  );
};
 
export default CheckOut1; 
