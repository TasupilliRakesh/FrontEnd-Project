import { getPermissions } from "../../utils/permissions";
import {
  getRoleData,
  resetAssignRoleReducer,
} from "../../redux/reducers/assignRoleSlice";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { MdEdit, MdDelete } from "react-icons/md";
import { deleteRoleData } from "../../redux/reducers/assignRoleSlice";
import statusCodes from "../../utils/statusCodes";
import { useNavigate } from "react-router-dom";
import { permissionSetter } from "../DashboardCalender/Timeline";

const RoleList = () => {
  const navigate = useNavigate();
  const allPermissions = getPermissions();
  const { reservationPermissions } = allPermissions;
  const dispatch = useDispatch();
  const { fetchData, deleteData, putData } = useSelector(
    (state) => state.rootReducer.assignRoleReducer
  );
  const { assignRoleFetchData, assignRoleFetchStatus, assignRoleFetchError } =
    fetchData;
  const { assignRolePutStatus } = putData;
  const {
    assignRoleDeleteData,
    assignRoleDeleteStatus,
    assignRoleDeleteError,
  } = deleteData;

  useEffect(() => {
    if (assignRoleFetchStatus === statusCodes.SUCCESS) {
      permissionSetter(assignRoleFetchData);
    }
  }, [assignRoleFetchStatus]);

  const getData = () => {
    dispatch(getRoleData());
  };
  useEffect(() => {
    getData();
  }, []);

  useEffect(() => {
    if (assignRoleDeleteStatus === statusCodes.SUCCESS) {
      alert("Data deleted successfully!");
      getData();
    }
    return () => {
      dispatch(resetAssignRoleReducer());
    };
  }, [assignRoleDeleteStatus]);

  const onDelete = (id) => {
    const didConfirm = confirm("Do you want to delete the role details?");
    if (didConfirm) {
      dispatch(deleteRoleData(id));
    }
  };

  const onEdit = (roleData) => {
    const didConfirm = confirm("Do you want to edit the role data?");
    if (didConfirm) {
      navigate("/updateAssignRole", { state: roleData });
    }
  };

  return (
    <div className="w-[80%] 3xl:w-[37%] bg-[#252525] h-fit">
      <div className="p-2 text-white">
        <div className="sm:flex justify-center items-center">
          <p className="text-white text-center  lg:text-[31px]  font-semibold   py-2  sm:text-[24px] text-[19px]   ">
            Role{" "}
            <span className="text-[#F5002F]  lg:text-[31px]   font-bold  sm:text-[24px] text-[19px]   ">
              List
            </span>
          </p>
        </div>
      </div>
      {Array.isArray(assignRoleFetchData) && assignRoleFetchData.length > 0 ? (
        <div className="p-4 w-full flex flex-col gap-4 items-center">
          <div className="w-full  overflow-x-auto">
            <div>
              <div className="w-fit div-rl bg-[#1E2D2B] text-white rounded-full flex items-center justify-between gap-4 px-1 py-1 sm:py-3 shadow-md">
                <div className=" flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[70px] mr-2">
                  <input type="checkbox" />
                  <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                    SL{" "}
                  </span>
                </div>
                <div className="w-[100px] shrink-0 text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Role Name
                </div>
                {assignRoleFetchData &&
                  Array.isArray(assignRoleFetchData) &&
                  assignRoleFetchData
                    ?.slice(0, 1)
                    ?.map((roleData, roleIndex) => {
                      return (
                        <>
                          {roleData?.permissions?.map((item, permIndex) => {
                            let alteredModuleName;
                            switch (item.moduleName.toLowerCase()) {
                              case "userspage":
                                alteredModuleName = "User";
                                break;
                              case "fixtariff":
                                alteredModuleName = "Tariff";
                                break;
                              case "newcompany":
                                alteredModuleName = "Company";
                                break;
                              default:
                                alteredModuleName = item.moduleName;
                                break;
                            }
                            if (alteredModuleName === "other") {
                              return (
                                <div className="flex gap-4" key={permIndex}>
                                  <div className="w-[200px] text-white text-center text-[13.7px] font-medium">
                                    NO SHOW
                                  </div>
                                  <div className="w-[200px] text-center text-[13.7px] font-medium">
                                    Delete
                                  </div>
                                  <div className="w-[200px] text-center text-[13.7px] font-medium">
                                    Rollback Checkin to Reservation
                                  </div>
                                  <div className="w-[200px] text-center text-[13.7px] font-medium">
                                    Room Shift
                                  </div>
                                  <div className="w-[200px] text-center text-[13.7px] font-medium">
                                    Room Status
                                  </div>
                                  <div className="w-[200px] text-center text-[13.7px] font-medium">
                                    Update Maintenance
                                  </div>
                                </div>
                              );
                            } else {
                              return (
                                <div className="flex gap-4" key={permIndex}>
                                  <div className="w-[200px] text-white text-center text-[13.7px] font-medium">
                                    Add {alteredModuleName}
                                  </div>
                                  <div className="w-[200px] text-center text-[13.7px] font-medium">
                                    List {alteredModuleName}
                                  </div>
                                  <div className="w-[200px] text-center text-[13.7px] font-medium">
                                    Edit {alteredModuleName}
                                  </div>
                                  <div className="w-[200px] text-center text-[13.7px] font-medium">
                                    Delete {alteredModuleName}
                                  </div>
                                </div>
                              );
                            }
                          })}
                        </>
                      );
                    })}

                <div className="w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Action{" "}
                </div>
              </div>
              <div className="w-fit bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[430px] overflow-y-auto">
                {assignRoleFetchData &&
                  Array.isArray(assignRoleFetchData) &&
                  assignRoleFetchData.map((roleData, index) => {
                    return (
                      <div
                        key={roleData.id}
                        className="div-rl flex items-center gap-4 px-1 py-5 border-b last:border-b-0 hover:bg-gray-100 transition"
                      >
                        <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[70px] mr-2">
                          <input type="checkbox" />
                          <span className="lg:text-[13.7px]">{index + 1}</span>
                        </div>
                        <div className="w-[100px] text-center text-[13.7px] font-medium">
                          {roleData.roleName}
                        </div>
                        {roleData?.permissions?.map((item) => {
                          if (item.moduleName === "other") {
                            return (
                              <>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.noShowPermission ? "Yes" : "No"}
                                </div>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.deletePermission ? "Yes" : "No"}
                                </div>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.rollBackCheckinToReservation
                                    ? "Yes"
                                    : "No"}
                                </div>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.roomShiftPermission ? "Yes" : "No"}
                                </div>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.setRoomStatus ? "Yes" : "No"}
                                </div>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.updateMaintenance ? "Yes" : "No"}
                                </div>
                              </>
                            );
                          } else {
                            return (
                              <>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.addPermission ? "Yes" : "No"}
                                </div>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.listPermission ? "Yes" : "No"}
                                </div>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.editPermission ? "Yes" : "No"}
                                </div>
                                <div className="w-[200px] text-center text-[13.7px] font-medium">
                                  {item.deletePermission ? "Yes" : "No"}
                                </div>
                              </>
                            );
                          }
                        })}

                        <div className="w-[100px] flex gap-4 justify-evenly items-center">
                          <MdEdit
                            className="text-[#1E2D2B] cursor-pointer"
                            size={16}
                            onClick={() => onEdit(roleData)}
                          />

                          <MdDelete
                            className="text-[#F5002F] cursor-pointer"
                            size={16}
                            onClick={() => onDelete(roleData.id)}
                          />
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 w-full flex flex-col justify-center gap-4 items-center h-[70vh]">
          <h1 className="text-white">
            Currently, there is no role data available!
          </h1>
        </div>
      )}
    </div>
  );
};

export default RoleList;
