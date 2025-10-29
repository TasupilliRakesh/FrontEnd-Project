import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdEdit } from "react-icons/md";
import {
  fetchAdditionalType,
  deleteAdditionalType,
  postAdditionalType,
  updateAdditionalType,
  resetAdditionalReducers,
} from "../../redux/reducers/additionalTypeSlice";
import { getAuthData } from "../../utils/userData";
import { fetchEveryUser } from "../../redux/reducers/getEveryUser";
import statusCodes from "../../utils/statusCodes";
import { MdDelete } from "react-icons/md";
import { fetchBookingType } from "../../redux/reducers/bookingIdTypeSlice";
import { CiSearch } from "react-icons/ci";
import { fetchBlinkingTimeType } from "../../redux/reducers/RoomFacilitiesReducers/blinkingtimeTypeSlice";
import { fetchServices } from "../../redux/reducers/RoomFacilitiesReducers/servicesSlice";
import { fetchpaymentMode } from "../../redux/reducers/RoomFacilitiesReducers/paymentMode";
import { fetchpaymentStatus } from "../../redux/reducers/RoomFacilitiesReducers/paymentStatus";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchCheckinupdatebybookingidType } from "../../redux/reducers/checkinupdatebybookingidTypeSlice";
import DocumentPrinter from "../DocumentPrinter";
import { customScrollToTop } from "../../utils/topScroller";

