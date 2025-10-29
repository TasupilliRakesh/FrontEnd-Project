import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchHotelnameType } from "../../redux/reducers/RoomFacilitiesReducers/hotelnameTypeSlice";
// import { fetchEveryUser } from "../../redux/reducers/getEveryUser";
import DocumentPrinter from "../DocumentPrinter";
import { MdEdit } from "react-icons/md";
import {
  fetchRestaurantAdditionalType,
  postRestaurantAdditionalType,
  updateRestaurantAdditionalType,
  deleteRestaurantAdditionalType,
  resetAdditonalTypeReducer,
} from "../../redux/reducers/restrauntadditionalTypeSlice";
import { fetchEveryUser } from "../../redux/reducers/getEveryUser";
import statusCodes from "../../utils/statusCodes";
import { MdDelete } from "react-icons/md";
import { fetchBookingType } from "../../redux/reducers/bookingIdTypeSlice";
import { CiSearch } from "react-icons/ci";
import { fetchServices } from "../../redux/reducers/RoomFacilitiesReducers/servicesSlice";
import { fetchpaymentMode } from "../../redux/reducers/RoomFacilitiesReducers/paymentMode";
import { fetchpaymentStatus } from "../../redux/reducers/RoomFacilitiesReducers/paymentStatus";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchCheckinupdatebybookingidType } from "../../redux/reducers/checkinupdatebybookingidTypeSlice";
import { getPermissions } from "../../utils/permissions";
import { getAuthData } from "../../utils/userData";
import { customScrollToTop } from "../../utils/topScroller";

