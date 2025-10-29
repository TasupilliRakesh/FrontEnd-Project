import React, { useEffect, useState, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  postFixtariffType,
  fetchFixtarrifType,
  deleteFixtariffType,
  updateFixtariffType,
  resetFixtariffReducers,
} from "../../redux/reducers/fixtariffTypeSlice";
import statusCodes from "../../utils/statusCodes";
import { MdEdit, MdDelete } from "react-icons/md";
import { IoIosArrowDown } from "react-icons/io";
import { SlArrowUp } from "react-icons/sl";
import { fetchNewCompanyType } from "../../redux/reducers/newcompanyTypeSlice";
import { fetchBookingType } from "../../redux/reducers/RoomFacilitiesReducers/bookingTypeSlice";
import { fetchRoomsType } from "../../redux/reducers/RoomFacilitiesReducers/roomsTypeSlice";
import { fetchCompanyType } from "../../redux/reducers/RoomFacilitiesReducers/companyTypeSlice";
import { useNavigate } from "react-router-dom";
import { getPermissions } from "../../utils/permissions";
import "./Fixtariff.css";
import { customScrollToTop } from "../../utils/topScroller";

export default function FixTarrif({fixTariffContainerRef}) {
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  //
  const [showModal, setShowModal] = useState(false);
  const [submitAction, setSubmitAction] = useState(null);
  const [showModal1, setShowModal1] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null);

  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [showAlert1, setShowAlert1] = useState(false);
  const [alertMessage1, setAlertMessage1] = useState("");
  const [showAlert2, setShowAlert2] = useState(false);
  const [alertMessage2, setAlertMessage2] = useState("");
  //
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { fixTariffPermissions } = getPermissions();
  const { fetchData, deleteData, postData, putData } = useSelector(
    (state) => state.rootReducer.fixtariffTypeReducer
  );
  const { fetchFixTypeData, fixTypeDataFetchStatus } = fetchData;
  const { postFixTypeData, fixTypeDataPostStatus } = postData;
  const { deleteFixTypeData, fixTypeDataDeleteStatus } = deleteData;
  const { putFixTypeData, fixTypeDataPutStatus } = putData;
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchFixtarrifType());
  };
  useEffect(() => {
    if (fixTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [fixTypeDataDeleteStatus]);
  useEffect(() => {
    if (fixTypeDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [fixTypeDataPostStatus]);
  useEffect(() => {
    if (fixTypeDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [fixTypeDataPutStatus]);
  // const onDelete = (role) => {
  //   // dispatch(deleteFixtariffType(role.fixTarrifId));
  //   const confirmDelete = window.confirm("Do you want to delete data");
  // if (confirmDelete) {
  //   dispatch(deleteFixtariffType(role.fixTarrifId));
  // }
  // };
  const onDelete = (role) => {
    setSelectedRole(role);
    setShowModal1(true);
  };

  const confirmDelete = () => {
    if (selectedRole) {
      dispatch(deleteFixtariffType(selectedRole.fixTarrifId));
    }
    setShowModal1(false);
  };

  const { fetchData: fetchData1 } = useSelector(
    (state) => state.rootReducer.newcompanyTypeReducer
  );
  const { fetchnewCompanyTypeData, newcompanyTypeDataFetchStatus } = fetchData1;
  useEffect(() => {
    getData1();
  }, [dispatch]);

  const getData1 = () => {
    dispatch(fetchNewCompanyType());
  };

  const { fetchData: fetchData5 } = useSelector(
    (state) => state.rootReducer.roomsTypeReducer
  );
  const { fetchRoomsTypeData, roomsTypeDataFetchStatus } = fetchData5;

  useEffect(() => {
    getData5();
  }, [dispatch]);

  const getData5 = () => {
    dispatch(fetchRoomsType());
  };

  const [formData, setFormData] = useState({
    companyName: "",
    bookingType: "",
    earlyCheckInStartTime: "",
    earlyCheckInEndTime: "",
    earlyCheckInAmount: "",
    checkInTime: "",
    checkoutTime: "",
    roomType: [],
    singlePersonRate: "",
    doublePersonRate: "",
    triplePersonRate: "",
    grossAmount: "",
    // taxPercentage: "",
    invoices: "",
    fourPersonRate: "",
  });

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData((prev) => ({
  //     ...prev,
  //     [name]: value
  //   }));
  // };

  const handleChange = (e) => {
    const { name, value } = e.target;

    const numberFields = [
      "earlyCheckInAmount",
      "singlePersonRate",
      "doublePersonRate",
      "triplePersonRate",
      "fourPersonRate",
      // "grossAmount",
      // "taxPercentage",
    ];

    const timeFields = ["checkInTime", "checkoutTime"];

    let newValue;

    if (numberFields.includes(name)) {
      // newValue = Number(value);
      newValue = value === "" ? "" : Number(value);
    } else if (timeFields.includes(name)) {
      const [hours, minutes] = value.split(":").map(Number);
      const now = new Date();
      const fullDate = new Date(
        now.getFullYear(),
        now.getMonth(),
        now.getDate(),
        hours,
        minutes,
        0
      );

      const pad = (n) => String(n).padStart(2, "0");
      const formattedDateTime = `${fullDate.getFullYear()}-${pad(
        fullDate.getMonth() + 1
      )}-${pad(fullDate.getDate())}T${pad(fullDate.getHours())}:${pad(
        fullDate.getMinutes()
      )}`;

      newValue = formattedDateTime;
    } else {
      newValue = value;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   // console.log("Form Data:", formData);
  //   dispatch(postFixtariffType(formData));
  // };
  // const handleSubmit = (e) => {
  //   e.preventDefault(); // Prevent default form submission behavior

  //   if (updatingMode.isUpdatingModeOn) {
  //     dispatch(
  //       updateFixtariffType({
  //         fixId: updatingMode.fixTypeData.fixTarrifId,
  //         ...formData,

  //       })
  //     );
  //     setUpdatingMode({ isUpdatingModeOn: false });
  //     setName("");
  //   } else {
  //     dispatch(postFixtariffType(formData));
  //     // setFormData({});
  //     setName("");
  //   }
  // };
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   console.log("Form Data being submitted:", formData);

  //   if (updatingMode.isUpdatingModeOn) {
  //     const confirmUpdate = window.confirm("Do you want to update the data?");
  //     if (confirmUpdate) {
  //       dispatch(
  //         updateFixtariffType({
  //           fixId: updatingMode.fixTypeData.fixTarrifId,
  //           ...formData,
  //         })
  //       );
  //     } else {
  //       return;
  //     }
  //   } else {
  //     const confirmPost = window.confirm("Do you want to post the data?");
  //     if (confirmPost) {
  //       dispatch(postFixtariffType(formData));
  //     } else {
  //       return;
  //     }
  //   }

  //   // Reset form after post or update
  //   setFormData({
  //     companyName: "",
  //     bookingType: "",
  //     earlyCheckInStartTime: "",
  //     earlyCheckInEndTime: "",
  //     earlyCheckInAmount: "",
  //     checkInTime: "",
  //     checkoutTime: "",
  //     roomType: [],
  //     singlePersonRate: "",
  //     doublePersonRate: "",
  //     triplePersonRate: "",
  //     grossAmount: "",
  //     invoices: "",
  //     fourPersonRate: "",
  //   });
  // };
  const handleSubmit = (e) => {
    e.preventDefault();
    const requiredFields = [
      "companyName",
      "bookingType",
      "earlyCheckInStartTime",
      "earlyCheckInEndTime",
      "checkInTime",
      "checkoutTime",
      "roomType",
      "singlePersonRate",
      "doublePersonRate",
      // "walkinIdFormat",
      // "idCardBSide",
      "triplePersonRate",
      "grossAmount",
      "invoices",
      // "visitPurpose",
      "fourPersonRate",
    ];
    const emptyFields = requiredFields.filter((field) => {
      const val = formData[field];
      return (
        val == null ||
        (typeof val === "string" && val.trim() === "") ||
        (Array.isArray(val) && val.length === 0)
      );
    });

    if (emptyFields.length > 0) {
      alert(`Please fill in all required fields: ${emptyFields.join(", ")}`);
      return;
    }
    if (updatingMode.isUpdatingModeOn) {
      setSubmitAction("update");
    } else {
      setSubmitAction("post");
    }

    setShowModal(true); // Open modal
  };

  // useEffect(() => {
  //   if (fixTypeDataPostStatus === statusCodes.ERROR) {
  //     alert(postFixTypeData);
  //   } else if (fixTypeDataPostStatus === statusCodes.SUCCESS) {
  //     alert("Data posted Successfully!");
  //   }
  // }, [fixTypeDataPostStatus]);
  useEffect(() => {
    if (fixTypeDataPostStatus === statusCodes.ERROR) {
      setAlertMessage(postFixTypeData);
      setShowAlert(true);
    } else if (fixTypeDataPostStatus === statusCodes.SUCCESS) {
      setAlertMessage("Data posted Successfully!");
      setShowAlert(true);
    }
  }, [fixTypeDataPostStatus]);

  const handleClose1 = () => {
    setShowAlert(false);
  };
  const handleClose2 = () => {
    setShowAlert1(false);
  };

  useEffect(() => {
    if (fixTypeDataPutStatus === statusCodes.ERROR) {
      // alert(putFixTypeData);
      setAlertMessage1(putFixTypeData);
      setShowAlert1(true);
    } else if (fixTypeDataPutStatus === statusCodes.SUCCESS) {
      setAlertMessage1("Data Updated Successfully!");
      setShowAlert1(true);
    }
  }, [fixTypeDataPutStatus]);
  const handleClose3 = () => {
    setShowAlert2(false);
  };
  useEffect(() => {
    if (fixTypeDataDeleteStatus === statusCodes.ERROR) {
      // alert(deleteFixTypeData);
      setAlertMessage2(deleteFixTypeData);
      setShowAlert2(true);
    } else if (fixTypeDataDeleteStatus === statusCodes.SUCCESS) {
      setAlertMessage2("Data Deleted Successfully!");
      setShowAlert2(true);
    }
  }, [fixTypeDataDeleteStatus]);
  useEffect(() => {
    return () => {
      // console.log('resetting all the reducers')
      dispatch(resetFixtariffReducers());
    };
  }, []);

  //RoomType Start
  // const roomTypeOptions = ["Copy", "Text"];
  const [isRoomtypeOpen, setIsRoomtypeOpen] = useState(false);
  const roomtypeDropdownRef = useRef();

  const toggleRoomtypeOption = (value) => {
    const updated = formData.roomType.includes(value)
      ? formData.roomType.filter((v) => v !== value)
      : [...formData.roomType, value];

    setFormData((prev) => ({
      ...prev,
      roomType: updated,
    }));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        roomtypeDropdownRef.current &&
        !roomtypeDropdownRef.current.contains(event.target)
      ) {
        setIsRoomtypeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  //RoomType End

  // booking type start
  const { fetchData: fetchData3 } = useSelector(
    (state) => state.rootReducer.bookingTypeReducer
  );
  const { fetchBookingTypeData, bookingTypeDataFetchStatus } = fetchData3;
  useEffect(() => {
    getData3();
  }, [dispatch]);

  const getData3 = () => {
    dispatch(fetchBookingType());
  };

  // const [isBookingTypeOpen, setIsBookingTypeOpen] = useState(false);
  // const bookingTypeRef = useRef();

  // useEffect(() => {
  //   const handleClickOutside = (event) => {
  //     if (
  //       bookingTypeRef.current &&
  //       !bookingTypeRef.current.contains(event.target)
  //     ) {
  //       setIsBookingTypeOpen(false);
  //     }
  //   };
  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => document.removeEventListener("mousedown", handleClickOutside);
  // }, []);

  // const toggleBookingType = (type) => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     bookingType: prev.bookingType.includes(type)
  //       ? prev.bookingType.filter((item) => item !== type)
  //       : [...prev.bookingType, type],
  //   }));
  // };
  //booking type end

  //company name Start
  useEffect(() => {
    getData9();
  }, [dispatch]);

  const getData9 = () => {
    dispatch(fetchCompanyType());
  };
  const { fetchData: fetchData9 } = useSelector(
    (state) => state.rootReducer.companyTypeReducer
  );
  const { fetchCompanyTypeData, companyTypeDataFetchStatus } = fetchData9;
  //company name End
  const formatTheTime = (hour, minute) => {
    const formattedHours = hour.toString().padStart(2, "0");
    const formattedMinutes = minute.toString().padStart(2, "0");
    // console.log("..............",`${formattedHours}:${formattedMinutes}`)
    return `${formattedHours}:${formattedMinutes}`;
  };

  const handleclose = () => {
    setFormData({
      companyName: "",
      bookingType: "",
      earlyCheckInStartTime: "",
      earlyCheckInEndTime: "",
      earlyCheckInAmount: "",
      checkInTime: "",
      checkoutTime: "",
      roomType: [],
      singlePersonRate: "",
      doublePersonRate: "",
      triplePersonRate: "",
      grossAmount: "",
      invoices: "",
      fourPersonRate: "",
    });
    navigate("/dashboardCalender");
  };

  return (
    <div
      id="fix-tariff-page"
      className="w-[80%] 3xl:w-[37%] m-auto bg-[#252525] p-3 rounded-md"
    >
      {(fixTariffPermissions.addPermission ||
        (fixTariffPermissions.editPermission &&
          updatingMode.isUpdatingModeOn)) && (
        <p className="text-white text-xl sm:text-2xl font-bold m-auto text-center">
          Fix Tariffs<span className="text-[#F6002F]"> Page </span>
        </p>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-lg p-6 w-80 text-center">
            <p className="text-lg font-semibold text-black mb-4">
              {submitAction === "update"
                ? "Do you want to update the data?"
                : "Do you want to post the data?"}
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  if (submitAction === "update") {
                    dispatch(
                      updateFixtariffType({
                        fixId: updatingMode.fixTypeData.fixTarrifId,
                        ...formData,
                      })
                    );
                  } else {
                    dispatch(postFixtariffType(formData));
                  }

                  setFormData({
                    companyName: "",
                    bookingType: "",
                    earlyCheckInStartTime: "",
                    earlyCheckInEndTime: "",
                    earlyCheckInAmount: "",
                    checkInTime: "",
                    checkoutTime: "",
                    roomType: [],
                    singlePersonRate: "",
                    doublePersonRate: "",
                    triplePersonRate: "",
                    grossAmount: "",
                    invoices: "",
                    fourPersonRate: "",
                  });

                  setShowModal(false);
                  setSubmitAction(null);
                }}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Yes
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setSubmitAction(null);
                }}
                className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
      {showAlert && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center w-[300px]">
            <p className="mb-4 text-black">{alertMessage}</p>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              onClick={handleClose1}
            >
              OK
            </button>
          </div>
        </div>
      )}
      {showAlert1 && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center w-[300px]">
            <p className="mb-4 text-black">{alertMessage1}</p>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              onClick={handleClose2}
            >
              OK
            </button>
          </div>
        </div>
      )}
      {showAlert2 && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center w-[300px]">
            <p className="mb-4 text-black">{alertMessage2}</p>
            <button
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              onClick={handleClose3}
            >
              OK
            </button>
          </div>
        </div>
      )}

      {showModal1 && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg p-6 w-[90%] sm:w-[400px] text-center">
            <h2 className="text-lg font-semibold mb-4">Confirm Delete</h2>
            <p className="mb-6 text-black">Do you want to delete this data?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={confirmDelete}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowModal1(false)}
                className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {(fixTariffPermissions.addPermission ||
        (fixTariffPermissions.editPermission &&
          updatingMode.isUpdatingModeOn)) && (
        <div className="flex flex-col align-items-center justify-center w-[80%] m-auto">
          <div className="flex flex-wrap gap-4 rounded justify-between w-full">
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-sm">
                Company Name <span className="text-red-500">*</span>
              </label>
              <select
                className="w-full border border-gray-300 rounded px-3 py-4 text-lg text-black"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
              >
                <option value="">Select a Company</option>
                {fetchCompanyTypeData &&
                  Array.isArray(fetchCompanyTypeData) &&
                  fetchCompanyTypeData.map((companyItem, index) => (
                    <option key={index} value={companyItem.companyName}>
                      {companyItem.companyName}
                    </option>
                  ))}
              </select>
            </div>

            {/* <div className="w-full sm:w-[48%] lg:w-[42%]">
          <label className="font-medium text-sm">
            Booking Type <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="bookingType"
            value={formData.bookingType}
            onChange={handleChange}
          >
            <option value="Select Booking Type">Select Booking Type</option>
            <option value="ALPHANUMERIC">ALPHANUMERIC </option>
            <option value="NUMERIC">NUMERIC </option>
            <option value="NONE">NONE </option>
          </select>
        </div> */}

            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-sm">
                Booking Type <span className="text-red-500">*</span>
              </label>
              <select
                className=" text-black w-full border border-gray-300 rounded px-3 py-1.5 text-xs text-left"
                name="bookingType"
                value={formData.bookingType}
                onChange={handleChange}
              >
                <option value="">Select Booking Type</option>
                {Array.isArray(fetchBookingTypeData) &&
                  fetchBookingTypeData.map((bookingTypeItem, index) => (
                    <option key={index} value={bookingTypeItem.bookingType}>
                      {bookingTypeItem.bookingType}
                    </option>
                  ))}
              </select>
            </div>
          </div>
          <br />
          <div>
            <div className="flex flex-wrap font-semibold">
              <h1>Early Check-</h1>
              <span className="text-red-500">In Timings</span>
            </div>

            <div className="flex flex-wrap gap-4 rounded justify-between w-full">
              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Start Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  name="earlyCheckInStartTime" // Updated key
                  value={formData.earlyCheckInStartTime}
                  onChange={handleChange}
                  required
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-xs"
                />
              </div>

              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  End Time <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  name="earlyCheckInEndTime" // Updated key
                  value={formData.earlyCheckInEndTime}
                  onChange={handleChange}
                  required
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-xs"
                />
              </div>

              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Amount <span className="text-red-500">*</span>
                </label>
                <input
                  name="earlyCheckInAmount"
                  value={formData.earlyCheckInAmount}
                  onChange={handleChange}
                  type="number"
                  required
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-xs"
                />
              </div>
            </div>
            <br />
            <div>
              <div className="flex flex-wrap font-semibold">
                <h1>Booking </h1>
                <span className="text-red-500">Timings</span>
              </div>
            </div>

            <div className="w-full flex flex-wrap justify-between">
              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Check-In Start Time
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  name="checkInTime"
                  value={formData.checkInTime?.slice(11, 16) || ""}
                  onChange={handleChange}
                  required
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-xs"
                />
              </div>
              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Check-Out Ending Time
                  <span className="text-red-500">*</span>
                </label>
                <input
                  type="time"
                  name="checkoutTime"
                  value={formData.checkoutTime?.slice(11, 16) || ""}
                  onChange={handleChange}
                  required
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-xs"
                />
              </div>
            </div>
            <br />
            <div>
              <div className="flex flex-wrap font-semibold">
                <h1>Room </h1>
                <span className="text-red-500">Configuration</span>
              </div>
            </div>

            <div
              id="roomType"
              className="flex flex-wrap gap-4 rounded justify-between w-full"
            >
              <div
                className="w-full sm:w-[48%] lg:w-[42%] relative"
                ref={roomtypeDropdownRef}
              >
                <label className="font-medium">
                  Room Type <span className="text-red-500">*</span>
                </label>

                <div
                  onClick={() => setIsRoomtypeOpen(!isRoomtypeOpen)}
                  className="text-black h-[25px] w-full border border-gray-300 rounded px-3 py-4 text-xs bg-white cursor-pointer flex justify-between items-center"
                >
                  <span>
                    {formData.roomType.length > 0
                      ? formData.roomType.join(", ")
                      : "Select Room Type"}
                  </span>
                  <span className="text-gray-500 text-xs">
                    {isRoomtypeOpen ? <SlArrowUp /> : <IoIosArrowDown />}
                  </span>
                </div>

                {isRoomtypeOpen && (
                  <div className="text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-auto">
                    {Array.isArray(fetchRoomsTypeData) &&
                      fetchRoomsTypeData.map((roomTypeItem, index) => (
                        <label
                          key={index}
                          className="flex items-center p-2 text-sm hover:bg-gray-100"
                        >
                          <input
                            type="checkbox"
                            checked={formData.roomType.includes(
                              roomTypeItem.roomType
                            )}
                            onChange={() =>
                              toggleRoomtypeOption(roomTypeItem.roomType)
                            }
                            className="mr-2"
                          />
                          {roomTypeItem.roomType}
                        </label>
                      ))}
                  </div>
                )}
              </div>

              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Single Person Rate <span className="text-red-500">*</span>
                </label>
                <input
                  name="singlePersonRate" // Updated key
                  value={formData.singlePersonRate}
                  type="number"
                  onChange={handleChange}
                  required
                  onKeyDown={(e) => {
                    if (["e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-xs"
                />
              </div>

              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Double Person Rate <span className="text-red-500">*</span>
                </label>
                <input
                  name="doublePersonRate" // Updated key
                  value={formData.doublePersonRate}
                  type="number"
                  onChange={handleChange}
                  required
                  onKeyDown={(e) => {
                    if (["e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-xs"
                />
              </div>

              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Triple Person Rate <span className="text-red-500">*</span>
                </label>
                <input
                  name="triplePersonRate" // Updated key
                  value={formData.triplePersonRate}
                  type="number"
                  onChange={handleChange}
                  required
                  onKeyDown={(e) => {
                    if (["e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-xs"
                />
              </div>
              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Four Person Rate <span className="text-red-500">*</span>
                </label>
                <input
                  name="fourPersonRate" // Updated key
                  value={formData.fourPersonRate}
                  type="number"
                  onChange={handleChange}
                  required
                  onKeyDown={(e) => {
                    if (["e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-xs"
                />
              </div>

              {/* <div className="w-full sm:w-[48%] lg:w-[42%]">
            <label className="font-medium text-sm">
              Gross Amount <span className="text-red-500">*</span>
            </label>
            <input
              name="grossAmount"
              value={formData.grossAmount}
              onChange={handleChange}
              required
              type="number"
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div> */}

              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Gross Amount <span className="text-red-500">*</span>
                </label>

                <select
                  className="text-black w-full border border-gray-300 rounded px-3 py-4 text-sm"
                  name="grossAmount"
                  value={formData.grossAmount}
                  onChange={handleChange}
                >
                  <option value="">Select an option</option>
                  <option value="copypaste">copypaste</option>
                  <option value="text">text</option>
                </select>
              </div>

              {/* <div className="w-full sm:w-[48%] lg:w-[42%]">
            <label className="font-medium text-sm">
              Tax Percentage <span className="text-red-500">*</span>
            </label>
            <input
              name="taxPercentage" // Updated key
              value={formData.taxPercentage}
              onChange={handleChange}
              required
              type="number"
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            />
          </div> */}

              <div className="w-full sm:w-[48%] lg:w-[42%]">
                <label className="font-medium text-sm">
                  Invoice Generator <span className="text-red-500">*</span>
                </label>
                {/* <input
              name="invoices"
              value={formData.invoices}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm"
            /> */}
                <select
                  className="text-black h-[60px] w-full border border-gray-300 rounded px-3 py-4 text-xs text-left"
                  name="invoices"
                  value={formData.invoices}
                  onChange={handleChange}
                >
                  <option value="">Select Invoice</option>
                  <option value="Generate">Generate</option>
                  <option value="Don't Generate">Don't Generate</option>
                </select>
              </div>
            </div>
          </div>
          {/* <div className="flex justify-between w-[35%] mx-auto gap-2 mt-6">
            <button
              onClick={handleSubmit}
              className="bg-[#F28096] text-white px-6 py-2 rounded effect-btn"
            >
              Save
            </button>
            <button
              className="bg-[#FF0000] text-white px-6 py-2 rounded effect-btn"
              onClick={handleclose}
            >
              Close
            </button>
          </div> */}
          <div className="flex flex-col sm:flex-row justify-between w-full sm:w-[60%] lg:w-[35%] mx-auto gap-2 mt-6">
            
            <button
              className="bg-[#FF0000] text-white px-6 py-2 rounded effect-btn w-full sm:w-auto"
              onClick={handleclose}
            >
              Close
            </button>
            <button
              onClick={handleSubmit}
              className="bg-[#F28096] text-white px-6 py-2 rounded effect-btn w-full sm:w-auto"
            >
              {updatingMode.isUpdatingModeOn ? "Update" : "Save"}              
            </button>
          </div>
        </div>
      )}
      {fixTariffPermissions.listPermission && (
        <>
          <div>
            <h1 className="text-[31px] font-semibold text-center mt-3">
              Fix Tariff <span className="text-red-500">List</span>
            </h1>
          </div>

          <div className="p-4 w-full flex flex-col gap-4 items-center">
            <div className="w-full sm:w-[79%] lg:w-[77.3%] overflow-x-auto">
              <div className="min-w-[2500px]">
                <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
                  <div
                    className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[150px] shrink-0
  text-center"
                  >
                    <input type="checkbox" />
                    <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                      SL
                    </span>
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Company Name
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Booking Type
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Early Check-In Start Time
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Early Check-In End Time
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Amount
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Check-In Start Time
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Check-Out Ending Time
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Room Type
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Single Person Rate
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Double Person Rate
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Triple Person Rate
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Four Person Rate
                  </div>
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Gross Amount
                  </div>
                  {/* <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Tax%
              </div> */}
                  <div
                    className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                  >
                    Invoice Generator
                  </div>
                  {(fixTariffPermissions.editPermission ||
                    fixTariffPermissions.deletePermission) && (
                    <div
                      className="w-[150px] shrink-0
      text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      Action
                    </div>
                  )}
                </div>
                <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[430px] overflow-y-auto text-black">
                  {Array.isArray(fetchFixTypeData) &&
                    fetchFixTypeData.map((role, index) => (
                      <div
                        key={index}
                        className="flex items-center justify-between px-1 py-5 border-b last:border-b-0 hover:bg-gray-100 transition"
                      >
                        <div
                          className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          <input type="checkbox" />
                          <span className="lg:text-[13.7px]">{index + 1}</span>
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.companyName}
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.bookingType}
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {formatTheTime(
                            role.earlyCheckInStartTime[0],
                            role.earlyCheckInStartTime[1]
                          )}
                        </div>
                        {/* <div className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                      {formatTheTime(
                        role.earlyCheckInEndTime[0],
                        role.earlyCheckInEndTime[1]
                      )}
                    </div> */}
                        <div className="w-[150px] shrink-0 text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                          {Array.isArray(role.earlyCheckInEndTime) &&
                          role.earlyCheckInEndTime.length >= 2
                            ? formatTheTime(
                                role.earlyCheckInEndTime[0],
                                role.earlyCheckInEndTime[1]
                              )
                            : "--"}
                        </div>

                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.earlyCheckInAmount}
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.checkInTime[2]}-{role.checkInTime[1]}-
                          {role.checkInTime[0]} /{" "}
                          {formatTheTime(
                            role.checkInTime[3],
                            role.checkInTime[4]
                          )}
                        </div>
                        {/* <div className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                      {role.checkoutTime[2]}-{role.checkoutTime[1]}-
                      {role.checkoutTime[0]} /{" "}
                      {formatTheTime(
                        role.checkoutTime[3],
                        role.checkoutTime[4]
                      )}
                    </div> */}
                        <div className="w-[150px] shrink-0 text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                          {Array.isArray(role.checkoutTime) &&
                          role.checkoutTime.length >= 5 ? (
                            <>
                              {role.checkoutTime[2]}-{role.checkoutTime[1]}-
                              {role.checkoutTime[0]} /{" "}
                              {formatTheTime(
                                role.checkoutTime[3],
                                role.checkoutTime[4]
                              )}
                            </>
                          ) : (
                            "--"
                          )}
                        </div>

                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.roomType}
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.singlePersonRate}
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.doublePersonRate}
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.triplePersonRate}
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.fourPersonRate}
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.grossAmount}
                        </div>
                        {/* <div className="w-[9%] sm:w-[9%] lg:w-[7%] text-center text-[13.7px] font-medium">
                      {role.taxPercentage}%
                    </div> */}
                        <div
                          className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          {role.invoices}
                        </div>
                        <div
                          className="w-[150px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {fixTariffPermissions.editPermission && (
                            <MdEdit
                              onClick={() => {
                                const formatToTimeString = (timeArray) => {
                                  if (
                                    !Array.isArray(timeArray) ||
                                    timeArray.length < 2
                                  )
                                    return "";
                                  const [hours, minutes] = timeArray;
                                  return `${String(hours).padStart(
                                    2,
                                    "0"
                                  )}:${String(minutes).padStart(2, "0")}`;
                                };
                                const formatDateTimeLocal = (dateTimeArray) => {
                                  if (
                                    !Array.isArray(dateTimeArray) ||
                                    dateTimeArray.length < 5
                                  )
                                    return "";
                                  const [year, month, day, hour, minute] =
                                    dateTimeArray;
                                  // Note: month is 0-based in JS Date, so subtract 1
                                  const date = new Date(
                                    year,
                                    month - 1,
                                    day,
                                    hour,
                                    minute
                                  );
                                  const yyyy = date.getFullYear();
                                  const mm = String(
                                    date.getMonth() + 1
                                  ).padStart(2, "0");
                                  const dd = String(date.getDate()).padStart(
                                    2,
                                    "0"
                                  );
                                  const hh = String(date.getHours()).padStart(
                                    2,
                                    "0"
                                  );
                                  const min = String(
                                    date.getMinutes()
                                  ).padStart(2, "0");
                                  return `${yyyy}-${mm}-${dd}T${hh}:${min}`;
                                };
                                setFormData({
                                  companyName: role.companyName,
                                  bookingType: role.bookingType,
                                  // earlyCheckInStartTime: role.earlyCheckInStartTime,
                                  // earlyCheckInEndTime: role.earlyCheckInEndTime,
                                  earlyCheckInStartTime: formatToTimeString(
                                    role.earlyCheckInStartTime
                                  ),
                                  earlyCheckInEndTime: formatToTimeString(
                                    role.earlyCheckInEndTime
                                  ),
                                  earlyCheckInAmount: role.earlyCheckInAmount,
                                  checkInTime: formatDateTimeLocal(
                                    role.checkInTime
                                  ),
                                  checkoutTime: formatDateTimeLocal(
                                    role.checkoutTime
                                  ),
                                  roomType: role.roomType,
                                  singlePersonRate: role.singlePersonRate,
                                  doublePersonRate: role.doublePersonRate,
                                  triplePersonRate: role.triplePersonRate,
                                  fourPersonRate: role.fourPersonRate,
                                  // grossAmount: role.grossAmount,
                                  grossAmount: String(role.grossAmount),
                                  // taxPercentage: role.taxPercentage,
                                  invoices: role.invoices,
                                });
                                setUpdatingMode({
                                  isUpdatingModeOn: true,
                                  fixTypeData: role,
                                });
                                customScrollToTop(fixTariffContainerRef); 
                              }}
                              className="text-[#1E2D2B] cursor-pointer"
                              size={16}
                            />
                          )}
                          {fixTariffPermissions.deletePermission && (
                            <MdDelete
                              onClick={() => onDelete(role)}
                              className="text-[#F5002F] cursor-pointer"
                              size={16}
                            />
                          )}
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
