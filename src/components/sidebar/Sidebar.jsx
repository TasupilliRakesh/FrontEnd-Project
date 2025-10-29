import React, { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MdOutlineDashboard } from "react-icons/md";
import { FcDataConfiguration } from "react-icons/fc";
import { GiEntryDoor } from "react-icons/gi";
import { FaChevronLeft, FaChevronDown } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import Timeline from "../RoomBar/Timeline";
import { useDispatch, useSelector } from "react-redux";
import { fetchSidebarType } from "../../redux/reducers/sidebarTypeSlice";
import { getPermissions } from "../../utils/permissions";
import { SlArrowUp } from "react-icons/sl";

const Sidebar = ({ isHidden }) => {
  const [showOptions, setShowOptions] = useState(false);
  const [showOptions1, setShowOptions1] = useState(false);
  const [showOptions2, setShowOptions2] = useState(false);
  const {
    reservationPermissions,
    usersPagePermissions,
    fixTariffPermissions,
    newCompanyPermissions,
  } = getPermissions();

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleconfig = () => {
    navigate("/rooms");
  };
  const handleadvance = () => {
    navigate("/advancepage");
  };
  const handlelist = () => {
    navigate("/list");
  };
  const handleadduser = () => {
    if (usersPagePermissions.addPermission) {
      navigate("/adduser");
    } else {
      alert(`Your current role doesn't have permission to add a user!`);
    }
  };
  const handlereservationupdate = () => {
    navigate("/reservationupdate");
  };
  const handlereservation = () => {
    navigate("/reservation");
  };
  const handlecheckin = () => {
    navigate("/checkin");
  };
  const handleadditionalservice = () => {
    navigate("/additionalservice");
  };
  const handlenewcompany = () => {
    navigate("/newcompany");
  };
  const handlefixtariff = () => {
    navigate("/fixtarrif");
  };
  const handleaddroom = () => {
    navigate("/addroom");
  };
  const handleroomlist = () => {
    navigate("/roomlist");
  };
  const handleuserlist = () => {
    if (usersPagePermissions.listPermission) {
      navigate("/userlist");
    } else {
      alert(`Your current role doesn't have permission to view user list!`);
    }
  };
  const handlereservationlist = () => {
    if (reservationPermissions.listPermission) {
      navigate("/reservationlist");
    } else {
      alert(
        "Your current role doesn't have permission to view the reservation details!"
      );
    }
  };
  const handleDashboardCalender = () => {
    navigate("/dashboardCalender");
  };
  const handlecheckinupdate = () => {
    navigate("/checkinupdate1");
  };

  const handleAssignRole = () => {
    navigate("/assignRole");
  };

  const { timelineHeight } = useSelector(
    (state) => state.rootReducer.dashboardReducer
  );

  const { fetchData } = useSelector(
    (state) => state.rootReducer.sidebarTypeReducer
  );
  const { fetchGetallsidebarTypeData, getallsidebarTypeDataFetchStatus } =
    fetchData;
  useEffect(() => {
    getData1();
  }, [dispatch]);

  const getData1 = () => {
    dispatch(fetchSidebarType());
  };

  const handleReservationUpdate = () => {
    navigate("/reservationupdate");
  };

  const handlecheckout = () => {
    navigate("/checkout");
  };

  const handleLatestNewCompanyPage = () => {
    navigate("/latestnewcompany");
  };

  const handleRoomShift = () => {
    navigate("/roomshift");
  };

  const handleRoomMaintenance = () => {
    navigate("/updateroom");
  };

  const handleRoomAvailability = () => {
    navigate("/roomAvailability");
  };

  const handleAdditionalReceipts = () => {
    navigate("/additionalReceipts");
  };
  const handleAdvanceReceipts = () => {
    navigate("/advanceReceipts");
  };
  const handleTransactionReports = () => {
    navigate("/TranscationReport");
  };
  const handlePresentRooms = () => {
    navigate("/Presentroomsamounttranscationreport");
  };
  const handleReservationReports = () => {
    navigate("/reservationreport");
  };

  const handleTrashBin = () => {
    navigate("/trash-bin");
  };

  const colorData = JSON.parse(localStorage.getItem("loginData"));
  // const dashboardTheme =
  // fetchRegistrationTypeData?.[0]?.dashboardTheme || "#1E2D2B";
  const dashboardTheme = colorData?.dashboardTheme || "#1E2D2B";

  const handleRoleList = () => {
    navigate("/roleList");
  };

  return (
    <div className="flex text-white shrink-0">
      {/* <div
        className={`hidden md:block bg-[#1E2D2B] shrink-0 overflow-y-auto`}
        style={{ height: timelineHeight }}
      > */}
      <div
        className={`hidden md:block  shrink-0 overflow-y-auto`}
        style={{ height: timelineHeight, backgroundColor: dashboardTheme }}
      >
        <div className="flex items-center justify-center mt-[2px]">
          <button className="lg:h-[30px] bg-[#05B4D4D6] text-white w-full">
            ADMIN
          </button>
        </div>
        <div className="p-2 flex flex-col gap-2 text-xs md:text-sm">
          <div className="w-full text-white rounded-md">
            <div
              onClick={() => setShowOptions(!showOptions)}
              className="flex w-fit  pt-2 justify-center items-center cursor-pointer"
            >
              <MdOutlineDashboard />
              <span className="ml-1" onClick={handleDashboardCalender}>
                Dashboard
              </span>
              {showOptions ? (
                <SlArrowUp className="ml-2" />
              ) : (
                <FaChevronDown className="ml-2" />
              )}
            </div>

            {showOptions && (
              <ul
                style={{ backgroundColor: dashboardTheme }}
                className="px-4 py-2 space-y-2 text-sm"
              >
                <div className="flex flex-col gap-2 items-start">
                  <button className="ml-1" onClick={handleAdditionalReceipts}>
                    Additional Receipts
                  </button>
                  <button className="ml-1" onClick={handleAdvanceReceipts}>
                    Advance Receipts
                  </button>
                  <button className="ml-1" onClick={handleTransactionReports}>
                    Transaction Reports
                  </button>
                  <button className="ml-1" onClick={handlePresentRooms}>
                    Present Rooms Transaction
                  </button>
                  <button className="ml-1" onClick={handleReservationReports}>
                    Restaurant Reports
                  </button>
                </div>
                <hr />
                <h1 className="text-gray-400 text-center">TODAY'S STATUS</h1>
                <li className="flex justify-between">
                  <p>Check-in</p>
                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY'S STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY'S STATUS"]
                      )
                        .filter(([key]) => key === "CHECK-IN")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>

                  {/* <p>12</p> */}
                </li>
                <li className="flex justify-between">
                  <p>Continue</p>
                  {/* <p>3</p> */}
                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY'S STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY'S STATUS"]
                      )
                        .filter(([key]) => key === "CONTINUE")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>
                </li>
                <li className="flex justify-between">
                  <p>Dayuse Check-in</p>
                  {/* <p>1</p> */}

                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY'S STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY'S STATUS"]
                      )
                        .filter(([key]) => key === "DAYUSE CHECK-IN")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>
                </li>
                <li className="flex justify-between">
                  <p>Dayuse Check-out</p>
                  {/* <p>1</p> */}
                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY'S STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY'S STATUS"]
                      )
                        .filter(([key]) => key === "DAYUSE CHECK-OUT")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>
                </li>
                <li className="flex justify-between">
                  <p>Check-out</p>
                  {/* <p>14</p> */}
                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY'S STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY'S STATUS"]
                      )
                        .filter(([key]) => key === "CHECK-OUT")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>
                </li>
                <hr />
                <h1 className="text-gray-400 text-center">TODAY ROOM STATUS</h1>
                <li className="flex justify-between">
                  <p>Occupied</p>
                  {/* <p>12</p> */}
                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY ROOM STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY ROOM STATUS"]
                      )
                        .filter(([key]) => key === "OCCUPIED")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>
                </li>
                <li className="flex justify-between">
                  <p>Available</p>
                  {/* <p>10</p> */}
                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY ROOM STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY ROOM STATUS"]
                      )
                        .filter(([key]) => key === "AVAILABLE")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>
                </li>
                <li className="flex justify-between">
                  <p>Maintenance</p>
                  {/* <p>2</p> */}
                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY ROOM STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY ROOM STATUS"]
                      )
                        .filter(([key]) => key === "MAINTENANCE")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>
                </li>
                <li className="flex justify-between">
                  <p>Not Ready</p>
                  {/* <p>4</p> */}
                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY ROOM STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY ROOM STATUS"]
                      )
                        .filter(([key]) => key === "NOT READY")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>
                </li>
                <li className="flex justify-between">
                  <p>Block</p>
                  {/* <p>0</p> */}
                  <p>
                    {fetchGetallsidebarTypeData?.["TODAY ROOM STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY ROOM STATUS"]
                      )
                        .filter(([key]) => key === "BLOCK")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}
                  </p>
                </li>
              </ul>
            )}
          </div>
          <div className="w-full text-white rounded-md">
            <div
              onClick={() => setShowOptions1(!showOptions1)}
              className="flex w-fit cursor-pointer  sm:w-[130px] lg:w-[130px] justify-between items-center"
            >
              <div className="flex justify-center items-center">
                <FaUser />
                <span className="ml-1">Users</span>
              </div>
              {showOptions1 ? (
                <SlArrowUp className="ml-2" />
              ) : (
                <FaChevronDown className="ml-2" />
              )}
            </div>

            {showOptions1 && (
              <ul
                style={{ backgroundColor: dashboardTheme }}
                className=" px-4 py-2 space-y-2 text- cursor-pointer"
              >
                <li onClick={handleadduser}>Add User</li>
                {/* hover:underline cursor-pointer */}
                <li onClick={handleuserlist}>User List</li>
                <li onClick={handleAssignRole}>Role Permission</li>
                <li onClick={handleRoleList}>Role List</li>
              </ul>
            )}
          </div>
          {/* <div className="w-full text-white rounded-md cursor-pointer">
            <div
              onClick={() => setShowOptions2(!showOptions2)}
              className="flex w-fit  sm:w-[130px] lg:w-[130px] justify-between items-center"
            >
              <div className="flex justify-center items-center">
                <GiEntryDoor />
                <span className="ml-1">Room</span>
              </div>
              {showOptions2 ? (
                <FaChevronDown className="ml-2" />
              ) : (
                <FaChevronLeft className="ml-2" />
              )}
            </div>

            {showOptions2 && (
              <ul className="bg-[#1E2D2B] px-4 py-2 space-y-2 text-sm">
                <li onClick={handleaddroom}>Add Room</li>
                <li onClick={handleroomlist}>Room List</li>
                <li>Room Settings</li>
              </ul>
            )}
          </div> */}
          <div className="flex items-center" onClick={handleconfig}>
            <FcDataConfiguration />
            <button className="ml-1" id="configuration">
              Configuration
            </button>
          </div>
          <div className="flex flex-col items-start gap-2">
            {/* <FcDataConfiguration /> */}
            {/* <button className="ml-1" onClick={handleadvance}>
              Advance
            </button> */}

            {/* <FcDataConfiguration /> */}
            {/* <button className="font-semibold ml-1" onClick={handlelist}>
              Fix Tariff List
            </button> */}
            {/* <FcDataConfiguration /> */}
            {/* <button
              className="font-semibold ml-1 text-start"
              onClick={handlereservationupdate}
            >
              Reservation Update
            </button> */}

            {/* <FcDataConfiguration /> */}
            {/* <button className="ml-1" onClick={handlereservation}>
              Reservation
            </button> */}

            {/* <FcDataConfiguration /> */}
            {/* <button className="ml-1" onClick={handlecheckin}>
              Check In
            </button> */}

            {/* <button className="ml-1" onClick={handlecheckinupdate}>
              Check In Update
            </button> */}

            {/* <button className="ml-1" onClick={handlecheckout}>
              Check Out
            </button> */}

            {/* <FcDataConfiguration /> */}
            {/* <button className="ml-1" onClick={handleadditionalservice}>
              Additional Service
            </button> */}
            {(newCompanyPermissions?.addPermission ||
              newCompanyPermissions?.listPermission) && (
              <button className="ml-1" onClick={handlenewcompany}>
                New Company
              </button>
            )}
            {(fixTariffPermissions?.addPermission ||
              fixTariffPermissions?.listPermission) && (
              <button className="ml-1" onClick={handlefixtariff}>
                Fix Tariff
              </button>
            )}

            <button className="ml-1" onClick={handlereservationlist}>
              Reservation List
            </button>
            {/* <button className="ml-1" onClick={handleReservationUpdate}>
              Reservation Update
            </button> */}
            {/* <button className="ml-1" onClick={handleDashboardCalender}>
              Dashboard Calender
            </button> */}
            {/* <button className="ml-1" onClick={handleLatestNewCompanyPage}>
              Latest New Company
            </button> */}
            {/* <button className="ml-1" onClick={handleRoomShift}>
              Room Shift
            </button> */}
            {/* <button className="ml-1" onClick={handleRoomMaintenance}>
              Room Maintenance
            </button> */}
            <button className="ml-1" onClick={handleRoomAvailability}>
              Room Availability
            </button>
            {/* <button className="ml-1" onClick={handleAssignRole}>
              Assign Role
            </button> */}
            <button className="ml-1" onClick={handleTrashBin}>
              Trash Bin
            </button>
          </div>
        </div>
      </div>
      <div className={isHidden ? "hidden" : "visible"}>
        <Timeline timelineHeight={timelineHeight} />
      </div>
    </div>
  );
};

export default Sidebar;
