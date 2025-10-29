import React from "react"; 
import Dashboard from "../../dashboard/Dashboard"; 
 
//import AdvancePage   from   "./AdvancePage";
import Sidebar from "../../sidebar/Sidebar";
import { useSelector } from "react-redux";
import AdvanceReciepts from "./advanceReciepts";
const AdvanceReciepts1 =() =>{ 
  const {timelineHeight   }=useSelector ( 
    (states )=>states .rootReducer   .dashboardReducer 
  ); 
  return ( 
    <div > 
      <Dashboard /> 
      <div className ="flex   " style={{ height: timelineHeight }}> 
        <Sidebar   />
        <div className="overflow-x-auto w-full   justify-center ">
          <AdvanceReciepts />
        </div>
      </div>
    </div>
  ); 
}; 
export default AdvanceReciepts1 ; 