const RestaurantAdditional = ({restaurantContainerRef}) => {
  const location = useLocation();
  const reservedBookingItem = location.state;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { restaurantServicesPermissions } = getPermissions();
  const [printPage, setPrintPage] = useState(false);
  const [printDataDetails, setPrintDataDetails] = useState(null);
  const [isPostSuccess, setIsPostSuccess] = useState(false);
  const [isSaveDisabled, setIsSaveDisabled] = useState(false);
  const [iseditSaveDisabled, setIsEditSaveDisabled] = useState(true);
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const {
    fetchData: fetchData3,
    postData: postData3,
    deleteData: deleteData3,
    putData: putData3,
  } = useSelector((state) => state.rootReducer.restaurantadditionalTypeReducer);

  const {
    fetchrestaurantadditionalTypeData,
    restaurantadditionalTypeDataFetchStatus,
  } = fetchData3;
  const {
    postrestaurantadditionalTypeData,
    restaurantadditionalTypeDataPostStatus,
  } = postData3;
  const {
    deleterestaurantadditionalTypeData,
    restaurantadditionalTypeDataDeleteStatus,
  } = deleteData3;
  const {
    putrestaurantadditionalTypeData,
    restaurantadditionalTypeDataPutStatus,
  } = putData3;
  useEffect(() => {
    getData3();
  }, [dispatch]);

  const getData3 = () => {
    dispatch(fetchRestaurantAdditionalType());
  };

  useEffect(() => {
    getData2();
  }, [dispatch]);

  const getData2 = () => {
    dispatch(fetchHotelnameType());
  };
  // const dispatch = useDispatch();

  const {
    fetchData: fetchData2,
    postData: postData2,
    putData: putData2,
    deleteData: deleteData2,
  } = useSelector((state) => state.rootReducer.hotelnameTypeReducer);
  const { fetchHotelnameTypeData, hotelnameTypeDataFetchStatus } = fetchData2;

  useEffect(() => {
    const getBookingDetails = async () => {
      if (reservedBookingItem) {
        setFormData((prev) => ({
          ...prev,
          bookingId: reservedBookingItem.bookingId,
        }));

        try {
          const response = await dispatch(
            fetchCheckinupdatebybookingidType(reservedBookingItem.bookingId)
          ).unwrap();

          const checkIn = response.data.checkInDate?.split("T")[0] || "";
          const checkOut = response.data.checkOutDate?.split("T")[0] || "";

          setCheckInDate(checkIn);
          setCheckOutDate(checkOut);
        } catch (error) {
          console.error(" Error fetching booking type:", error);
        }
      }

      dispatch(fetchEveryUser());
    };

    getBookingDetails();
  }, [dispatch, reservedBookingItem]);
  useEffect(() => {
    if (reservedBookingItem?.bookingId) {
      setFormData((prev) => ({
        ...prev,
        bookingId: reservedBookingItem.bookingId,
      }));
    }
  }, [reservedBookingItem]);

  const getDateDifference = () => {
    if (checkOutDate) {
      // const date1 = new Date(checkInDate);
      // const date2 = new Date(checkOutDate);
      // const diffTime = date2 - date1;
      // const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      // return diffDays;
      const currentDate = new Date(); // Get today's date
      const checkout = new Date(checkOutDate);

      currentDate.setHours(0, 0, 0, 0);
      checkout.setHours(0, 0, 0, 0);

      const diffTime = checkout - currentDate;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      const finalDays = diffDays < 1 ? 1 : diffDays;

      return finalDays;
    }
    return 1;
  };

  const daysDifference = getDateDifference();
  // console.log("final difference",daysDifference);

  const [name, setName] = useState("");
  //filtering the records start
  const [searchRoomNo, setSearchRoomNo] = useState("");
  //filtering the records end
  const [bookingID, setBookingID] = useState("");
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const { allUsers } = useSelector(
    (state) => state.rootReducer.getEveryUserReducer
  );
  useEffect(() => {
    if (restaurantadditionalTypeDataPostStatus === statusCodes.SUCCESS) {
      setIsPostSuccess(true);
      getData3();
    }
  }, [restaurantadditionalTypeDataPostStatus]);
  useEffect(() => {
    getData3();
  }, [dispatch]);

  useEffect(() => {
    if (restaurantadditionalTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData3();
    }
  }, [restaurantadditionalTypeDataDeleteStatus]);
  useEffect(() => {
    if (restaurantadditionalTypeDataPutStatus === statusCodes.SUCCESS) {
      setIsPostSuccess(true);
      getData3();
    }
  }, [restaurantadditionalTypeDataPutStatus]);
  const onDelete = (role) => {
    const confirmStatus = confirm(
      "Do you want to trash the restaurant service details?"
    );
    if (confirmStatus) {
      dispatch(deleteRestaurantAdditionalType(role.restaurantAdditionId));
    }
  };
  const now = new Date();

  const [formData, setFormData] = useState({
    roomNo: "",
    presentPaid: "",
    guestName: "",
    remainingBalance: "",
    // companyName: "",
    paymentStatus: "",
    serviceType: "",
    payMode: "",
    bookingId: "HMR200",
    // roomType: "",
    perDay: "",
    charges: "",
    loggedInUsername: getAuthData().username,
    // bookingType: "",
    // username: getAuthData().userName,
    transactionDate: now.toISOString().split("T")[0],
    transactionTime: now.toTimeString().split(" ")[0],
  });

  const { fetchData: fetchData5 } = useSelector(
    (states) => states.rootReducer.bookingIdTypeReducer
  );
  const { fetchBookingTypeData, bookingTypeDataFetchStatus } = fetchData5;
  useEffect(() => {
    getData5();
  }, [dispatch]);
  const getData5 = () => dispatch(fetchBookingType());
  useEffect(() => {
    getData90();
  }, [dispatch]);
  const getData90 = () => dispatch(fetchCheckinupdatebybookingidType());
  const { fetchData: fetchData90 } = useSelector(
    (state) => state.rootReducer.checkinupdatebybookingidTypeReducer
  );
  const {
    fetchcheckinupdatebybookingidTypeData,
    checkinupdtaebybookingidTypeDataFetchStatus,
  } = fetchData90;

  useEffect(() => {
    if (checkinupdtaebybookingidTypeDataFetchStatus === statusCodes.SUCCESS) {
      const rooms = fetchcheckinupdatebybookingidTypeData?.data?.roomNumber;
      const roomsString = Array.isArray(rooms) ? rooms.join(",") : rooms;

      // Update selectedRooms as array
      const roomsArray = Array.isArray(rooms) ? rooms : roomsString?.split(",");

      setSelectedRooms(roomsArray);

      setFormData((prev) => ({
        ...prev,
        // companyName: fetchBookingTypeData.companyName,
        roomNo: roomsString,
        guestName: fetchcheckinupdatebybookingidTypeData?.data?.guestName,
        // roomType: fetchBookingTypeData.roomType,
        bookingType: fetchcheckinupdatebybookingidTypeData?.data?.bookingType,
      }));
      // console.log("name",fetchcheckinupdatebybookingidTypeData?.data?.guestName);
    }
  }, [checkinupdtaebybookingidTypeDataFetchStatus]);
  const handleRoomCheckboxChange = (e, roomNo) => {
    let updatedRooms;
    if (e.target.checked) {
      updatedRooms = [...selectedRooms, roomNo];
    } else {
      updatedRooms = selectedRooms.filter((r) => r !== roomNo);
    }
    setSelectedRooms(updatedRooms);
    setFormData((prev) => ({
      ...prev,
      reservationRoomNos: updatedRooms.join(","),
    }));
  };

  useEffect(() => {
    if (formData.serviceType === "") {
      setFormData((prev) => ({ ...prev, perDay: "", charges: "" }));
    } else {
      // console.log("ccd", formData.serviceType, fetchServicesData);
      const data = fetchServicesData.find(
        (item) => item.serviceName === formData.serviceType
      );
      // console.log(".....data of the add..........",data);
      // setFormData((prev) => ({
      //   ...prev,
      //   perDay: data?.amount ?? 0,
      //   charges: data?.amount ?? 0,
      // }));
      if (data?.calculationToggle === false) {
        setFormData((prev) => ({
          ...prev,
          perDay: data?.amount ?? 0,
          charges: data?.amount ?? 0,
        }));
      } else if (data?.calculationToggle === true) {
        // console.log(" calculationToggle is TRUE,");

        // const newCharges = (data?.amount ?? 0) * 2;
        const perDay = data?.amount ?? 0;
        // console.log("newcharges difference",daysDifference);
        const newCharges = daysDifference * perDay;

        setFormData((prev) => ({
          ...prev,
          perDay: perDay,
          charges: newCharges,
        }));
      }
    }
  }, [formData.serviceType]);

  useEffect(() => {
    if (formData.serviceType === "") {
      setFormData((prev) => ({ ...prev, perDay: "", charges: "" }));
    } else {
      const data = fetchHotelnameTypeData.find(
        (item) => item.hotelName === formData.serviceType
      );
      // setFormData((prev) => ({
      //   ...prev,
      //   perDay: data?.amount ?? 0,
      //   charges: data?.amount ?? 0,
      // }));
      if (data?.calculationToggle === false) {
        setFormData((prev) => ({
          ...prev,
          perDay: data?.amount ?? 0,
          charges: data?.amount ?? 0,
        }));
      } else if (data?.calculationToggle === true) {
        // const newCharges = (data?.amount ?? 0) * 2;
        const perDay = data?.amount ?? 0;
        const newCharges = daysDifference * perDay;

        setFormData((prev) => ({
          ...prev,
          perDay: perDay,
          charges: newCharges,
        }));
      }
    }
  }, [formData.serviceType]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    const numberFields = [
      "perDay",
      "charges",
      "presentPaid",
      "remainingBalance",
    ];
    if (numberFields.includes(name)) {
      if (/^\d*$/.test(value)) {
        setFormData((prevData) => ({
          ...prevData,
          [name]: numberFields.includes(name)
            ? value === ""
              ? ""
              : Number(value)
            : value,
        }));
      }
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    if (name === "bookingID" && value !== "") {
      setBookingID(value);
      dispatch(fetchBookingType(value));
    }
  };
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData(prev => ({
  //     ...prev,
  //     [name]: value
  //   }));
  // };

  const handleSave = (e) => {
    e.preventDefault();
    const transactionDateTime = `${formData.transactionDate}T${formData.transactionTime}`;
    const updatedData = {
      ...formData,
      transactionDateTime: transactionDateTime,
    };
    // dispatch(postAdditionalType(formData));
    //  const service =confirm (`Please confirm add this  user   data   to additional service details `)
    // dispatch(
    //   postAdditionalType({
    //     ...formData,
    //     bookingId: bookingID,
    //   })
    // );
    const confirmStatus = confirm("Do you want to save the data?");
    if (confirmStatus) {
      dispatch(postRestaurantAdditionalType(updatedData));
      setPrintDataDetails(updatedData);
      setFormData({
        presentPaid: "",

        remainingBalance: "",
        paymentStatus: "",
        serviceType: "",
        payMode: "",

        perDay: "",
        bookingId: "",
        charges: "",        
        transactionDate: "",
        transactionTime: "",
      });
    }
  };
  // const handleSave = (e) => {
  //   e.preventDefault();
  //   console.log("Form Data being submitted:", formData);

  //   if (updatingMode.isUpdatingModeOn) {
  //     dispatch(
  //       updateAdditionalType({
  //         additionalId: updatingMode.additionalTypeData.additionalServiceId,
  //         ...formData,
  //       })
  //     );
  //   } else {
  //     dispatch(postAdditionalType(formData));
  //   }
  //   setName("");
  // };
  useEffect(() => {
    if (allUsers && allUsers.length > 0 && !formData.loggedInUsername) {
      setFormData((prev) => ({
        ...prev,
        loggedInUsername: allUsers[0].userName,
      }));
    }
  }, [allUsers]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const transactionDateTime = `${formData.transactionDate}T${formData.transactionTime}`;
    const updatedData = {
      ...formData,
      transactionDateTime: transactionDateTime,
    };
    const didConfirm = confirm("Do you want to update the data?");
    if (didConfirm) {
      setPrintDataDetails(formData);
      dispatch(
        updateRestaurantAdditionalType({
          restaurantAdditionId:
            updatingMode.restaurantadditionalTypeData.restaurantAdditionId,
          ...updatedData,
        })
      );
    }
    setUpdatingMode({ isUpdatingModeOn: false });
    setFormData({
      // reservationRoomNos: "",
      presentPaid: "",
      // guestName: "",
      remainingBalance: "",
      paymentStatus: "",
      serviceType: "",
      payMode: "",
      // roomType: "",
      // companyName: "",
      bookingId: "",
      perDay: "",
      charges: "",
      // bookingType: "",      
      transactionDate: "",
      transactionTime: "",
    });
    setIsEditSaveDisabled(true);
    setIsSaveDisabled(false);
  };

  useEffect(() => {
    return () => {
      dispatch(resetAdditonalTypeReducer());
    };
  }, []);

  // Search panel state
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const { fetchData: fetchData6 } = useSelector(
    (state) => state.rootReducer.blinkingtimeTypeReducer
  );
  const { fetchBlinkingTimeTypeData } = fetchData6;
  //service type start
  const { fetchData: fetchData7 } = useSelector(
    (state) => state.rootReducer.servicesReducer
  );
  // console.log("yyu", fetchData7);
  const { fetchServicesData, servicesDataFetchStatus } = fetchData7;
  useEffect(() => {
    getData7();
  }, [dispatch]);

  const getData7 = () => {
    dispatch(fetchServices());
  };
  //service type   end

  //payment mode start
  const { fetchData: fetchData8 } = useSelector(
    (state) => state.rootReducer.paymentMode
  );
  const { fetchpaymentModeData, paymentModeDataFetchMode } = fetchData8;
  useEffect(() => {
    getData8();
  }, [dispatch]);

  const getData8 = () => {
    dispatch(fetchpaymentMode());
  };
  //payment mode end

  //payment status here   start
  const { fetchData: fetchData9 } = useSelector(
    (state) => state.rootReducer.paymentStatus
  );
  const { fetchpaymentStatusData, paymentStatusDataFetchStatus } = fetchData9;
  const getData9 = () => {
    dispatch(fetchpaymentStatus());
  };
  useEffect(() => {
    getData9();
  }, []);
  //payment status end

  const [formDataFilter, setFormDataFilter] = useState(
    formData.bookingId || reservedBookingItem?.bookingId || ""
  );
  // const handleFilterChange =(e )=>{
  // setFormDataFilter   (e .target .value );
  // };
  const getFilteredData = () => {
    if (!formDataFilter) {
      return "";
    }
    return fetchAdditionalTypeData.filter(
      (item) => item.bookingId === formDataFilter
    );
    //setFormDataFilter (getFilteredData  () )
  };
  // console.log("filtered data   ", getFilteredData());

  useEffect(() => {
    // console.log("rembaluseeffect", formData.charges);
    if (formData.charges !== undefined && formData.presentPaid !== undefined) {
      const remBal =
        formData.charges - formData.presentPaid < 0
          ? 0
          : formData.charges - formData.presentPaid;
      // console.log("rembal", remBal);
      setFormData((prev) => ({ ...prev, remainingBalance: remBal }));
    }
  }, [formData.charges, formData.presentPaid]);
  return (
    <div className="w-[80%] bg-[#252525] mx-auto pt-6 pb-6 pl-2 pr-2  shadow-2xl">
      <h1 className="text-white text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6">
        Restaurant Additional <span className="text-red-500">Service Page</span>
      </h1>
      {printPage && (
        <DocumentPrinter
          onPrinted={() => setPrintPage(false)}
          content={printDataDetails}
          fromPage={"restaurantServices"}
        />
      )}
      {(restaurantServicesPermissions.addPermission ||
        (restaurantServicesPermissions.editPermission &&
          updatingMode.isUpdatingModeOn)) && (
        <>
          <div className="flex m-auto w-full sm:w-[89%] lg:w-[70%] flex-wrap gap-4 sm:p-4 rounded justify-between text-white">
            <div className="w-full sm:w-full lg:w-[39%]">
              {/* <label className="font-medium text-sm">
            Room No <span className="text-red-500">*</span>
          </label> */}
              <div className="flex justify-between">
                <label className="font-medium text-[11px] sm:text-sm">
                  Room No <span className="text-red-500">*</span>
                </label>
                {/* <button
              type="button"
              onClick={() => setShowSearchPanel(true)}
              className="text-[11px] sm:text-sm text-red-500"
            >
              History
            </button> */}
              </div>
              <input
                name="roomNo"
                value={formData.roomNo}
                onChange={handleChange}
                required
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Eg: 103"
                // readOnly
              />
            </div>
            {showSearchPanel && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                <div className="bg-white p-4 rounded-lg w-full max-w-2xl">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-black">
                      Search Room No.
                    </h2>
                    <button
                      onClick={() => setShowSearchPanel(false)}
                      className="text-white bg-red-500 px-3 py-1 rounded text-sm"
                    >
                      Close
                    </button>
                  </div>

                  <div className="border-2 flex pr-3 pl-3 justify-center items-center border-gray-300 mb-4">
                    <CiSearch className="text-black" />
                    <input
                      type="text"
                      value={searchRoomNo}
                      onChange={(e) => setSearchRoomNo(e.target.value)}
                      className="focus:outline-none text-black px-3 w-full"
                      placeholder="Search Room No."
                    />
                  </div>

                  <div className="p-4 w-full flex flex-col gap-4 overflow-auto">
                    <div className="w-full sm:w-[79%] lg:w-auto sm:overflow-x-auto overflow-x-auto lg:overflow-visible">
                      <div className="min-w-[1790px]">
                        {/* Table Header */}
                        <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
                          <div
                            className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center"
                          >
                            <input type="checkbox" />
                            <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                              SL
                            </span>
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Room No
                          </div>
                          {/* <div className="w-[29%] sm:w-[23%] lg:w-[20%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                        Logged In <br />
                        UserName
                      </div> */}
                          {/* <div className="w-[29%] sm:w-[23%] lg:w-[20%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                        Booking Type
                      </div> */}
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Present <br />
                            Paid
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Guest Name
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Remind <br />
                            Balance
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Payment <br />
                            Status
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Service Type
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Payment Mode
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Per Day
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Charges
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Transaction <br />
                            Date
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            Transaction <br />
                            Time
                          </div>
                          <div
                            className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            BookingID
                          </div>
                          {(restaurantServicesPermissions.editPermission ||
                            restaurantServicesPermissions.deletePermission) && (
                            <div
                              className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                            >
                              Action
                            </div>
                          )}
                        </div>

                        <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
                          {Array.isArray(fetchAdditionalTypeData) &&
                            fetchAdditionalTypeData
                              .filter((role) =>
                                role.roomNo
                                  ?.toString()
                                  .toLowerCase()
                                  .includes(searchRoomNo.toLowerCase())
                              )
                              .map((role, index) => (
                                <div
                                  className="flex items-center justify-between px-1 py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                                  key={index}
                                >
                                  <div
                                    className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                                  >
                                    <input type="checkbox" />
                                    <span className="lg:text-[13.7px]">
                                      {index + 1}
                                    </span>
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.roomNo}
                                  </div>
                                  {/* <div className="w-[29%] sm:w-[23%] lg:w-[20%] text-center text-[13.7px] font-medium">
                                {role.loggedUserName}
                              </div> */}
                                  {/* <div className="w-[29%] sm:w-[23%] lg:w-[20%] text-center text-[13.7px] font-medium">
                                {role.bookingType}
                              </div> */}
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.presentPaid}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.guestName}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.remainingBalance}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.paymentStatus}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.serviceType}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.payMode}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.perDay}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.charges}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.transactionDate}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.transactionTime}
                                  </div>
                                  <div
                                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                  >
                                    {role.bookingId}
                                  </div>
                                  {(restaurantServicesPermissions.editPermission ||
                                    restaurantServicesPermissions.deletePermission) && (
                                    <div
                                      className=" w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                                    >
                                      <MdEdit
                                        onClick={() => {
                                          setIsPostSuccess(false);
                                          setFormData({
                                            roomNo: role.roomNo,
                                            presentPaid: role.presentPaid,
                                            guestName: role.guestName,
                                            remainingBalance:
                                              role.remainingBalance,
                                            paymentStatus: role.paymentStatus,
                                            serviceType: role.serviceType,
                                            checkoutTime: role.checkoutTime,
                                            payMode: role.payMode,
                                            // bookingType: role.bookingType,
                                            // loggedUserName: role.loggedUserName,
                                            perDay: role.perDay,
                                            transactionDate:
                                              role.transactionDate,
                                            transactionTime:
                                              role.transactionTime,
                                            charges: role.charges,
                                            bookingId: role.bookingId,
                                            // roomType: role.roomType,
                                            // loggedInUser: role.loggedInUser,
                                          });
                                          setUpdatingMode({
                                            isUpdatingModeOn: true,
                                            additionalTypeData: role,
                                          });
                                          window.scrollTo({
                                            top: 0,
                                            behavior: 'smooth'
                                          });
                                        }}
                                        className="text-[#1E2D2B] cursor-pointer"
                                        size={16}
                                      />
                                      <MdDelete
                                        onClick={() => onDelete(role)}
                                        className="text-[#F5002F] cursor-pointer"
                                        size={16}
                                      />
                                    </div>
                                  )}
                                </div>
                              ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Present Paid <span className="text-red-500">*</span>
              </label>
              <input
                name="presentPaid"
                value={formData.presentPaid}
                required
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Eg: 6000 "
              />
            </div>

            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Guest Name <span className="text-red-500">*</span>
              </label>
              <input
                name="guestName"
                value={formData.guestName}
                required
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Eg: Rakesh "
                // readOnly
              />
            </div>

            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Remaining Balance <span className="text-red-500">*</span>
              </label>
              <input
                name="remainingBalance"
                value={formData.remainingBalance}
                required
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Eg: 7000 "
              />
            </div>

            <div className="w-full sm:w-[48%] lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Booking ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] sm:text-sm"
                name="bookingId"
                onChange={handleChange}
                value={
                  formData.bookingId || reservedBookingItem?.bookingId || ""
                }
                placeholder="Enter Booking ID"
                required
                // readOnly
              />
            </div>
            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Payment Status <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.paymentStatus}
                name="paymentStatus"
                required
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded py-2 text-[8px] sm:text-[11px]"
              >
                <option value="" disabled>
                  Select Payment Status
                </option>

                {fetchpaymentStatusData &&
                  Array.isArray(fetchpaymentStatusData) &&
                  fetchpaymentStatusData.map((payment, index) => (
                    <option key={index} value={payment.name}>
                      {payment.name}
                    </option>
                  ))}
              </select>
            </div>

            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Service Type <span className="text-red-500">*</span>
              </label>
              {/* <input
            value ={formData.serviceType}
            name   ="serviceType"
            required
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            placeholder="Eg: Online   "
          /> */}
              <select
                value={formData.serviceType}
                name="serviceType"
                required
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded py-2 text-[8px] sm:text-[11px]"
              >
                <option value="">--Select Service Type--</option>

                {fetchHotelnameTypeData &&
                  Array.isArray(fetchHotelnameTypeData) &&
                  fetchHotelnameTypeData.map((serviceItem, index) => (
                    <option key={index} value={serviceItem.hotelName}>
                      {serviceItem.hotelName}
                    </option>
                  ))}
              </select>
            </div>

            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Payment Mode <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.payMode}
                name="payMode"
                required
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded py-2 text-[8px] sm:text-[11px]"
              >
                <option value="" disabled>
                  Select Payment Mode
                </option>

                {fetchpaymentModeData &&
                  Array.isArray(fetchpaymentModeData) &&
                  fetchpaymentModeData.map((payment, index) => (
                    <option key={index} value={payment.name}>
                      {payment.name}
                    </option>
                  ))}
              </select>
            </div>

            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Per Day <span className="text-red-500">*</span>
              </label>
              <input
                name="perDay"
                value={formData.perDay}
                required
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                placeholder="Eg: 6000   "
              />
            </div>

            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Charges <span className="text-red-500">*</span>
              </label>
              <input
                name="charges"
                value={formData.charges}
                required
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[12.5px] sm:text-sm"
                placeholder="Eg: Online   "
              />
            </div>

            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Transaction Date <span className="text-red-500">*</span>
              </label>
              <input
                name="transactionDate"
                value={formData.transactionDate}
                required
                // readOnly
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-2 py-2 text-[12.5px] sm:text-sm"
                type="date"
              />
            </div>

            {/* <div className="w-full sm:w-full lg:w-[39%]">
          <label className="font-medium text-[11px] sm:text-sm">
            Transaction Time <span className="text-red-500">*</span>
          </label>
          <input
            name="transactionTime"
            value={formData.transactionTime}
            required
            readOnly
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-2 py-2 text-[12.5px] sm:text-sm"
            type="time"
          />
        </div> */}
            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Transaction Time <span className="text-red-500">*</span>
              </label>
              <input
                name="transactionTime"
                value={formData.transactionTime}
                required
                // readOnly
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-2 py-2 text-[12.5px] sm:text-sm"
                type="time"
              />
            </div>
            <div className="w-full sm:w-full lg:w-[39%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Logged In Username <span className="text-red-500">*</span>
              </label>
              <select
                name="loggedInUsername"
                value={formData.loggedInUsername}
                className="w-full border text-black border-gray-300 rounded py-2 text-[11px] sm:text-sm"
                // onChange={(e) => setLoggedInUserName(e.target.value)}
                onChange={handleChange}
              >
                {allUsers &&
                  Array.isArray(allUsers) &&
                  allUsers.map((user, i) => (
                    <option value={user.userName} key={i}>
                      {user.userName}
                    </option>
                  ))}
              </select>
            </div>

            {/* <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-sm">
            Booking ID <span className="text-red-500">*</span>
          </label >
          <select
            className ="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name   ="bookingID"
            onChange ={handleChange }
            value ={formData   .bookingId }
          >
            
            {reservedBookingItem && (
              <option value={reservedBookingItem.bookingId}>
                {reservedBookingItem.bookingId}
              </option >
            )}
          </select >
        </div > */}
          </div>

          <div className="flex flex-wrap justify-evenly sm:justify-center gap-4 mt-6">            
            <button
              className="text-white bg-[#FF0000] px-6 py-2 rounded effect-btn"
              onClick={() => navigate("/dashboardCalender")}
            >
              Close
            </button>
            <button
              onClick={handleSave}
              // className="text-white bg-[#EF6782] px-6 py-2 rounded effect-btn"
              className={`${
                isSaveDisabled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#EF6782] effect-btn"
              } rounded-sm text-white px-6 py-2`}
              hidden={isSaveDisabled}
            >
              Save
            </button>
            <button
              onClick={handleUpdate}
              // className="text-white bg-[#00C4DC] px-6 py-2 rounded effect-btn"
              className={`${
                iseditSaveDisabled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-[#00C4DC] effect-btn"
              } rounded-sm text-white px-6 py-2`}
              // onClick={handleUpdate}
              hidden={iseditSaveDisabled}
            >
              Update
            </button>
            {printDataDetails !== null && isPostSuccess && (
              <button
                type="button"
                className="effect-btn bg-[#00AF8A] text-white px-6 py-1 rounded"
                onClick={() => setPrintPage(true)}
              >
                Print Receipt
              </button>
            )}
          </div>
        </>
      )}
      {restaurantServicesPermissions.listPermission && (
        <div className="p-4 w-full flex flex-col gap-4  overflow-auto">
          <div className="w-full sm:w-[79%] lg:w-auto sm:overflow-x-auto overflow-x-auto lg:overflow-visible">
            <div className="min-w-[1900px]">
              <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
                <div
                  className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center"
                >
                  <input type="checkbox" />
                  <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                    SL
                  </span>
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Room No
                </div>
                {/* <div className="w-[29%] sm:w-[23%] lg:w-[20%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Logged In <br />
                UserName
              </div> */}
                {/* <div className="w-[29%] sm:w-[23%] lg:w-[20%] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Booking Type
              </div> */}
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Present <br />
                  Paid
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Guest Name
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Remind <br />
                  Balance
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Payment <br />
                  Status
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Service Type
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Payment Mode
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Per Day
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Charges
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Transaction
                  <br /> Date / Time
                </div>
                {/* <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Transaction <br />
                Time
              </div> */}
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  BookingID
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Logged UserName
                </div>
                {(restaurantServicesPermissions.editPermission ||
                  restaurantServicesPermissions.deletePermission) && (
                  <div
                    className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                  >
                    Action
                  </div>
                )}
              </div>
              <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
                {/* {Array.isArray(fetchrestaurantadditionalTypeData) &&
                        fetchrestaurantadditionalTypeData
                          .filter((role) =>
                            role.reservationRoomNos
                              ?.toString()
                              .toLowerCase()
                              .includes(searchRoomNo.toLowerCase())
                          )
                          .map((role, index) => ( */}
                {fetchrestaurantadditionalTypeData &&
                  Array.isArray(fetchrestaurantadditionalTypeData) &&
                  fetchrestaurantadditionalTypeData
                    .filter(
                      (item) =>
                        item.bookingId === reservedBookingItem?.bookingId
                    )
                    .map((role, index) => (
                      <div
                        className="flex items-center justify-between px-1 py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                        key={index}
                      >
                        <div
                          className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                        >
                          <input type="checkbox" />
                          <span className="lg:text-[13.7px]">{index + 1}</span>
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.roomNo}
                        </div>
                        {/* <div className="w-[29%] sm:w-[23%] lg:w-[20%] text-center text-[13.7px] font-medium">
                                {role.loggedUserName}
                              </div> */}
                        {/* <div className="w-[29%] sm:w-[23%] lg:w-[20%] text-center text-[13.7px] font-medium">
                                {role.bookingType}
                              </div> */}
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.presentPaid}
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.guestName}
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.remainingBalance}
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.paymentStatus}
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.serviceType}
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.payMode}
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.perDay}
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.charges}
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.transactionDateTime}
                        </div>
                        {/* <div
                                className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                              >
                                {role.transactionTime}
                              </div> */}
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.bookingId}
                        </div>
                        <div
                          className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                        >
                          {role.loggedInUsername}
                        </div>
                        {(restaurantServicesPermissions.editPermission ||
                          restaurantServicesPermissions.deletePermission) && (
                          <div
                            className="w-[91px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                          >
                            {restaurantServicesPermissions.editPermission && (
                              <MdEdit
                                onClick={() => {
                                  setIsPostSuccess(false);
                                  // const [transactionDate, transactionTime] = role.transactionDateTime.split('T');
                                  const [transactionDate, transactionTime] =
                                    role.transactionDateTime
                                      ? role.transactionDateTime.split("T")
                                      : ["", ""];
                                  setFormData({
                                    roomNo: role.roomNo,
                                    presentPaid: role.presentPaid,
                                    guestName: role.guestName,
                                    remainingBalance: role.remainingBalance,
                                    paymentStatus: role.paymentStatus,
                                    serviceType: role.serviceType,
                                    checkoutTime: role.checkoutTime,
                                    payMode: role.payMode,
                                    // bookingType: role.bookingType,
                                    // loggedUserName: role.loggedUserName,
                                    perDay: role.perDay,
                                    transactionDate: transactionDate,
                                    transactionTime: transactionTime,
                                    charges: role.charges,
                                    bookingId: role.bookingId,
                                    loggedInUsername: role.loggedInUsername,
                                    // roomType: role.roomType,
                                    // loggedInUser: role.loggedInUser,
                                  });

                                  setUpdatingMode({
                                    isUpdatingModeOn: true,
                                    restaurantadditionalTypeData: role,
                                  });
                                  setIsSaveDisabled(true);
                                  setIsEditSaveDisabled(false);
                                  customScrollToTop(restaurantContainerRef); 
                                }}
                                className="text-[#1E2D2B] cursor-pointer"
                                size={16}
                              />
                            )}
                            {restaurantServicesPermissions.deletePermission && (
                              <MdDelete
                                onClick={() => onDelete(role)}
                                className="text-[#F5002F] cursor-pointer"
                                size={16}
                              />
                            )}
                          </div>
                        )}
                      </div>
                    ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantAdditional;
