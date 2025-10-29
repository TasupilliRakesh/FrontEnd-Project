import Dashboard from "../dashboard/Dashboard";
import Sidebar from "../sidebar/Sidebar";
import { useSelector } from "react-redux";
import RoleList from "./RoleList";

const RoleList1 = () => {
  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );
  return (
    <div>
      <Dashboard />
      <div className="flex">
        <Sidebar />
        <div
          className="overflow-x-auto w-full py-8 bg-[#38373D] flex justify-center"
          style={{ height: timelineHeight }}
        >
          <RoleList />
        </div>
      </div>
    </div>
  );
};

export default RoleList1;
