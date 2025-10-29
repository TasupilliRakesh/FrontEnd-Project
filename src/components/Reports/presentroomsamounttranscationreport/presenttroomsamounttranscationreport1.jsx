import React from "react";
import Dashboard from "../../dashboard/Dashboard";

//import AdvancePage   from   "./AdvancePage";
import Sidebar from "../../sidebar/Sidebar";
import { useSelector } from "react-redux";
import Presentroomstranscationreport from "./presentroomstranscationreport";
const Presentroomstranscationreport1 = () => {
  const { timelineHeight } = useSelector(
    (states) => states.rootReducer.dashboardReducer
  ); 
  return ( 
    <div > 
      <Dashboard   />  
      <div className="flex   " style={{ height: timelineHeight }}>
        <Sidebar   />  
        <div className="overflow-x-auto w-full   justify-center ">
          <Presentroomstranscationreport />
        </div>
      </div>
    </div>
  );
};
export default Presentroomstranscationreport1;
