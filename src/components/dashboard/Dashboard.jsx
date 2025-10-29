import React, { useLayoutEffect } from "react";
import { useState, useEffect, useRef } from "react";
import { FaCamera } from "react-icons/fa";

import {
  setSelectedDate,
  setNoOfDays,
} from "../../redux/reducers/dashboardSlice";
import { useDispatch, useSelector } from "react-redux";
import vacant1 from "../../assets/vacant1.png";
import occupied1 from "../../assets/occupied1.png";
import Reserved1 from "../../assets/Reserved1.png";
import OutOfOrder1 from "../../assets/OutOfOrder1.png";
import profile from "../../assets/profile.png";
import { FaCalendarAlt } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
//import Sidebar   from   "../sidebar/Sidebar";

import { setTimelineHeight } from "../../redux/reducers/dashboardSlice";
import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import "./Dashboard.css";
import { Link, useNavigate } from "react-router-dom";
//Pop over
import { FcDataConfiguration } from "react-icons/fc";
import { MdOutlineDashboard } from "react-icons/md";

import { FaChevronLeft, FaChevronDown } from "react-icons/fa";
import Timeline from "../RoomBar/Timeline";
import { GiEntryDoor } from "react-icons/gi";
import { FaUser } from "react-icons/fa";
import { fetchSidebarType } from "../../redux/reducers/sidebarTypeSlice";
import { fetchRegistrationType } from "../../redux/reducers/registrationTypeSlice";
import {
  postHoteliconType,
  fetchHoteliconType,
} from "../../redux/reducers/hoteliconTypeSlice";
const Dashboard = () => {
  const dispatch = useDispatch();
  const dashBoardRef = useRef(null);
  const fileInputRef = useRef(null);

  const [imageURL, setImageURL] = useState(null);
  const [imageUploaded, setImageUploaded] = useState(false);

  const userData = JSON.parse(localStorage.getItem("registration data"));
  const userData1 = JSON.parse(localStorage.getItem("loginData"));
  // console.log("successs data.....",userData1?.hotelDetails?.dashboardTheme);
  const hotelname = userData1?.hotelName;

  const { fetchData: fetchData4, postData: postData4 } = useSelector(
    (state) => state.rootReducer.hoteliconTypeReducer
  );

  const { fetchhoteliconTypeData, hoteliconTypeDataFetchStatus } = fetchData4;
  const { hoteliconTypeDataPostStatus } = postData4;

  const handleCameraClick = (e) => {
    e.preventDefault();
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        alert("File is too large. Please select an image under 10MB.");
        return;
      }

      const img = new Image();
      const reader = new FileReader();

      reader.onload = (e) => {
        img.src = e.target.result;

        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxWidth = 1000;
          const scaleSize = maxWidth / img.width;

          canvas.width = maxWidth;
          canvas.height = img.height * scaleSize;

          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          canvas.toBlob(
            (blob) => {
              const compressedFile = new File([blob], file.name, {
                type: "image/jpeg",
                lastModified: Date.now(),
              });

              const form = new FormData();
              form.append("file", compressedFile);
              form.append("hotelRegistrationId", userData1?.hotelId);

              dispatch(postHoteliconType(form));
            },
            "image/jpeg",
            0.7
          );
        };
      };

      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (userData1?.hotelId) {
      dispatch(fetchHoteliconType(userData1?.hotelId));
    }
  }, [dispatch, userData1?.hotelId]);

  useEffect(() => {
    if (hoteliconTypeDataPostStatus === "SUCCESS") {
      dispatch(fetchHoteliconType(userData1?.hotelId));
      setImageUploaded(true);
    }
  }, [hoteliconTypeDataPostStatus, dispatch, userData1?.hotelId]);

  useEffect(() => {
    if (
      // hoteliconTypeDataFetchStatus === "SUCCESS" &&
      Array.isArray(fetchhoteliconTypeData) &&
      fetchhoteliconTypeData.length > 0
    ) {
      // const imageData = fetchhoteliconTypeData[0]?.url;
      const imageData =
        fetchhoteliconTypeData?.[fetchhoteliconTypeData.length - 1]?.url;
      if (imageData) {
        setImageURL(imageData);
        setImageUploaded(true);
        sessionStorage.setItem("imageUrl", imageData);
      } else {
        setImageUploaded(false);
        sessionStorage.setItem("imageUrl", null);
      }
    }
  }, [fetchhoteliconTypeData, hoteliconTypeDataFetchStatus]);

  const { fetchData: fetechData4 } = useSelector(
    (state) => state.rootReducer.registrationTypeReducer
  );
  const { fetchRegistrationTypeData, registrationTypeDataFetchStatus } =
    fetechData4;
  useEffect(() => {
    getData5();
  }, [dispatch]);
  const getData5 = () => dispatch(fetchRegistrationType());
  const [time, setTime] = useState(new Date());
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && searchValue.trim() !== "") {
      navigate("/customervisithistory", { state: { searchTerm: searchValue } });
    }
  };

  const { selectedDate, noOfDays, timelineHeight } = useSelector(
    (states) => states.rootReducer.dashboardReducer
  );
  const [didSelectLogout, setDidSelectLogout] = useState(false);
  //   const [selectedDate, setSelectedDate] = useState(new Date());
  const datePickerRef = useRef(null);
  // const [showOptions, setShowOptions] = useState(false);
  // const [showOptions1, setShowOptions1] = useState(false);
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  const formatTime = (unit) => String(unit).padStart(2, "0");
  const formatDate = (date) =>
    date.toLocaleDateString("en-IN", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    });

  const setupNewDate = (date) => {
    dispatch(setSelectedDate({ date: date.toISOString() }));
  };
  const handleToday = () =>
    dispatch(
      setSelectedDate({ date: new Date().toISOString(), didClickToday: true })
    );

  useEffect(() => {
    handleToday();
  }, []);

  const handlePrev = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() - 1);
    setupNewDate(newDate);
  };

  const handleNext = () => {
    const newDate = new Date(selectedDate);
    newDate.setDate(newDate.getDate() + 1);
    setupNewDate(newDate);
  };
  const changeWeekType = (totalDays) => {
    dispatch(setNoOfDays(Number(totalDays)));
  };
  useLayoutEffect(() => {
    if (dashBoardRef.current) {
      const dashboardHeight = dashBoardRef.current.offsetHeight;
      dispatch(setTimelineHeight(`calc(100vh - ${dashboardHeight}px)`));
    }
  }, [dispatch]);

  const onLogout = () => {
    localStorage.removeItem("loginData");
    navigate("/");
  };
  //Pop over  source code
  const [open, setOpen] = useState(false);
  const [showOptions, setShowOptions] = useState(false);
  const [showOptions1, setShowOptions1] = useState(false);
  const [showOptions2, setShowOptions2] = useState(false);

  const handleconfig = () => {
    navigate("/rooms");
  };
  const handleadvance = () => {
    navigate("/advancepage");
  };
  const handlelist = () => {
    navigate("/list   ");
  };
  const handleadduser = () => {
    navigate("/adduser");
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
    navigate("/userlist");
  };
  const handlereservationlist = () => {
    navigate("/reservationlist");
  };
  const handleDashboardCalender = () => {
    navigate("/dashboardCalender");
  };
  const handlecheckinupdate = () => {
    navigate("/checkinupdate1");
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
  const colorData = JSON.parse(localStorage.getItem("registration data"));
  const gethotelname = JSON.parse(localStorage.getItem("registration data"));
  // const hotelname = gethotelname?.hotelName;
  // const dashboardTheme =
  // fetchRegistrationTypeData?.[0]?.dashboardTheme || "#1E2D2B";
  const dashboardTheme = userData1?.dashboardTheme || "#1E2D2B";
  return (
    <div className="sticky top-0 z-[3]" ref={dashBoardRef}>
      <div
        className="flex items-center justify-between px-3 py-1 "
        style={{ backgroundColor: dashboardTheme }}
      >
        <div className="flex items-center">
          <div
            className="md:hidden flex justify-center items-center"
            onClick={() => setOpen(!open)}
            //ref ={hamburgerRef }

            aria-label="Open   menu   "
          >
            <GiHamburgerMenu className="text-white h-fit w-[21px]" />
          </div>
          {/*w-64 z-[4] */}
          {open && (
            <div
              className="fixed left-0 top-12 h-64
           text-white shadow-lg transform transition-transform duration-300 ease-in-out z-[4]
         
           ${open ? 'translate-x-0' : '-translate-x-full'}
          md:relative md:translate-x-0 md:h-auto md:w-64 md:shadow-none  md:hidden
          "
            >
              {/* <Sidebar   /> */}

              <div
                className={` min-h-screen overflow-y-auto h-screen   `}
                style={{
                  height: timelineHeight,
                  backgroundColor: dashboardTheme,
                }}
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
                      <span className="ml-1">Dashboard </span>
                      {showOptions ? (
                        <FaChevronDown className="ml-2" />
                      ) : (
                        <FaChevronLeft className="ml-2" />
                      )}
                    </div>
                    {showOptions && (
                      <ul
                        className=" px-4 py-2 space-y-2 text-[11px]   "
                        style={{ backgroundColor: dashboardTheme }}
                      >
                        <li>Today Cash Sheet</li>
                        {/* hover:underline cursor-pointer */}
                        <li>Present Room Status </li>
                        <li>User Report</li>
                        <li>Present Guest Report</li>
                        <hr />
                        <h1 className="text-gray-400 text-center">
                          TODAY'S STATUS
                        </h1>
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
                        </li>
                        <li className="flex   justify-between ">
                          <p>Continue </p>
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
                        <h1 className="text-gray-400 text-center">
                          TODAY ROOM STATUS
                        </h1>
                        <li className="flex justify-between">
                          <p>Occupied</p>
                          <p>
                            {fetchGetallsidebarTypeData?.[
                              "TODAY ROOM STATUS"
                            ] &&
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
                          <p>
                            {fetchGetallsidebarTypeData?.[
                              "TODAY ROOM STATUS"
                            ] &&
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
                          <p>
                            {fetchGetallsidebarTypeData?.[
                              "TODAY ROOM STATUS"
                            ] &&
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
                          <p>
                            {fetchGetallsidebarTypeData?.[
                              "TODAY ROOM STATUS"
                            ] &&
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
                          <p>
                            {fetchGetallsidebarTypeData?.[
                              "TODAY ROOM STATUS"
                            ] &&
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
                        <FaChevronDown className="ml-2" />
                      ) : (
                        <FaChevronLeft className="ml-2" />
                      )}
                    </div>

                    {showOptions1 && (
                      <ul
                        className=" px-4 py-2 space-y-2 text- cursor-pointer"
                        style={{ backgroundColor: dashboardTheme }}
                      >
                        <li onClick={handleadduser}>Add User</li>
                        {/* hover:underline cursor-pointer */}
                        <li onClick={handleuserlist}>User List</li>
                        <li>Role Permission</li>
                        <li>Role List</li>
                      </ul>
                    )}
                  </div>
                  <div className="w-full text-white rounded-md cursor-pointer">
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
                      <ul
                        className=" px-4 py-2 space-y-2 text-sm"
                        style={{ backgroundColor: dashboardTheme }}
                      >
                        <li onClick={handleaddroom}>Add Room</li>
                        <li onClick={handleroomlist}>Room List</li>
                        <li>Room Settings</li>
                      </ul>
                    )}
                  </div>
                  <div className="flex items-center" onClick={handleconfig}>
                    <FcDataConfiguration />
                    <button className="ml-1" id="configuration">
                      Configuration
                    </button>
                  </div>
                  <div className="flex flex-col items-start gap-2">
                    {/* <FcDataConfiguration /> */}
                    <button className="ml-1" onClick={handleadvance}>
                      Advance
                    </button>

                    <button className="ml-1" onClick={handlecheckin}>
                      Check In
                    </button>

                    <button className="ml-1" onClick={handlecheckinupdate}>
                      Check In Update
                    </button>

                    <button className="ml-1" onClick={handlecheckout}>
                      Check Out
                    </button>

                    {/* <FcDataConfiguration /> */}
                    <button className="ml-1" onClick={handleadditionalservice}>
                      Additional Service
                    </button>

                    {/* <button className="ml-1" onClick={handlenewcompany}>
                        New Company
                      </button> */}
                    {/* <button className="ml-1" onClick={handlefixtariff}>
                        Fix Tariff
                      </button> */}

                    <button className="ml-1" onClick={handlereservationlist}>
                      Reservation List
                    </button>
                    <button className="ml-1" onClick={handleReservationUpdate}>
                      Reservation Update
                    </button>
                    <button className="ml-1" onClick={handleDashboardCalender}>
                      Dashboard Calender
                    </button>
                    <button
                      className="ml-1"
                      onClick={handleLatestNewCompanyPage}
                    >
                      Latest New Company
                    </button>
                    {/* <button className="ml-1" onClick={handleRoomShift}>
                        Room   Shift
                      </button> */}
                    <button className="ml-1" onClick={handleRoomMaintenance}>
                      Room Maintenance
                    </button>
                    <button className="ml-1" onClick={handleRoomAvailability}>
                      Room Availability
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* <Link   to ="/dashboardCalender">
            <div className ="ml-3 flex md:ml-0 w-fit">
              <div>
              <h1 className ="text-[13px] md:text-[16px] lg:text-[18px] text-white">
                HOTEL
              </h1 >
              <h1 className ="font-extrabold text-[13px] md:text-[16px] lg:text-[18px] text-red-500 w-[129px] sm:w-[175px]">
                MANAGEMENT
              </h1 >
              </div>
              <div className="flex justify-center  items-center">
                <FaCamera  className="text-white h-[50px] w-[30px]"/>
              </div>
            </div >
          </Link   > */}
          <div className="ml-3 md:ml-0 w-fit">
            <Link to="/dashboardCalender">
              <div className="flex items-center gap-2">
                {imageURL ? (
                  <img
                    src={imageURL}
                    alt="Hotel Logo"
                    className="max-h-10 object-cover cursor-pointer"
                    onClick={handleCameraClick}
                  />
                ) : (
                  <>
                    <div onClick={handleCameraClick} className="cursor-pointer">
                      <h1 className="text-[13px] md:text-[16px] lg:text-[18px] text-white">
                        {hotelname}
                      </h1>
                    </div>
                    <FaCamera
                      onClick={handleCameraClick}
                      className="text-white h-[20px] w-[20px] cursor-pointer"
                    />
                  </>
                )}
              </div>
            </Link>

            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>

          {/* <div className="flex justify-center items-center">
          <FaCamera
            className="text-white h-[50px] w-[30px] cursor-pointer"
            onClick={handleCameraClick}
          />
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: "none" }}
          />
        </div> */}
        </div>
        <div className="flex items-center">
          <div
            style={{ backgroundColor: dashboardTheme }}
            className=" hidden xl:flex justify-between px-3 py-1"
          >
            <div
              style={{ backgroundColor: dashboardTheme }}
              className="hidden justify-between sm:flex "
            >
              <div className="text-black flex bg-[white] gap-1 rounded-sm mr-2">
                <div className="flex justify-between h-7">
                  <button
                    onClick={handlePrev}
                    className="text-xl px-[2px] border-r"
                  >
                    <RiArrowLeftSLine />
                  </button>
                  <button
                    onClick={handleToday}
                    className="text-[11px] px-[2px] pt-1"
                  >
                    Today
                  </button>
                  <button
                    onClick={handleNext}
                    className="text-xl px-[2px] border-x"
                  >
                    <RiArrowRightSLine />
                  </button>
                </div>
                <div className="flex justify-between items-center pr-2">
                  <DatePicker
                    ref={datePickerRef}
                    selected={selectedDate}
                    onChange={(date) => setupNewDate(date)}
                    dateFormat="MMMM dd, yyyy"
                    className="text-[11px] text-black outline-none w-[75px] z-20"
                  />
                  {/* <input
              type="date"
              className="text-xs"
              value={new Date()}
              onChange={(e) => setupNewDate(e.target.value)}
            /> */}
                  <FaCalendarAlt
                    className="text-[black] cursor-pointer text-[13px]"
                    onClick={() => datePickerRef.current.setOpen(true)}
                  />
                </div>
              </div>
              <select
                className="text-xs rounded-sm outline-none w-20"
                onChange={(e) => changeWeekType(e.target.value)}
                value={noOfDays}
              >
                <option value={7}>1 Week </option>
                <option value={14}>2 Weeks </option>
              </select>
            </div>
            <div className="rounded-[5px] sm:flex bg-white hidden w-[35%] max-w-[250px] border border-black">
              <div className="flex mt-1 mb-1 border-gray-400 justify-center items-center">
                <div className="ml-1 px-[2px]">
                  <FaSearch className="text-[12px]" />
                </div>
                <input
                  type="text"
                  placeholder="Search..."
                  className=" text-[11px] w-[90%] outline-none px-1 mt-[3px] rounded-md"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex justify-center items-center">
              <div className="h-8 lg:h-12 w-[1px] bg-white"></div>
              <div className="px-2">
                <h1 className="text-white text-[10px] lg:text-[13px]">
                  Vacate
                </h1>
                <div className="flex justify-center items-center gap-3">
                  <button className="bg-white rounded-full p-1">
                    <img className="max-h-[15px]" src={vacant1} />
                  </button>
                  <p className="text-white text-[10px]">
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
                </div>
              </div>
              <div className="h-8 lg:h-12 w-[1px] bg-white"></div>
              <div className="px-2">
                <h1 className="text-white text-[10px] lg:text-[13px]">
                  Occupied
                </h1>
                <div className="flex justify-center items-center gap-3">
                  <button className="bg-white rounded-full p-1">
                    <img src={occupied1} alt="" className="max-h-[15px]" />
                  </button>
                  <p className="text-white">
                {fetchGetallsidebarTypeData?.["TODAY ROOM STATUS"] &&
                  Object.entries(
                    fetchGetallsidebarTypeData["TODAY ROOM STATUS"]
                  )
                    .filter(([key]) => key === "OCCUPIED")
                    .map(([key, value], index) => (
                      <option
                        className="text-white text-[10px]"
                        key={index}
                        value={value}
                      >
                        {value}
                      </option>
                    ))}
              </p>
                </div>
              </div>
              <div className="h-8 lg:h-12 w-[1px] bg-white"></div>
              <div className="px-2">
                <h1 className="text-white text-[10px] lg:text-[13px]">
                  Reserved
                </h1>
                <div className="flex items-center gap-3">
                  <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1">
                    <img src={Reserved1} alt="" className="max-h-[15px]" />
                  </button>
                  {/* <p className="text-white text-[10px]">8</p> */}
                  <p className="text-white">
                    {fetchGetallsidebarTypeData?.["TODAY'S STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY'S STATUS"]
                      )
                        .filter(([key]) => key === "RESERVED ROOMS")
                        .map(([key, value], index) => (
                          <option
                            className="text-white text-[10px]"
                            key={index}
                            value={value}
                          >
                            {value}
                          </option>
                        ))}
                  </p>
                </div>
              </div>
              <div className="h-8 lg:h-12 w-[1px] bg-white"></div>
              <div className="pl-2">
                <h1 className="text-white text-[10px] lg:text-[13px]">
                  Out Of Order
                </h1>
                <div className="flex items-center gap-3">
                  <button className="bg-white rounded-full p-1">
                    <img src={OutOfOrder1} alt="" className="max-h-[15px]" />
                  </button>
                  <p className="text-white">
                {fetchGetallsidebarTypeData?.["TODAY ROOM STATUS"] &&
                  Object.entries(
                    fetchGetallsidebarTypeData["TODAY ROOM STATUS"]
                  )
                    .filter(([key]) => key === "MAINTENANCE")
                    .map(([key, value], index) => (
                      <option
                        className="text-white text-[10px]"
                        key={index}
                        value={value}
                      >
                        {value}
                      </option>
                    ))}
              </p>
                </div>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="flex justify-center items-center">
                <button className="bg-[white] w-[99px] sm:w-[125px] lg:w-[151px] h-[27px] sm:h-[31px] lg:h-[33px] text-[13px] sm:text-[17px] lg:text-[19px] pt-1 pb-1 rounded-[3px]">{`${formatTime(
                  time.getHours()
                )} : ${formatTime(time.getMinutes())} : ${formatTime(
                  time.getSeconds()
                )}`}</button>
              </div>
              <div className="flex justify-center sm:ml-0 items-center relative">
                <button onClick={() => setDidSelectLogout((prev) => !prev)}>
                  <img src={profile} alt="" />
                </button>
                <div
                  className={`transition-all duration-[200ms] ${
                    didSelectLogout
                      ? "scale-100"
                      : "pointer-events-none scale-0 opacity-0"
                  } bg-blue-300 p-2 rounded-md absolute bottom-[-56px] right-0`}
                >
                  <button
                    className="text-xs bg-red-500 rounded-md text-white px-2 py-1"
                    onClick={onLogout}
                  >
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="flex flex-wrap sm:gap-y-2 justify-end w-full sm:w-[83%]">
          <div className="hidden sm:flex justify-between bg-[#1E2D2B]">
            <div className="text-black flex bg-[white] gap-1 rounded-sm mr-2">
              <div className="flex justify-between h-7">
                <button
                  onClick={handlePrev}
                  className="text-xl px-[2px] border-r"
                >
                  <RiArrowLeftSLine />
                </button>
                <button
                  onClick={handleToday}
                  className="text-[11px] px-[2px] pt-1"
                >
                  Today
                </button>
                <button
                  onClick={handleNext}
                  className="text-xl px-[2px] border-x"
                >
                  <RiArrowRightSLine />
                </button>
              </div>
              <div className="flex justify-between items-center pr-2">
                <DatePicker
                  ref={datePickerRef}
                  selected={selectedDate}
                  onChange={(date) => setupNewDate(date)}
                  dateFormat="MMMM dd, yyyy"
                  className="text-[11px] text-black outline-none w-[75px] z-20"
                />
                {/* <input
              type="date"
              className="text-xs"
              value={new Date()}
              onChange={(e) => setupNewDate(e.target.value)}
            /> */}
        {/* <FaCalendarAlt
                  className="text-[black] cursor-pointer text-[13px]"
                  onClick={() => datePickerRef.current.setOpen(true)}
                />
              </div>
            </div>
            <select
              className="text-xs rounded-sm outline-none w-20"
              onChange={(e) => changeWeekType(e.target.value)}
              value={noOfDays}
            >
              <option value={7}>1 Week</option>
              <option value={14}>2 Weeks</option>
            </select>
          </div>
          <div className=" rounded-[5px] hidden bg-white sm:flex justify-center items-center sm:w-[230px] lg:w-[269px]">
            <button className="border border-gray-400 lg:h-fit flex justify-center items-center lg:w-[251px]">
              <div className="ml-1">
                <FaSearch />
              </div>
              <input
                type="text"
                placeholder="Search GuestName,Phone,Email..."
                className="text-black text-sm outline-none px-1 py-2 sm:h-[25px] lg:h-[27px] rounded-md sm:w-[190px] lg:w-[230px]"
              />
            </button>
          </div>
          <div className="ml-5 hidden sm:flex justify-center items-center">
            <div className="h-8 lg:h-12 w-[1px] bg-white"></div>
            <div className="pl-3 pr-3">
              <h1 className="text-white text-[11.9px] lg:text-[13px]">
                Vacant
              </h1>
              <div className="flex justify-center items-center gap-3">
                <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1">
                  <img src={vacant1} alt="" className="h-[16.5px]" />
                </button>
                <p className="text-white text-[13px]">3</p>
              </div>
            </div>
            <div className="h-8 lg:h-12 w-[1px] bg-white"></div>
            <div className="pl-3 pr-3">
              <h1 className="text-white text-[11.9px] lg:text-[13px]">
                Occupied
              </h1>
              <div className="flex justify-center items-center gap-3">
                <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1">
                  <img src={occupied1} alt="" className="h-[16.5px]" />
                </button>
                <p className="text-white text-[13px]">6</p>
              </div>
            </div>
            <div className="h-8 lg:h-12 w-[1px] bg-white"></div>
            <div className="pl-3 pr-3">
              <h1 className="text-white text-[11.9px] lg:text-[13px]">
                Reserved
              </h1>
              <div className="flex gap-3">
                <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1">
                  <img src={Reserved1} alt="" className="h-[16.5px]" />
                </button>
                <p className="text-white text-[13px]">8</p>
              </div>
            </div>
            <div className="h-8 lg:h-12 w-[1px] bg-white"></div>
            <div className="pl-3">
              <h1 className="text-white text-[11.9px] lg:text-[13px]">
                Out Of Order
              </h1>
              <div className="flex gap-3">
                <button className="bg-white rounded-full pr-1 pb-1 pt-1 pl-1">
                  <img src={OutOfOrder1} alt="" className="h-[16.5px]" />
                </button>
                <p className="text-white">0</p>
              </div>
            </div>
          </div>
          <div className="flex gap-5">
            <div className="flex justify-center items-center">
              <button className="bg-[white] w-[99px] sm:w-[125px] lg:w-[151px] h-[27px] sm:h-[31px] lg:h-[33px] text-[13px] sm:text-[17px] lg:text-[19px] pt-1 pb-1 rounded-[3px]">{`${formatTime(
                time.getHours()
              )} : ${formatTime(time.getMinutes())} : ${formatTime(
                time.getSeconds()
              )}`}</button>
            </div>
            <div className="flex justify-center sm:ml-0 items-center">
              <img src={profile} alt="" />
            </div>
          </div>
        </div> */}{" "}
      </div>
      <div
        className=" flex justify-between px-3 py-1 xl:hidden"
        style={{ backgroundColor: dashboardTheme }}
      >
        <div
          className="hidden justify-between sm:flex"
          style={{ backgroundColor: dashboardTheme }}
        >
          <div className="text-black flex bg-[white] gap-1 rounded-sm mr-2">
            <div className="flex justify-between h-7">
              <button
                onClick={handlePrev}
                className="text-xl px-[2px] border-r"
              >
                <RiArrowLeftSLine />
              </button>
              <button
                onClick={handleToday}
                className="text-[11px] px-[2px] pt-1"
              >
                Today
              </button>
              <button
                onClick={handleNext}
                className="text-xl px-[2px] border-x"
              >
                {/* <RiArrowRightSLine /> */}
              </button>
            </div>
            <div className="flex justify-between items-center pr-2">
              <DatePicker
                ref={datePickerRef}
                selected={selectedDate}
                onChange={(date) => setupNewDate(date)}
                dateFormat="MMMM dd, yyyy"
                className="text-[11px] text-black outline-none w-[75px] z-20"
              />
              {/* <input
              type="date"
              className="text-xs"
              value={new Date()}
              onChange={(e) => setupNewDate(e.target.value)}
            /> */}
              <FaCalendarAlt
                className="text-[black] cursor-pointer text-[13px]"
                onClick={() => datePickerRef.current.setOpen(true)}
              />
            </div>
          </div>
          <select
            className="text-xs rounded-sm outline-none w-20"
            onChange={(e) => changeWeekType(e.target.value)}
            value={noOfDays}
          >
            <option value={7}>1 Week</option>
            <option value={14}>2 Weeks</option>
          </select>
        </div>
        <div className="rounded-[5px] sm:flex bg-white hidden w-[35%] max-w-[250px] border border-black">
          <div className="flex mt-1 mb-1 border-gray-400 justify-center items-center">
            <div className="ml-1 px-[2px]">
              <FaSearch className="text-[12px]" />
            </div>
            <input
              type="text"
              placeholder="Search..."
              className=" text-[11px] w-[90%] outline-none px-1 mt-[3px] rounded-md"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </div>
        </div>
      </div>

      <div className="flex justify-between sm:hidden p-2 pt-0 ">
        <div className="text-black flex bg-[white] gap-1 rounded-sm">
          <div className="flex justify-between h-7">
            <button onClick={handlePrev} className="text-xl px-[2px] border-r">
              <RiArrowLeftSLine />
            </button>
            <button onClick={handleToday} className="text-[11px] px-[2px] pt-1">
              Today
            </button>
            <button onClick={handleNext} className="text-xl px-[2px] border-x">
              <RiArrowRightSLine />
            </button>
          </div>
          <div className="flex justify-between items-center pr-2">
            <DatePicker
              ref={datePickerRef}
              selected={selectedDate}
              onChange={(date) => setupNewDate(date)}
              dateFormat="MMMM dd, yyyy"
              className="text-[11px] text-black outline-none w-[75px] "
            />
            {/* <DatePicker  
                     
                              range
                              // onChange ={handleRangeChange }
                              format   ="YYYY-MM-DD"
                              // value ={selectedRanges }
                              numberOfMonths ={1 }
                              //className   ="inline-flex justify-center items-center w-full rounded-md border border-gray-300 shadow-sm px-4 py-2 bg-white text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                              // plugins ={[<DatePanel   markFocused   ={true   } />]}
                              placeholder ="Click here  and select your  start and end date   "
                              className  ="w-[50%]"
                            />  */}
            {/* <input
              type="date"
              className="text-xs"
              value={new Date()}
              onChange={(e) => setupNewDate(e.target.value)}
            /> */}
            <FaCalendarAlt
              onClick={() => datePickerRef.current.setOpen(true)}
              className="text-[black] cursor-pointer text-[13px]"
            />
          </div>
        </div>
        <select
          className="text-xs rounded-sm outline-none w-20"
          onChange={(e) => changeWeekType(e.target.value)}
          value={noOfDays}
        >
          <option value={7}>1 Week </option>
          <option value={14}>2 Weeks </option>
        </select>
      </div>
      
      <div className="flex   items-center justify-between px-1">
        <div className="h-fit bg-white sm:hidden flex justify-center items-center">
          {/* <div className="h-9 w-[1px] bg-black"></div> */}
          <div className="px-1">
            <h1 className="text-black text-[9px]">Vacate</h1>
            <div className="flex items-center gap-1">
              <img src={vacant1} alt="" className="h-[17px]" />
              <p className="text-white text-[10px]"> {fetchGetallsidebarTypeData?.["TODAY'S STATUS"] &&
                      Object.entries(
                        fetchGetallsidebarTypeData["TODAY'S STATUS"]
                      )
                        .filter(([key]) => key === "CHECK-OUT")
                        .map(([key, value], index) => (
                          <option key={index} value={value}>
                            {value}
                          </option>
                        ))}</p>
            </div>
          </div>
          <div className="h-9 w-[1px] bg-black"></div>
          <div className="px-1">
            <h1 className="text-black text-[9px]">Occupied</h1>
            <div className="flex gap-1">
              <img src={occupied1} alt="" className="h-[17px]" />
              <p className="text-white">
                {fetchGetallsidebarTypeData?.["TODAY ROOM STATUS"] &&
                  Object.entries(
                    fetchGetallsidebarTypeData["TODAY ROOM STATUS"]
                  )
                    .filter(([key]) => key === "OCCUPIED")
                    .map(([key, value], index) => (
                      <option
                        className="text-black text-[10px]"
                        key={index}
                        value={value}
                      >
                        {value}
                      </option>
                    ))}
              </p>
            </div>
          </div>
          <div className="h-9 w-[1px] bg-black"></div>
          <div className="px-1">
            <h1 className="text-black text-[9px]">Reserved</h1>
            <div className="flex gap-1">
              <img src={Reserved1} alt="" className="h-[17px]" />
              <p className="text-white text-[10px]">
                {fetchGetallsidebarTypeData?.["TODAY'S STATUS"] &&
                  Object.entries(
                    fetchGetallsidebarTypeData["TODAY'S STATUS"]
                  )
                    .filter(([key]) => key === "RESERVED ROOMS")
                    .map(([key, value], index) => (
                      <option
                        className="text-black text-[10px]"
                        key={index}
                        value={value}
                      >
                        {value}
                      </option>
                    ))}
              </p>
            </div>
          </div>
          <div className="h-9 w-[1px] bg-black"></div>
          <div className="pl-1">
            <h1 className="text-black text-[9px]">Out Of Order</h1>
            <div className="flex gap-1">
              <img src={OutOfOrder1} alt="" className="h-[17px]" />
              <p className="text-white">
                {fetchGetallsidebarTypeData?.["TODAY ROOM STATUS"] &&
                  Object.entries(
                    fetchGetallsidebarTypeData["TODAY ROOM STATUS"]
                  )
                    .filter(([key]) => key === "MAINTENANCE")
                    .map(([key, value], index) => (
                      <option
                        className="text-black text-[10px]"
                        key={index}
                        value={value}
                      >
                        {value}
                      </option>
                    ))}
              </p>
            </div>
          </div>
        </div>
        <div className="rounded-[5px] sm:hidden bg-white flex w-[35%] border border-black">
          <button className="flex mt-1 mb-1 border-gray-400 justify-center items-center">
            <div className="ml-1 px-[2px]">
              <FaSearch className="text-[12px]" />
            </div>
            <input
              type="text"
              placeholder="Search..."
              className=" text-[11px] w-[90%] outline-none px-1 mt-[3px] rounded-md"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
