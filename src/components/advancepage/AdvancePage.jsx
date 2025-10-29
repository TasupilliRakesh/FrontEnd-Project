import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import statusCodes from "../../utils/statusCodes";
import {
  postAdvanceType,
  fetchAdvanceType,
  deleteAdvanceType,
  putAdvanceType,
  resetAdvanceReducers,
} from "../../redux/reducers/advanceTypeSlice";
import { fetchreservation } from "../../redux/reducers/reservationReducers";
import { useState, useEffect, useRef } from "react";
import { fetchpaymentMode } from "../../redux/reducers/RoomFacilitiesReducers/paymentMode";
import { useDispatch, useSelector } from "react-redux";
// import { SlArrowUp } from "react-icons/sl";
// import { IoIosArrowDown } from "react-icons/io";
import { fetchEveryUser } from "../../redux/reducers/getEveryUser";
import { getAuthData } from "../../utils/userData";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchAdditionalBookingType } from "../../redux/reducers/additionalbookingidTypeSlice";
import { getPermissions } from "../../utils/permissions";
import { fetchRestaurantAdditionalType } from "../../redux/reducers/restrauntadditionalTypeSlice";
import { ADVANCE_PAID_STATUS } from "../../utils/constants";
import DocumentPrinter from "../DocumentPrinter";
import { customScrollToTop } from "../../utils/topScroller";

