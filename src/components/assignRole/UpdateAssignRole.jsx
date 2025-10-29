import { useEffect, useState } from "react";
import { putRoleData } from "../../redux/reducers/assignRoleSlice";
import { useDispatch, useSelector } from "react-redux";
import { resetAssignRoleReducer } from "../../redux/reducers/assignRoleSlice";
import statusCodes from "../../utils/statusCodes";
import { useLocation } from "react-router-dom";

export default function UpdateAssignRole() {
  const dispatch = useDispatch();
  const location = useLocation();
  const roleData = location.state;
  let newStructure = [];
  const { permissions, roleName, description } = roleData;
  permissions.forEach((item) => {
    newStructure[`${item.moduleName.toLowerCase()}`] = { ...item };
  });
  const { assignRolePutData, assignRolePutStatus, assignRolePutError } =
    useSelector((state) => state.rootReducer.assignRoleReducer.putData);
  useEffect(() => {
    if (assignRolePutStatus === statusCodes.SUCCESS) {
      alert("Data Updated Successfully!");
    }
    if (assignRolePutStatus === statusCodes.ERROR) {
      alert(assignRolePutError);
    }
    return () => {
      dispatch(resetAssignRoleReducer());
    };
  }, [assignRolePutStatus]);

  const [formData, setFormData] = useState({
    roleName: roleName,
    description: roleData.description,
    reservation: {
      addPermission: newStructure.reservation.addPermission,
      listPermission: newStructure.reservation.listPermission,
      editPermission: newStructure.reservation.editPermission,
      deletePermission: newStructure.reservation.deletePermission,
    },
    checkin: {
      addPermission: newStructure.checkin.addPermission,
      listPermission: newStructure.checkin.listPermission,
      editPermission: newStructure.checkin.editPermission,
      deletePermission: newStructure.checkin.deletePermission,
    },
    checkout: {
      addPermission: newStructure.checkout.addPermission,
      listPermission: newStructure.checkout.listPermission,
      editPermission: newStructure.checkout.editPermission,
      deletePermission: newStructure.checkout.deletePermission,
    },
    additionalServices: {
      addPermission: newStructure.additionalservices.addPermission,
      listPermission: newStructure.additionalservices.listPermission,
      editPermission: newStructure.additionalservices.editPermission,
      deletePermission: newStructure.additionalservices.deletePermission,
    },
    restaurantServices: {
      addPermission: newStructure.restaurantservices.addPermission,
      listPermission: newStructure.restaurantservices.listPermission,
      editPermission: newStructure.restaurantservices.editPermission,
      deletePermission: newStructure.restaurantservices.deletePermission,
    },
    usersPage: {
      addPermission: newStructure.userspage.addPermission,
      listPermission: newStructure.userspage.listPermission,
      editPermission: newStructure.userspage.editPermission,
      deletePermission: newStructure.userspage.deletePermission,
    },
    advancePage: {
      addPermission: newStructure.advance.addPermission,
      listPermission: newStructure.advance.listPermission,
      editPermission: newStructure.advance.editPermission,
      deletePermission: newStructure.advance.deletePermission,
    },
    companyPage: {
      addPermission: newStructure.newcompany.addPermission,
      listPermission: newStructure.newcompany.listPermission,
      editPermission: newStructure.newcompany.editPermission,
      deletePermission: newStructure.newcompany.deletePermission,
    },
    fixTariffPage: {
      addPermission: newStructure.fixtariff.addPermission,
      listPermission: newStructure.fixtariff.listPermission,
      editPermission: newStructure.fixtariff.editPermission,
      deletePermission: newStructure.fixtariff.deletePermission,
    },
    otherPermissions: {
      noShow: newStructure.other.noShowPermission,
      deleteReservation: newStructure.other.deletePermission,
      roomShiftPermission: newStructure.other.roomShiftPermission,
      updateMaintenance: newStructure.other.updateMaintenance,
      setRoomStatus: newStructure.other.setRoomStatus,
      rollBackCheckinToReservation:
        newStructure.other.rollBackCheckinToReservation,
      rollBackCheckoutToCheckin:
        newStructure.other.rollBackCheckoutToCheckin,
    },
  });

  //* advance, new company, fix tariff, alter room shift name

  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const submitForm = (e) => {
    e.preventDefault();
    const submitJSON = {
      id: roleData.id,
      roleName: formData.roleName,
      description: formData.description,
      permissions: [
        {
          moduleName: "reservation",
          ...formData.reservation,
        },
        {
          moduleName: "checkin",
          ...formData.checkin,
        },
        {
          moduleName: "checkout",
          ...formData.checkout,
        },
        {
          moduleName: "additionalServices",
          ...formData.additionalServices,
        },
        {
          moduleName: "restaurantServices",
          ...formData.restaurantServices,
        },
        {
          moduleName: "usersPage",
          ...formData.usersPage,
        },
        {
          moduleName: "advance",
          ...formData.advancePage,
        },
        {
          moduleName: "fixTariff",
          ...formData.fixTariffPage,
        },
        { moduleName: "newCompany", ...formData.companyPage },
        {
          moduleName: "other",
          ...formData.otherPermissions,
        },
      ],
    };
    const confirmStatus = confirm("Do you want to update the role details?");
    if (confirmStatus) {
      dispatch(putRoleData(submitJSON));
    }
  };

  return (
    <form onSubmit={submitForm}>
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6 ">
        Update <span className="text-red-500 ">Assign Role</span>
      </h1>
      <div className="sm:flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-6 w-fit">
        <h1
          onChange={handleChange}
          className="w-[125px] sm:w-[141px] lg:w-[153px] text-[13px] sm:text-[15.1px] lg:text-[17.1px] font-semibold"
        >
          Role Name <span className="text-red-500">*</span>
        </h1>
        <select
          name="roleName"
          onChange={handleChange}
          value={formData.roleName}
          className="outline-none border-2 border-gray-300 px-3 py-2 w-[150px] sm:w-[250px] lg:w-[450px]"
        >
          <option value="">--Select a Role--</option>
          <option value="ROLE_ADMIN">Admin</option>
          <option value="FRONTDESK">Frontdesk</option>
          <option value="SUPER_ADMIN">Super Admin</option>
          <option value="Manager">Manager</option>
          <option value="User">User</option>
        </select>
        {/* <input
          name="roleName"
          value={formData.roleName}
          onChange={handleChange}
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[150px] sm:w-[250px] lg:w-[450px]"
        /> */}
      </div>
      <div className="sm:flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-6 w-fit ">
        <h1 className="w-[125px] sm:w-[141px] lg:w-[153px] text-[13px] sm:text-[15.1px] lg:text-[17.1px] font-semibold">
          Description
        </h1>
        <input
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[150px] sm:w-[250px] lg:w-[450px] mb-4 "
        />
      </div>
      <div className="pt-1 p-4 w-full flex flex-col gap-4 items-center justify-center m-auto">
        <div className="w-full sm:w-[79%] lg:w-[100%] sm:overflow-x-auto overflow-x-auto lg:overflow-x-auto">
          <div className="min-w-[600px] max-w-[700px] m-auto   ">
            <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                  SL
                </span>
              </div>
              <div className="w-[22%] sm:w-[9%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Menu Title
              </div>
              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-1 w-[22%] sm:w-[22%] lg:w-[22%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                  Can Create
                </span>
              </div>
              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]">
                  Can Read
                </span>
              </div>
              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                <input type="checkbox" />
                <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Edit
                </span>
              </div>
              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                  Can Delete
                </span>
              </div>
            </div>
            <div className="flex flex-col gap-1 bg-white border-2 border-gray-300 overflow-y-auto  w-full   sm:w-full   lg:w-full   rounded-xl shadow-md mt-4   ">
              <div className="flex  my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    1
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Reservation
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    name="reservation.addPermission"
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        reservation: {
                          ...prev.reservation,
                          addPermission: e.target.checked,
                        },
                      }));
                    }}
                    checked={formData.reservation.addPermission}
                  />
                </div>

                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    name="reservation[listPermission]"
                    checked={formData.reservation.listPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        reservation: {
                          ...prev.reservation,
                          listPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    name="reservation[editPermission]"
                    checked={formData.reservation.editPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        reservation: {
                          ...prev.reservation,
                          editPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    name="reservation[deletePermission]"
                    checked={formData.reservation.deletePermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        reservation: {
                          ...prev.reservation,
                          deletePermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex  my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    2
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Checkin
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        checkin: {
                          ...prev.checkin,
                          addPermission: e.target.checked,
                        },
                      }));
                    }}
                    checked={formData.checkin.addPermission}
                  />
                </div>

                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.checkin.listPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        checkin: {
                          ...prev.checkin,
                          listPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.checkin.editPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        checkin: {
                          ...prev.checkin,
                          editPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.checkin.deletePermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        checkin: {
                          ...prev.checkin,
                          deletePermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex  my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    3
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Checkout
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        checkout: {
                          ...prev.checkout,
                          addPermission: e.target.checked,
                        },
                      }));
                    }}
                    checked={formData.checkout.addPermission}
                  />
                </div>

                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.checkout.listPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        checkout: {
                          ...prev.checkout,
                          listPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.checkout.editPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        checkout: {
                          ...prev.checkout,
                          editPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.checkout.deletePermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        checkout: {
                          ...prev.checkout,
                          deletePermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex  my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    4
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Additional Services
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        additionalServices: {
                          ...prev.additionalServices,
                          addPermission: e.target.checked,
                        },
                      }));
                    }}
                    checked={formData.additionalServices.addPermission}
                  />
                </div>

                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.additionalServices.listPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        additionalServices: {
                          ...prev.additionalServices,
                          listPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.additionalServices.editPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        additionalServices: {
                          ...prev.additionalServices,
                          editPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.additionalServices.deletePermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        additionalServices: {
                          ...prev.additionalServices,
                          deletePermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex  my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    5
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Restaurant Services
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        restaurantServices: {
                          ...prev.restaurantServices,
                          addPermission: e.target.checked,
                        },
                      }));
                    }}
                    checked={formData.restaurantServices.addPermission}
                  />
                </div>

                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.restaurantServices.listPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        restaurantServices: {
                          ...prev.restaurantServices,
                          listPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.restaurantServices.editPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        restaurantServices: {
                          ...prev.restaurantServices,
                          editPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.restaurantServices.deletePermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        restaurantServices: {
                          ...prev.restaurantServices,
                          deletePermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex  my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    6
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Users Page
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        usersPage: {
                          ...prev.usersPage,
                          addPermission: e.target.checked,
                        },
                      }));
                    }}
                    checked={formData.usersPage.addPermission}
                  />
                </div>

                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.usersPage.listPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        usersPage: {
                          ...prev.usersPage,
                          listPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.usersPage.editPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        usersPage: {
                          ...prev.usersPage,
                          editPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.usersPage.deletePermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        usersPage: {
                          ...prev.usersPage,
                          deletePermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex  my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    7
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Advance Page
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        advancePage: {
                          ...prev.advancePage,
                          advancePage: e.target.checked,
                        },
                      }));
                    }}
                    checked={formData.advancePage.addPermission}
                  />
                </div>

                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.advancePage.listPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        advancePage: {
                          ...prev.advancePage,
                          listPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.advancePage.editPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        advancePage: {
                          ...prev.advancePage,
                          editPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.advancePage.deletePermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        advancePage: {
                          ...prev.advancePage,
                          deletePermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex  my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                    8
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Company
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        companyPage: {
                          ...prev.companyPage,
                          companyPage: e.target.checked,
                        },
                      }));
                    }}
                    checked={formData.companyPage.addPermission}
                  />
                </div>

                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.companyPage.listPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        companyPage: {
                          ...prev.companyPage,
                          listPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.companyPage.editPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        companyPage: {
                          ...prev.companyPage,
                          editPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.companyPage.deletePermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        companyPage: {
                          ...prev.companyPage,
                          deletePermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex  my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    9
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Fix Tariff
                </div>
                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        fixTariffPage: {
                          ...prev.fixTariffPage,
                          addPermission: e.target.checked,
                        },
                      }));
                    }}
                    checked={formData.fixTariffPage.addPermission}
                  />
                </div>

                <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.fixTariffPage.listPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        fixTariffPage: {
                          ...prev.fixTariffPage,
                          listPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.fixTariffPage.editPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        fixTariffPage: {
                          ...prev.fixTariffPage,
                          editPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.fixTariffPage.deletePermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        fixTariffPage: {
                          ...prev.fixTariffPage,
                          deletePermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              {/* {Array.isArray(modules) &&
                modules.map((N, i) => (
                  <div className="flex  my-1 ">
                    <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                      <input type="checkbox" />
                      <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                        {i + 1}
                      </span>
                    </div>
                    <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                      {N}
                    </div>
                    <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                      <input
                        type="checkbox"
                        name="reservation.addPermission"
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            reservation: {
                              ...prev.reservation,
                              addPermission: e.target.checked,
                            },
                          }));
                        }}
                        value={formData.reservation.addPermission}
                      />
                    </div>

                    <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                      <input
                        type="checkbox"
                        name="reservation[listPermission]"
                        value={formData.reservation.listPermission}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            reservation: {
                              ...prev.reservation,
                              listPermission: e.target.checked,
                            },
                          }));
                        }}
                      />
                    </div>

                    <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                      <input
                        type="checkbox"
                        name="reservation[editPermission]"
                        value={formData.reservation.editPermission}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            reservation: {
                              ...prev.reservation,
                              editPermission: e.target.checked,
                            },
                          }));
                        }}
                      />
                    </div>
                    <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                      <input
                        type="checkbox"
                        name="reservation[deletePermission]"
                        value={formData.reservation.deletePermission}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            reservation: {
                              ...prev.reservation,
                              deletePermission: e.target.checked,
                            },
                          }));
                        }}
                      />
                    </div>
                  </div>
                ))} */}
            </div>
          </div>
        </div>
      </div>
      <h1 className="text-xl   sm:text-2xl lg:text-3xl   font-bold   text-center   mb-2 ">
        Other Permissions
      </h1>
      {/* <table>
        <thead className="bg-blue-200 border border-black rounded-md">
          <tr>
            <th>SL</th>
            <th>Title</th>
            <th>Can do</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1</td>
            <td>No Show</td>
            <td>Can do</td>
          </tr>
        </tbody>
      </table> */}
      <div className="pt-1 p-4 w-full flex flex-col gap-4 items-center m-auto">
        <div className="w-full sm:w-[79%] lg:w-[100%] sm:overflow-x-auto overflow-x-auto lg:overflow-x-auto">
          <div className="w-[500px] px-10 m-auto">
            <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]">
                  SL
                </span>
              </div>
              <div className="w-[22%] sm:w-[9%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Menu Title
              </div>
              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-1 w-[22%] sm:w-[22%] lg:w-[22%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                  Can Do
                </span>
              </div>
            </div>
            <div className="flex flex-col justify-between gap-2 bg-white border-2 border-gray-300 overflow-y-auto w-full sm:w-full lg:w-full rounded-xl shadow-md mt-4">
              <div className="flex justify-between my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    1
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  No Show
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.otherPermissions.noShow}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        otherPermissions: {
                          ...prev.otherPermissions,
                          noShow: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-between my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    2
                  </span>
                </div>
                <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Delete
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.otherPermissions.deleteReservation}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        otherPermissions: {
                          ...prev.otherPermissions,
                          deleteReservation: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-between my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    3
                  </span>
                </div>
                <div className=" text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Room Shift
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.otherPermissions.roomShiftPermission}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        otherPermissions: {
                          ...prev.otherPermissions,
                          roomShiftPermission: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-between my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    4
                  </span>
                </div>
                <div className=" text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Update Maintenance
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.otherPermissions.updateMaintenance}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        otherPermissions: {
                          ...prev.otherPermissions,
                          updateMaintenance: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-between my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    5
                  </span>
                </div>
                <div className=" text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Set Room Status
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={formData.otherPermissions.setRoomStatus}
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        otherPermissions: {
                          ...prev.otherPermissions,
                          setRoomStatus: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
              <div className="flex justify-between my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    6
                  </span>
                </div>
                <div className=" text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  Rollback checkin to reservation
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={
                      formData.otherPermissions.rollBackCheckinToReservation
                    }
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        otherPermissions: {
                          ...prev.otherPermissions,
                          rollBackCheckinToReservation: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
               <div className="flex justify-between my-1 ">
                <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                  <input type="checkbox" />
                  <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                    7
                  </span>
                </div>
                <div className=" text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  RollBack Checkout to Checkin
                </div>

                <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                  <input
                    type="checkbox"
                    checked={
                      formData.otherPermissions.rollBackCheckoutToCheckin
                    }
                    onChange={(e) => {
                      setFormData((prev) => ({
                        ...prev,
                        otherPermissions: {
                          ...prev.otherPermissions,
                          rollBackCheckoutToCheckin: e.target.checked,
                        },
                      }));
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* <h1 className="text-xl   sm:text-2xl lg:text-3xl   font-bold   text-center   mb-2 ">
        House <span className="text-red-500 ">Keeping </span>
      </h1>

      <div className="pt-1 p-4 w-full flex flex-col gap-4 items-center justify-center m-auto   ">
        <div className="w-full sm:w-[79%] lg:w-[100%] sm:overflow-x-auto overflow-x-auto lg:overflow-x-auto">
          <div className="min-w-[600px] max-w-[700px] m-auto   ">
            <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                  SL
                </span>
              </div>
              <div className="w-[22%] sm:w-[9%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Menu Title
              </div>
              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-1 w-[22%] sm:w-[22%] lg:w-[22%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                  Can Create
                </span>
              </div>

              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                  Can Read
                </span>
              </div>

              <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                <input type="checkbox" />
                <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                  Can Delete
                </span>
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 overflow-y-auto h-[190px] sm:h-[190px] lg:h-[190px] w-full   sm:w-full   lg:w-full   rounded-xl shadow-md mt-4   ">
              {Array.isArray(housekeeping) &&
                housekeeping.map((N, i) => (
                  <div className="flex  my-1 ">
                    <div className="flex justify-center items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                      <input type="checkbox" />
                      <span className="text-[11px]   sm:text-[13.9px]   lg:text-[13.7px]   ">
                        {i + 1}
                      </span>
                    </div>
                    <div className="w-[22%] sm:w-[18%] lg:w-[18%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                      {N}
                    </div>
                    <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                      <input type="checkbox" />
                    </div>

                    <div className="flex justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                      <input type="checkbox" />
                    </div>

                    <div className="flex   justify-center  items-center gap-3 sm:gap-1 lg:gap-2 w-[22%] sm:w-[22%] lg:w-[22%]">
                      <input type="checkbox" />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div> */}
      <div className="flex flex-row justify-center">
        <button
          type="submit"
          className="bg-red-500 text-white rounded-md px-5 effect-btn border border-black"
          onSubmit={submitForm}
        >
          Update
        </button>
      </div>
    </form>
  );
}