const AdditionalService = ({additionalContainerRef}) => {
  const location = useLocation();
  const reservedBookingItem = location.state;
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isSaveDisabled, setIsSaveDisabled] = useState(false);
  const [iseditSaveDisabled, setIsEditSaveDisabled] = useState(true);
  const [checkInDate, setCheckInDate] = useState("");
  const [checkOutDate, setCheckOutDate] = useState("");
  const [printPage, setPrintPage] = useState(false);
  const [printDataDetails, setPrintDataDetails] = useState(null);
  const [isPostSuccess, setIsPostSuccess] = useState(false);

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
          // console.error(" Error fetching booking type:", error);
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

      // console.log(" Days between Check-In and Check-Out:", diffDays);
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

  const [name, setName] = useState("");
  //filtering the records start
  const [searchRoomNo, setSearchRoomNo] = useState("");
  //filtering the records end
  const [bookingID, setBookingID] = useState("");
  const [selectedRooms, setSelectedRooms] = useState([]);
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });

  const { fetchData, deleteData, putData, postData } = useSelector(
    (states) => states.rootReducer.additionalTypeReducer
  );
  const { fetchAdditionalTypeData, additionalTypeDataFetchStatus } = fetchData;
  const { deleteAdditionalTypeData, additionalTypeDataDeleteStatus } =
    deleteData;
  const { putAdditionalTypeData, additionalTypeDataPutStatus } = putData;
  const { postAdditionalTypeData, additionalTypeDataPostStatus } = postData;
  const { allUsers } = useSelector(
    (state) => state.rootReducer.getEveryUserReducer
  );
  useEffect(() => {
    if (additionalTypeDataPostStatus === statusCodes.SUCCESS) {
      setIsPostSuccess(true);
      getData();
    }
  }, [additionalTypeDataPostStatus]);
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchAdditionalType());
  };
  useEffect(() => {
    if (additionalTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [additionalTypeDataDeleteStatus]);
  useEffect(() => {
    if (additionalTypeDataPutStatus === statusCodes.SUCCESS) {
      setIsPostSuccess(true);
      getData();
    }
  }, [additionalTypeDataPutStatus]);
  const onDelete = (role) => {
    const didConfirm = confirm("Do you want to move the data to trash?");
    if (didConfirm) {
      dispatch(deleteAdditionalType(role.additionalServiceId));
    }
  };
  const now = new Date();

  const [formData, setFormData] = useState({
    reservationRoomNos: "",
    presentPaid: "",
    guestName: "",
    balance: "",
    // companyName: "",
    paymentStatus: "",
    serviceType: "",
    paymentModes: "",
    bookingId: "HMR200",
    // roomType: "",
    perDay: "",
    charges: "",
    // bookingType: "",
    // username: getAuthData().userName,
    transactionDate: now.toISOString().split("T")[0],
    transactionTime: now.toTimeString().split(" ")[0],
    loggedUserName: getAuthData().username,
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
  // useEffect (()=>{
  //   if (bookingTypeDataFetchStatus === statusCodes.SUCCESS) {
  //     setFormData(prev => ({
  //       ...prev,
  //       companyName: fetchBookingTypeData.companyName,
  //       reservationRoomNos: fetchBookingTypeData.reservationRoomNos,
  //       guestName: fetchBookingTypeData.guestName,
  //       // phoneNumber: fetchBookingTypeData.phone,
  //       // remark: fetchBookingTypeData.remark,
  //       // reference: fetchBookingTypeData.reference,

  //       roomType: fetchBookingTypeData.roomType,
  //       bookingType:fetchBookingTypeData.bookingType,
  //     }));
  //   }
  // }, [bookingTypeDataFetchStatus]);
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
        reservationRoomNos: roomsString,
        guestName: fetchcheckinupdatebybookingidTypeData?.data?.guestName,
        // roomType: fetchBookingTypeData.roomType,
        bookingType: fetchcheckinupdatebybookingidTypeData?.data?.bookingType,
      }));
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
      const data = fetchServicesData.find(
        (item) => item.serviceName === formData.serviceType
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
    const numberFields = ["perDay", "charges", "presentPaid", "balance"];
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
    const didConfirm = confirm("Do you want to save the data?");
    if (didConfirm) {
      dispatch(postAdditionalType(formData));
      setPrintDataDetails(formData);
    }
    setFormData({
      presentPaid: "",
      balance: "",
      paymentStatus: "",
      serviceType: "",
      paymentModes: "",
      perDay: "",
      bookingId: "",
      charges: "",
      transactionDate: "",
      transactionTime: "",
    });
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
  const handleUpdate = (e) => {
    e.preventDefault();
    const didConfirm = confirm("Do you want to update the data?");
    if (didConfirm) {
      setPrintDataDetails(formData);
      dispatch(
        updateAdditionalType({
          additionalId: updatingMode.additionalTypeData.additionalServiceId,
          ...formData,
        })
      );
      setFormData({
        // reservationRoomNos: "",
        presentPaid: "",
        // guestName: "",
        balance: "",
        paymentStatus: "",
        serviceType: "",
        paymentModes: "",
        // roomType: "",
        // companyName: "",
        bookingId: "",
        perDay: "",
        charges: "",
        // bookingType: "",
        // loggedUserName: "",
        transactionDate: "",
        transactionTime: "",
      });
      setUpdatingMode({ isUpdatingModeOn: false });
    }
  };

  useEffect(() => {
    if (additionalTypeDataPostStatus === statusCodes.ERROR) {
      alert(postAdditionalTypeData);
    } else if (additionalTypeDataPostStatus === statusCodes.SUCCESS) {
      alert("Data posted Successfully!");
    }
  }, [additionalTypeDataPostStatus]);
  useEffect(() => {
    if (additionalTypeDataDeleteStatus === statusCodes.ERROR) {
      alert(deleteAdditionalTypeData);
    } else if (additionalTypeDataDeleteStatus === statusCodes.SUCCESS) {
      alert("Data deleted Successfully!");
    }
  }, [additionalTypeDataDeleteStatus]);
  useEffect(() => {
    if (additionalTypeDataPutStatus === statusCodes.ERROR) {
      alert(putAdditionalTypeData);
    } else if (additionalTypeDataPutStatus === statusCodes.SUCCESS) {
      alert("Data Updated Successfully!");
    }
  }, [additionalTypeDataPutStatus]);

  useEffect(() => {
    return () => {
      // console.log('resetting all the reducers')
      dispatch(resetAdditionalReducers());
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

  useEffect(() => {
    if (formData.charges !== undefined && formData.presentPaid !== undefined) {
      const remBal =
        formData.charges - formData.presentPaid < 0
          ? 0
          : formData.charges - formData.presentPaid;
      setFormData((prev) => ({ ...prev, balance: remBal }));
    }
  }, [formData.charges, formData.presentPaid]);
  return (
    <div className="w-[80%] bg-[#252525] mx-auto pt-6 pb-6 pl-2 pr-2  shadow-2xl">
      <h1 className="text-white text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6">
        Additional <span className="text-red-500">Service Page</span>
      </h1>
      {printPage && (
        <DocumentPrinter
          onPrinted={() => setPrintPage(false)}
          content={printDataDetails}
          fromPage={"additionalServices"}
        />
      )}
      <div className="flex m-auto w-full sm:w-[89%] lg:w-[70%] flex-wrap gap-4 sm:p-4 rounded justify-between text-white">
        <div className="w-full sm:w-full lg:w-[39%]">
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
            name="reservationRoomNos"
            value={formData.reservationRoomNos}
            onChange={handleChange}
            required
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            placeholder="Eg: 103"
            readOnly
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
                      <div
                        className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                      >
                        Action
                      </div>
                    </div>

                    <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
                      {Array.isArray(fetchAdditionalTypeData) &&
                        fetchAdditionalTypeData
                          .filter((role) =>
                            role.reservationRoomNos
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
                                {role.reservationRoomNos}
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
                                {role.balance}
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
                                {role.paymentModes}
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
                              <div
                                className="w-[91px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                              >
                                <MdEdit
                                  onClick={() => {
                                    setIsPostSuccess(false);
                                    setFormData({
                                      reservationRoomNos:
                                        role.reservationRoomNos,
                                      presentPaid: role.presentPaid,
                                      guestName: role.guestName,
                                      balance: role.balance,
                                      paymentStatus: role.paymentStatus,
                                      serviceType: role.serviceType,
                                      checkoutTime: role.checkoutTime,
                                      paymentModes: role.paymentModes,
                                      // bookingType: role.bookingType,
                                      // loggedUserName: role.loggedUserName,
                                      perDay: role.perDay,
                                      transactionDate: role.transactionDate,
                                      transactionTime: role.transactionTime,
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
            readOnly
          />
        </div>

        <div className="w-full sm:w-full lg:w-[39%]">
          <label className="font-medium text-[11px] sm:text-sm">
            Remaining Balance <span className="text-red-500">*</span>
          </label>
          <input
            name="balance"
            value={formData.balance}
            required
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            placeholder="Eg: 7000 "
          />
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
            className="text-black w-full border border-gray-300 rounded py-2 text-[8px] sm:text-sm"
          >
            <option value="">--Select Service Type--</option>

            {fetchServicesData &&
              Array.isArray(fetchServicesData) &&
              fetchServicesData.map((serviceItem, index) => (
                <option key={index} value={serviceItem.serviceName}>
                  {serviceItem.serviceName}
                </option>
              ))}
          </select>
        </div>

        {/* <div className ="w-full sm:w-[48%] lg:w-[39%]">
          <label className ="font-medium text-sm">
            Payment Status <span className="text-red-500">*</span>
          </label >
          <input
            name   ="paymentStatus"
            value ={formData.paymentStatus}
            required
            onChange ={handleChange}
            className ="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            placeholder ="Eg: Pending "
          />
        </div > */}
        <div className="w-full sm:w-full lg:w-[39%]">
          <label className="font-medium text-[11px] sm:text-sm">
            Payment Status <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.paymentStatus}
            name="paymentStatus"
            required
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded py-2 text-[8px] sm:text-sm"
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

        {/* <div className ="w-full sm:w-[48%] lg:w-[39%]">
          <label className ="font-medium text-sm">
            Payment Mode <span className="text-red-500">*</span>
          </label>
          <input
            name="paymentModes"
            value={formData.paymentModes}
            required
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            placeholder="Eg: 6000 "
          />
        </div > */}
        <div className="w-full sm:w-full lg:w-[39%]">
          <label className="font-medium text-[11px] sm:text-sm">
            Payment Mode <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.paymentModes}
            name="paymentModes"
            required
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded py-2 text-[8px] sm:text-sm"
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
            readOnly
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-2 py-2 text-[12.5px] sm:text-sm"
            type="date"
          />
        </div>

        <div className="w-full sm:w-full lg:w-[39%]">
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
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[11px] sm:text-sm">
            Booking ID <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] sm:text-sm"
            name="bookingId"
            onChange={handleChange}
            value={formData.bookingId || reservedBookingItem?.bookingId || ""}
            placeholder="Enter Booking ID"
            required
            readOnly
          />
        </div>
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[11px] sm:text-sm">
            Logged In Username <span className="text-red-500">*</span>
          </label>
          <select
            name="loggedUserName"
            value={formData.loggedUserName}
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
      </div>

      <div className="flex flex-wrap justify-evenly sm:justify-center gap-4 mt-6">
        
        <button
          className="text-white bg-[#FF0000] px-6 py-2 rounded effect-btn"
          onClick={() => navigate("/dashboardCalender")}
        >
          Close
        </button>
        {updatingMode.isUpdatingModeOn && (
          <button
            onClick={handleUpdate}
            className={`bg-[#00C4DC] effect-btn rounded-sm text-white px-6 py-2`}
          >
            Update
          </button>
        )}
        {!updatingMode.isUpdatingModeOn && (
          <button
            onClick={handleSave}
            className={`bg-[#EF6782] effect-btn rounded-sm text-white px-6 py-2`}
          >
            Save
          </button>
        )}
        {printDataDetails !== null && isPostSuccess && (
          <button
            type="button"
            className="effect-btn  bg-[#00AF8A] text-white px-6 py-1 rounded"
            onClick={() => setPrintPage(true)}
          >
            Print Receipt
          </button>
        )}
      </div>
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
                Booking ID
              </div>

              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Booking Type
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Present Paid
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
                Balance
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Payment Status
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
                Transaction Date
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Transaction Time
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Logged <br />
                User Name
              </div>
              <div
                className="w-[99px] shrink-0
                text-center  flex gap-4 justify-evenly items-center"
              >
                Action
              </div>
            </div>
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
              {(() => {
                const bookingIdToFilter =
                  formData.bookingId || reservedBookingItem?.bookingId || "";
                const filteredData = Array.isArray(fetchAdditionalTypeData)
                  ? fetchAdditionalTypeData.filter(
                      (role) => role.bookingId === bookingIdToFilter
                    )
                  : [];

                if (filteredData.length === 0) {
                  return (
                    <div className="flex items-center px-10 sm:px-[120px] md:px-[250px] py-[70px] text-gray-500">
                      No data found for this booking ID
                    </div>
                  );
                }

                return filteredData.map((role, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between px-1 py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
                  >
                    <div className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[99px] shrink-0 text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                      <input type="checkbox" />
                      <span className="lg:text-[13.7px]">{index + 1}</span>
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.reservationRoomNos}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.bookingId}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.bookingType}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.presentPaid}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.guestName}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.balance}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.paymentStatus}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.serviceType}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.paymentModes}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.perDay}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.charges}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.transactionDate}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.transactionTime}
                    </div>
                    <div className="w-[99px] shrink-0 text-center">
                      {role.loggedUserName}
                    </div>
                    <div className="w-[83px] shrink-0 text-center flex gap-4 justify-evenly items-center">
                      <MdEdit
                        onClick={() => {
                          setIsPostSuccess(false);
                          setFormData({
                            reservationRoomNos: role.reservationRoomNos,
                            presentPaid: role.presentPaid,
                            guestName: role.guestName,
                            balance: role.balance,
                            paymentStatus: role.paymentStatus,
                            serviceType: role.serviceType,
                            checkoutTime: role.checkoutTime,
                            paymentModes: role.paymentModes,
                            bookingType: role.bookingType,
                            loggedUserName: role.loggedUserName,
                            perDay: role.perDay,
                            transactionDate: role.transactionDate,
                            transactionTime: role.transactionTime,
                            charges: role.charges,
                            bookingId: role.bookingId,
                            roomType: role.roomType,
                            loggedInUser: role.loggedInUser,
                          });
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            additionalTypeData: role,
                          });
                           customScrollToTop(additionalContainerRef); 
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
                  </div>
                ));
              })()}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdditionalService;