// import { newFetchUserReducer } from "../../redux/reducers/newEveryUser";
const AdvancePage = ({ advanceContainerRef }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { advancePermissions } = getPermissions();
  const reservedBookingItem = location.state;
  const [printPage, setPrintPage] = useState(false);
  const [isPostSuccess, setIsPostSuccess] = useState(false);
  const { paidStatus: paidStatusValue } = location.state || {};
  const { fetchData, deleteData, postData, putData } = useSelector(
    (state) => state.rootReducer.advanceTypeReducer
  );
  // if (paidStatusValue === ADVANCE_PAID_STATUS.RESERVATION)
  const { allUsers } = useSelector(
    (state) => state.rootReducer.getEveryUserReducer
  );
  const { username } = getAuthData();
  const { fetchAdvanceTypeData, advanceTypeDataFetchStatus } = fetchData;
  const { deleteAdvanceTypeData, advanceTypeDataDeleteStatus } = deleteData;
  const { advanceTypeDataPutStatus, putAdvanceTypeData } = putData;
  const { postAdvanceTypeData, advanceTypeDataPostStatus } = postData;

  const {
    fetchrestaurantadditionalTypeData,
    restaurantadditionalTypeDataFetchStatus,
  } = useSelector(
    (state) => state.rootReducer.restaurantadditionalTypeReducer.fetchData
  );
  // console.log("ww", fetchrestaurantadditionalTypeData);

  const [filteredData, setFilteredData] = useState(fetchAdvanceTypeData);

  useEffect(() => {
    getData();
  }, [dispatch]);

  useEffect(() => {
    return () => {
      dispatch(resetAdvanceReducers());
    };
  }, []);

  const getData = () => {
    dispatch(fetchAdvanceType());
    dispatch(fetchAdditionalBookingType(reservedBookingItem.bookingId));
    dispatch(fetchRestaurantAdditionalType());
  };

  useEffect(() => {
    if (advanceTypeDataDeleteStatus === statusCodes.SUCCESS) {
      alert("Advance trashed successfully!");
      getData();
    }
    if (advanceTypeDataDeleteStatus === statusCodes.ERROR) {
      alert(deleteAdvanceTypeData);
    }
  }, [advanceTypeDataDeleteStatus]);

  useEffect(() => {
    if (advanceTypeDataPutStatus === statusCodes.SUCCESS) {
      alert("Advance Updated successfully!");
      setIsPostSuccess(true);
      clearAllFields();
      getData();
    }
    if (advanceTypeDataPutStatus === statusCodes.ERROR) {
      alert(putAdvanceTypeData);
    }
  }, [advanceTypeDataPutStatus]);

  useEffect(() => {
    if (advanceTypeDataPostStatus === statusCodes.SUCCESS) {
      alert("Advance added successfully!");
      setIsPostSuccess(true);
      clearAllFields();
      getData();
    } else if (advanceTypeDataPostStatus === statusCodes.ERROR) {
      alert(postAdvanceTypeData);
    }
  }, [advanceTypeDataPostStatus]);

  // payment Mode start
  useEffect(() => {
    getData6();
  }, [dispatch]);

  const getData6 = () => {
    dispatch(fetchpaymentMode());
  };

  const { fetchData: fetchData6 } = useSelector(
    (states) => states.rootReducer.paymentMode
  );

  const {
    fetchadditionalBookingTypeData,
    additionalbookingTypeDataFetchStatus,
  } = useSelector(
    (state) => state.rootReducer.additionalbookingidTypeReducer.fetchData
  );

  const { fetchpaymentModeData, paymentModeDataFetchMode } = fetchData6;
  const [isPaymentmodeOpen, setIsPaymentmodeOpen] = useState(false);
  const paymentmodeDropdownRef = useRef();
  const togglePaymentmodeOption = (value) => {
    //   const updated = formData.paymentMode.includes(value)
    //     ? formData.paymentMode.filter((v) => v !== value)
    //     : [...formData.paymentMode, value];
    //   setFormData((prev) => ({
    //     ...prev,
    //     paymentMode: updated,
    //   }));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        paymentmodeDropdownRef.current &&
        !paymentmodeDropdownRef.current.contains(event.target)
      ) {
        setIsPaymentmodeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    dispatch(fetchEveryUser());
  }, [dispatch]);
  // payment Mode   end

  const [roomNumber, setRoomNumber] = useState("");
  const [guestName, setGuestName] = useState(" ");
  const [booking, setBooking] = useState(" ");
  const [roomType, setRoomType] = useState(" ");
  const [receiptNumber, setReceiptNumber] = useState(" ");
  const [time, setTime] = useState(" ");
  const [grossAmount, setGrossAmount] = useState(" ");
  const [advanced, setAdvanced] = useState(" ");
  const [balance, setBalance] = useState(" ");
  const [presentPaid, setPresentPaid] = useState(" ");
  const [remainingBalance, setRemainingBalance] = useState(" ");
  const [advanceType, setAdvanceType] = useState(" ");
  const [date, setDate] = useState(" ");
  const [loggedInUserName, setLoggedInUserName] = useState(username);
  const [company, setCompany] = useState(" ");
  const [paymentMode, setPaymentMode] = useState(" ");
  const [paidStatus, setPaidStatus] = useState(paidStatusValue);
  // const [printDataDetails, setPrintDataDetails] = useState({
  //   roomNo: "101",
  //   guestName: "Ravi",
  //   companyName: "Treebo",
  //   grossAmount: "5000",
  //   previousAdvance: "1000",
  //   balance: "2000",
  //   presentPaid: "1000",
  //   paymentModes: ["Card"],
  //   remainingBalance: "1000",
  //   date: "2025-09-23",
  //   time: "10:34:40 AM",
  //   advancedType: "Partial",
  //   bookingId: "HMR404",
  //   paidStatus: "RA",
  // });
  const [printDataDetails, setPrintDataDetails] = useState(null);
  const clearAllFields = () => {
    setRoomNumber("");
    setGuestName(" ");
    setBooking(" ");
    setRoomType(" ");
    setReceiptNumber(" ");
    setTime(" ");
    setGrossAmount(" ");
    setAdvanced(" ");
    setBalance(" ");
    setPresentPaid(" ");
    setRemainingBalance(" ");
    setAdvanceType(" ");
    setDate(" ");
    // setLoggedInUserName(userName);
    setCompany(" ");
    setPaymentMode(" ");
  };
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });

  useEffect(() => {
    const now = new Date();
    const options = {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    };
    const formattedTime = now.toLocaleTimeString(undefined, options);

    setTime(formattedTime);
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");

    const formattedDate = `${year}-${month}-${day}`;
    setDate(formattedDate);
    setReceiptNumber(formattedDate + formattedTime);
  }, []);
  useEffect(() => {
    const previousBalance = parseFloat(balance);
    const currentPaid = parseFloat(presentPaid);
    if (!isNaN(previousBalance) && !isNaN(currentPaid)) {
      const reBalance =
        previousBalance - currentPaid < 0 ? 0 : previousBalance - currentPaid;
      setRemainingBalance(reBalance.toString());
      if (reBalance === 0) {
        setAdvanceType("Full");
      } else {
        setAdvanceType("Partial");
      }
    } else {
      setRemainingBalance(" ");
    }
  }, [balance, presentPaid]);
  //  const {allUsersFetchStatus }=useSelector (
  //   (state )=>state .rootReducer   .getEveryUserReducer .fetchData

  // );
  //useEffect (()=>{dispatch (newFetchUserReducer () )},[])
  // useEffect(() => {
  //   dispatch(newFetchUserReducer());
  // }, []);
  // const { newEveryUserDetails } = useSelector(
  //   (states) => states.rootReducer.newEveryUser
  // );
  const onUpDate = (e) => {
    e.preventDefault();
    const result = confirm(
      `Do you want to update ${updatingMode?.advanceData?.guestName} advance details?`
    );
    if (result) {
      dispatch(
        putAdvanceType({
          advancedId: updatingMode.advanceData.advancedId,
          bookingId: booking,
          previousAdvance: advanced,
          balance: balance,
          advancedType: advanceType,
          companyName: company,
          date: date,
          grossAmount: grossAmount,
          guestName: guestName,
          loggedUserName: loggedInUserName,
          presentPaid: presentPaid,
          // receiptNo: updatingMode.advanceData.receiptNumber,
          remainingBalance: remainingBalance,
          time: time,
          roomNo: roomNumber,
          paidStatus: paidStatus,
          paymentModes: [paymentMode],
        })
      );
      setPrintDataDetails({
        advancedId: updatingMode.advanceData.advancedId,
        bookingId: booking,
        previousAdvance: advanced,
        balance: balance,
        advancedType: advanceType,
        companyName: company,
        date: date,
        grossAmount: grossAmount,
        guestName: guestName,
        loggedUserName: loggedInUserName,
        presentPaid: presentPaid,
        remainingBalance: remainingBalance,
        time: time,
        roomNo: roomNumber,
        paidStatus: paidStatus,
        paymentModes: [paymentMode],
      });
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    }
  };

  const onSave = (e) => {
    e.preventDefault();
    const result = confirm(`Do you want to add advance details?`);
    if (result) {
      const advanceJSON = {
        roomNo: roomNumber,
        guestName: guestName,
        companyName: company,
        grossAmount: grossAmount,
        previousAdvance: advanced,
        balance: balance,
        presentPaid: presentPaid,
        paymentModes: [paymentMode],
        remainingBalance: remainingBalance,
        date: date,
        time: time,
        // receiptNo: receiptNumber,
        loggedUserName: loggedInUserName,
        advancedType: advanceType,
        bookingId: booking,
        paidStatus,
      };
      setPrintDataDetails(advanceJSON);
      dispatch(postAdvanceType(advanceJSON));
    }
    //}
  };

  const onDelete = (advancePayment) => {
    const result = confirm(
      `Do you want to move advance of ${advancePayment.guestName} to trash?`
    );
    if (result) {
      dispatch(deleteAdvanceType(advancePayment.advancedId));
    }
  };
  {
    /* <div className   ="max-w-7xl mx-auto p-6  border-gray-300 shadow-2xl   ">  */
  }
  useEffect(() => {
    dispatch(fetchreservation());
  }, [dispatch]);
  const { fetchreservationData, reservationDataFetchMode } = useSelector(
    (states) => states.rootReducer.reservationReducer.fetchData
  );
  const runForFirstTime = useRef(true);

  useEffect(() => {
    if (
      reservationDataFetchMode === statusCodes.SUCCESS
      // &&
      // additionalbookingTypeDataFetchStatus === statusCodes.SUCCESS &&
      // restaurantadditionalTypeDataFetchStatus === statusCodes.SUCCESS
    ) {
      if (reservedBookingItem) {
        // setForm((prev) => ({
        //   ...prev,
        //   bookingID: reservedBookingItem.bookingId,
        // }));
        // dispatch(fetchBookingType(reservedBookingItem.bookingId));
        const filteredOne =
          Array.isArray(fetchAdvanceTypeData) &&
          fetchAdvanceTypeData?.filter((item) => {
            if (
              paidStatus === ADVANCE_PAID_STATUS.ADDITIONAL_SERVICES ||
              paidStatus === ADVANCE_PAID_STATUS.RESTAURANT_SERVICES
            ) {
              return (
                item.bookingId === reservedBookingItem.bookingId &&
                item.paidStatus === paidStatusValue
              );
            } else {
              return (
                item.bookingId === reservedBookingItem.bookingId &&
                item.paidStatus !== ADVANCE_PAID_STATUS.ADDITIONAL_SERVICES &&
                item.paidStatus !== ADVANCE_PAID_STATUS.RESTAURANT_SERVICES
              );
            }
          });

        setFilteredData(filteredOne);
        if (runForFirstTime.current) {
          valuesSetter(reservedBookingItem?.bookingId);
          runForFirstTime.current = false;
        }
      }
    }
  }, [reservationDataFetchMode, advanceTypeDataFetchStatus]);

  const [history, setHistory] = useState();

  const valuesSetter = (bookingId) => {
    const e = fetchreservationData.findIndex(
      (item) => item.bookingId === bookingId
    );
    const advanceData = fetchAdvanceTypeData?.findLast(
      (item) =>
        item.bookingId === bookingId &&
        item.paidStatus !== ADVANCE_PAID_STATUS.ADDITIONAL_SERVICES &&
        item.paidStatus !== ADVANCE_PAID_STATUS.RESTAURANT_SERVICES
    );
    const additionalServicesAdvanceData = fetchAdvanceTypeData?.filter(
      (item) =>
        item.bookingId === bookingId &&
        item.paidStatus === ADVANCE_PAID_STATUS.ADDITIONAL_SERVICES
    );
    const restaurantServicesAdvanceData = fetchAdvanceTypeData?.filter(
      (item) =>
        item.bookingId === bookingId &&
        item.paidStatus === ADVANCE_PAID_STATUS.RESTAURANT_SERVICES
    );

    let previousAdvance;
    let previousBalance;
    let grossAmount;

    if (paidStatusValue === "ADDL") {
      if (fetchadditionalBookingTypeData) {
        previousAdvance = fetchadditionalBookingTypeData?.reduce(
          (sum, a) => sum + a.presentPaid,
          0
        );
        previousBalance = fetchadditionalBookingTypeData?.reduce(
          (sum, a) => sum + a.balance,
          0
        );
        grossAmount = fetchadditionalBookingTypeData?.reduce(
          (sum, a) => sum + a.charges,
          0
        );
      } else {
        previousAdvance = 0;
        previousBalance = 0;
        grossAmount = 0;
      }
      if (additionalServicesAdvanceData) {
        const overallPresentPaid = additionalServicesAdvanceData?.reduce(
          (sum, a) => sum + a.presentPaid,
          0
        );
        // const overallRemainingBalance = allAdvanceData?.reduce(
        //   (sum, a) => sum + a.remainingBalance,
        //   0
        // );
        previousAdvance = overallPresentPaid + previousAdvance;
        previousBalance = grossAmount - previousAdvance;
      }
    } else if (paidStatusValue === ADVANCE_PAID_STATUS.RESTAURANT_SERVICES) {
      const currentRestaurantServices =
        fetchrestaurantadditionalTypeData.filter(
          (item) => item.bookingId === bookingId
        );

      if (
        Array.isArray(currentRestaurantServices) &&
        currentRestaurantServices.length > 0
      ) {
        previousAdvance = currentRestaurantServices?.reduce(
          (sum, a) => sum + Number(a.presentPaid),
          0
        );
        previousBalance = currentRestaurantServices?.reduce(
          (sum, a) => sum + Number(a.remainingBalance),
          0
        );
        grossAmount = currentRestaurantServices?.reduce(
          (sum, a) => sum + Number(a.charges),
          0
        );
      } else {
        previousAdvance = 0;
        previousBalance = 0;
        grossAmount = 0;
      }
      if (restaurantServicesAdvanceData) {
        const overallPresentPaid = restaurantServicesAdvanceData?.reduce(
          (sum, a) => sum + a.presentPaid,
          0
        );
        // const overallRemainingBalance = allAdvanceData?.reduce(
        //   (sum, a) => sum + a.remainingBalance,
        //   0
        // );
        previousAdvance = overallPresentPaid + previousAdvance;
        previousBalance = grossAmount - previousAdvance;
      }
    } else {
      previousAdvance = fetchreservationData[e].advanceAmount;
      previousBalance = fetchreservationData[e].balance;
      grossAmount = fetchreservationData[e].grossAmount;
      if (advanceData) {
        previousAdvance = advanceData.presentPaid;
        previousBalance = advanceData.remainingBalance;
      }
    }

    setAdvanced(previousAdvance);
    setGuestName(fetchreservationData[e].guestName);
    setBooking(fetchreservationData[e].bookingId);
    setRoomNumber(fetchreservationData[e].reservationRoomNos);
    setCompany(fetchreservationData[e].companyName);
    setGrossAmount(grossAmount);
    setBalance(previousBalance);
  };
  return (
    <div className="w-[80%] 3xl:w-[37%] p-[1%] mt-3 bg-black h-fit text-white mb-3 m-auto shadow-2xl">
      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-6   ">
        Advance <span className="text-red-500">Page </span>
      </h1>
      {(advancePermissions.addPermission ||
        (updatingMode.isUpdatingModeOn &&
          advancePermissions.editPermission)) && (
        <>
          <div className="flex flex-wrap gap-4 p-2 rounded justify-between">
            {printPage && (
              <DocumentPrinter
                onPrinted={() => setPrintPage(false)}
                content={printDataDetails}
                fromPage={"advance"}
              />
            )}
            {/* <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Room Number <span className="text-red-500">*</span>
              </label>
              <input
                value={roomNumber}
                className="w-full border border-gray-300 rounded px-3 py-2 text-black text-sm   "
                onChange={(e) => setRoomNumber(e.target.value)}
              />
            </div> */}
            <div
              className={`w-full sm:w-[48%] lg:w-[42%] ${
                paidStatusValue === ADVANCE_PAID_STATUS.RESERVATION
                  ? "hidden"
                  : ""
              }`}
            >
              <label className="font-medium text-[11px] sm:text-sm">
                Room Number <span className="text-red-500">*</span>
              </label>
              <input
                value={roomNumber}
                className="w-full border border-gray-300 rounded px-3 py-2 text-black text-sm"
                onChange={(e) => setRoomNumber(e.target.value)}
              />
            </div>

            <div className="w-full   sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Guest Name <span className="text-red-500">*</span>
              </label>
              <input
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-black   text-sm   "
              />
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Booking ID <span className="text-red-500">*</span>
              </label>
              <input
                value={booking}
                className="w-full border border-gray-300 rounded px-3 py-2 text-black text-sm"
                onChange={(e) => setBooking(e.target.value)}
              />
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Company <span className="text-red-500">*</span>
              </label>

              <input
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-black text-sm   "
              />
            </div>

            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Gross <span className="text-red-500">*</span>
              </label>
              <input
                value={grossAmount}
                onChange={(e) => setGrossAmount(e.target.value)}
                className="w-full   border border-gray-300 rounded px-3 py-2 text-black text-sm   "
              />
            </div>

            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Previous Advance <span className="text-red-500">*</span>
              </label>

              <input
                value={advanced}
                onChange={(e) => setAdvanced(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-black text-sm   "
              />
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Previous Balance <span className="text-red-500">*</span>
              </label>
              <input
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                className="w-full border border-gray-300 rounded px-3 py-2 text-black text-sm   "
              />
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <div className="flex   justify-between">
                <label className="font-medium   text-[11px] sm:text-sm   ">
                  Present Paid <span className="#FFE500">*</span>
                </label>
                <p
                  onClick={() => {
                    setHistory((e) => (e === null || e === "" ? 1 : ""));
                  }}
                  className="text-red-600   text-[11px] sm:text-sm cursor-pointer"
                >
                  History{" "}
                </p>
              </div>
              {/* <label className="font-medium text-sm   ">
            Present Paid   <span   className   ="text-red-500">*</span   >
          </label >  */}
              <input
                onChange={(e) => {
                  setPresentPaid(e.target.value);
                }}
                className="w-full border border-gray-300 rounded px-3 py-2 text-black   text-sm   "
                value={presentPaid}
              />
              {history && (
                <div className="text-black pt-1 ">
                  <div className="flex  justify-between bg-slate-100 p-1  ">
                    <p className="font-medium   text-sm   ">
                      Present Paid History{" "}
                    </p>
                    <input
                      placeholder="Present Paid   "
                      className="border-black px-1   "
                    />
                  </div>
                  <div className="bg-[#ffffff]">
                    <div className="p-4 flex flex-col gap-4 items-center">
                      <div className="sm:w-[79%] lg:w-[100%] sm:overflow-x-auto overflow-x-auto lg:overflow-x-auto">
                        <div className="">
                          <div className="bg-[#1E2D2B] text-white rounded-full flex items-center justify-between px-1 py-1 sm:py-3 shadow-md">
                            <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                              <input type="checkbox" />
                              <span className="text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                                SL
                              </span>
                            </div>

                            <div className="w-[25%] sm:w-[19%] lg:w-[42%] text-center text-[11px]   sm:text-[13.9px] lg:text-[13.7px]   ">
                              Present <br />
                              Paid
                            </div>
                          </div>
                          <div className="bg-white  border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto   ">
                            {Array.isArray(fetchAdvanceTypeData) &&
                              fetchAdvanceTypeData?.map(
                                (advancePayment, indexes) => (
                                  <div
                                    className="flex   items-center justify-between px-1 py-3 border-b last:border-b-0 hover:bg-gray-100 text-black transition "
                                    key={indexes}
                                  >
                                    <div className="flex justify-evenly items-center sm:gap-1 lg:gap-2 w-[19%] sm:w-[7%] lg:w-[11%]">
                                      <input type="checkbox" />
                                      <span className="lg:text-[13.7px]">
                                        {indexes + 1}
                                      </span>
                                    </div>
                                    <div className="w-[23%] sm:w-[15%] lg:w-[42%] text-center text-[13.7px] font-medium">
                                      {advancePayment.presentPaid}
                                    </div>
                                  </div>
                                )
                              )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Remaining Balance <span className="text-red-500">*</span>
              </label>
              <input
                onChange={(e) => {
                  setRemainingBalance(e.target.value);
                }}
                className="w-full border border-gray-300 rounded px-3 py-2 text-black   text-sm"
                value={remainingBalance}
              />
              {/* {}  */}
              {remainingBalance > 0 && (
                <div>
                  <input className="mr-2   " type="checkbox" />
                  <label className="font-medium text-[11px] sm:text-sm">
                    Remind Me <span className="text-red-500">*</span>
                  </label>
                </div>
              )}
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                onChange={(e) => setDate(e.target.value)}
                type="date"
                className="w-full border border-gray-300 rounded px-3 py-2 text-black   text-sm   "
                value={date}
                readOnly
              />
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Time <span className="text-red-500">*</span>
              </label>
              <input
                onChange={(e) => setTime(e.target.value)}
                type="time   "
                className="w-full border border-gray-300 rounded px-3 py-2 text-black   text-sm"
                value={time}
                readOnly
              />
            </div>

            {/* <div className="w-full sm:w-[48%] lg:w-[42%]">
          <label className="font-medium text-sm">
            Receipt Number <span className="text-red-500">*</span>
          </label>
          <input
            onChange={(e) => setReceiptNumber(e.target.value)}
            className="w-full border border-gray-300 rounded px-3 py-2 text-black   text-sm   "
            value={receiptNumber}
          />
        </div> */}
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px] sm:text-sm   ">
                Payment Mode <span className="text-red-500">*</span>
              </label>
              <select
                className="w-full border border-gray-300 rounded py-2 text-black   text-[11px] sm:text-sm   "
                onChange={(e) => {
                  setPaymentMode(e.target.value);
                }}
                value={paymentMode}
              >
                <option value="">--Select Payment Mode--</option>
                {Array.isArray(fetchpaymentModeData) &&
                  fetchpaymentModeData.map((method, id) => (
                    <option key={id}>{method.name}</option>
                  ))}
              </select>
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium   text-[11px] sm:text-sm   ">
                Logged In Username <span className="text-red-500">*</span>
              </label>
              <select
                value={loggedInUserName}
                className="w-full border text-black border-gray-300 rounded py-2 text-[11px] sm:text-sm"
                onChange={(e) => setLoggedInUserName(e.target.value)}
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
            <div
              className="w-full sm:w-[48%] lg:w-[42%] "
              ref={paymentmodeDropdownRef}
            >
              <label className="font-medium  text-[11px] sm:text-sm   ">
                Advance Type <span className="text-red-500">*</span>
              </label>

              <select
                className="w-full border border-gray-300 rounded py-2 text-black   text-[11px] sm:text-sm   "
                onChange={(e) => {
                  setAdvanceType(e.target.value);
                }}
                disabled
                value={advanceType}
              >
                <option value="">--Select Advance Type--</option>
                <option value="Partial">Partial</option>
                <option value="Full">Full</option>
              </select>
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%] ">
              <label className="font-medium  text-[11px] sm:text-sm   ">
                Paid Status <span className="text-red-500">*</span>
              </label>
              <select
                className="w-full border border-gray-300 rounded py-2 text-black   text-[11px] sm:text-sm   "
                value={paidStatus}
                onChange={(e) => {
                  setPaidStatus(e.target.value);
                }}
                disabled
              >
                <option value="">--Select Paid Status--</option>
                <option value="RA">Reservation Payment</option>
                <option value="INA">Check In Payment</option>
                <option value="ADDL">Additional Service Payment</option>
                <option value="OutP">Checkout Payment</option>
                <option value="RS">Restaurant Payment</option>
              </select>
            </div>
            {/* <div className="w-full sm:w-[48%] lg:w-[42%]">
          <label className="font-medium text-sm">
            Booking Id list <span className="text-red-500">*</span>
          </label>          
          <select
            className="w-full border border-gray-300 rounded px-3 py-2 text-black   text-sm   "
            onClick={(event) => {
              const newlySelectedValue = event.target.value;
              valuesSetter(newlySelectedValue); // Call your 'id' function with the selected value
            }}
          >
            {Array.isArray(fetchreservationData.data) &&
              fetchreservationData.data.map((reservation) => (
                <option value={reservation.bookingId}>
                  {reservation.bookingId}
                </option>
              ))}
          </select>
        </div> */}
          </div>
          <div className="flex items-center flex-wrap justify-evenly sm:justify-center gap-4 mt-6">
            {/* <button className="bg-[#2BB05D] text-white px-6 py-2 rounded">
          Submit{" "}
        </button> */}
            <button
              className="text-white bg-[#FF0000] px-6 py-2 rounded effect-btn"
              onClick={() => navigate("/dashboardCalender")}
            >
              Close
            </button>
            {updatingMode.isUpdatingModeOn ? (
              <button
                onClick={onUpDate}
                className="bg-[#00C4DC] w-[130px] text-white px-2 py-2 rounded effect-btn"
              >
                Update{" "}
              </button>
            ) : (
              <button
                onClick={onSave}
                className="bg-[#EF6782] w-[130px] text-white px-2 py-2 rounded effect-btn"
              >
                Save{" "}
              </button>
            )}
            {printDataDetails !== null && isPostSuccess && (
              <button
                className="bg-[#BE3DB7] w-[130px] text-white px-2 py-2 rounded effect-btn text-nowrap"
                onClick={() => setPrintPage(true)}
              >
                Print Receipt
              </button>
            )}
          </div>
        </>
      )}
      {advancePermissions.listPermission && (
        <div className="p-4 w-full gap-4 ">
          <div className="w-full overflow-x-auto m-auto">
            <div className="bg-[#1E2D2B] w-fit text-white rounded-full flex items-center justify-between  py-1 sm:py-3 shadow-md">
              <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-2 w-[100px] shrink-0">
                <input type="checkbox" />
                <span className="shrink-0 text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  SL
                </span>
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Room No{" "}
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Guest Name
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Booking <br />
                ID
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]  ">
                Company
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px] pr-2   ">
                Gross Amount
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]  ">
                Previous <br />
                Advance{" "}
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]  ">
                Previous <br />
                Balance{" "}
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Present <br />
                Paid
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Payment Mode
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Remaining <br />
                Balance
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Date{" "}
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Time{" "}
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Receipt <br />
                Number
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Logged In <br />
                UserName
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Advance <br />
                From Page
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Advance <br />
                Type
              </div>
              <div className="shrink-0 w-[100px] text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Action
              </div>
            </div>
            <div className="bg-white border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto w-fit">
              {filteredData &&
                Array.isArray(filteredData) &&
                filteredData.map((advancePayment, indexes) => (
                  <div
                    className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 text-black transition "
                    key={indexes}
                  >
                    {/* <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-2 w-[100px] shrink-0"> */}

                    <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-2 w-[100px] shrink-0">
                      <input type="checkbox" />
                      <span className="lg:text-[13.7px]">{indexes + 1}</span>
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.roomNo.join(",")}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium pr-1 ">
                      {advancePayment.guestName}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.bookingId}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.companyName}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.grossAmount}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium   ">
                      {advancePayment.previousAdvance}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.previousBalance}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.presentPaid}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium ">
                      {advancePayment.paymentModes}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium ">
                      {advancePayment.remainingBalance}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.date}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.time}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.receiptNo}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.loggedUserName}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.paidStatus}
                    </div>
                    <div className="shrink-0 w-[100px]  text-center text-[13.7px] font-medium">
                      {advancePayment.advancedType}
                    </div>
                    <div className="shrink-0 w-[100px] flex gap-4 justify-evenly items-center">
                      <MdEdit
                        className="text-[#1E2D2B] cursor-pointer"
                        size={16}
                        onClick={() => {
                          setIsPostSuccess(false);
                          setRoomNumber(advancePayment.roomNo);
                          setLoggedInUserName(advancePayment.loggedUserName);
                          setBalance(advancePayment.previousBalance);
                          setAdvanced(advancePayment.previousAdvance);
                          setBooking(advancePayment.bookingId);
                          setPresentPaid(advancePayment.presentPaid);
                          setGuestName(advancePayment.guestName);
                          setRemainingBalance(advancePayment.remainingbalance);
                          setDate(advancePayment.date);
                          //setBalance (advancePayment.serviceType   )
                          setCompany(advancePayment.companyName);
                          setGrossAmount(advancePayment.grossAmount);
                          setTime(advancePayment.time);
                          //setBalance (advancePayment . )
                          setRoomType(advancePayment.roomType);
                          // setAdvanced(advancePayment.advancedType);
                          setAdvanceType(advancePayment.advancedType);
                          setReceiptNumber(advancePayment.receiptNo);
                          setPaymentMode(advancePayment.paymentModes?.[0]);
                          setLoggedInUserName(advancePayment.loggedUserName);
                          setPaidStatus(advancePayment.paidStatus);
                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            advanceData: advancePayment,
                          });
                          customScrollToTop(advanceContainerRef);
                        }}
                      />
                      <MdDelete
                        className="text-[#F5002F] cursor-pointer"
                        size={16}
                        onClick={() => onDelete(advancePayment)}
                      />
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default AdvancePage;
