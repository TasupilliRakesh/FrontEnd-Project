import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";
import { fetchpaymentMode } from "../../redux/reducers/RoomFacilitiesReducers/paymentMode";
import {
  fetchcheckOutType,
  deletecheckOutType,
  postcheckOutType,
} from "../../redux/reducers/checkOut";
import { MdDelete, MdEdit } from "react-icons/md";
import { fetchCheckInDetailsByBookingId } from ".././../redux/reducers/getCheckinDetails";
import { fetchCheckOutCompleteData } from "../../redux/reducers/checkOutDataFetcher";
import { fetchCustomervisithistoryType } from "../../redux/reducers/customervisithistory";
import { useLocation, useNavigate } from "react-router-dom";
import { fetchBookingType } from "../../redux/reducers/bookingIdTypeSlice";
import { fetchAdditionalBookingType } from "../../redux/reducers/additionalbookingidTypeSlice";
import { fetchtaxs } from "../../redux/reducers/RoomFacilitiesReducers/taxsReducers";
import { resetCheckOutSlice } from "../../redux/reducers/checkOut";
import { getAuthData } from "../../utils/userData";
import { ADVANCE_PAID_STATUS, ROLE_TYPES } from "../../utils/constants";
import {
  resetUpdateTariffCheckout,
  updateTariffCheckout,
} from "../../redux/reducers/updateTariffCheckoutSlice";
import { getPermissions } from "../../utils/permissions";
import { fetchAdvanceType } from "../../redux/reducers/advanceTypeSlice";
import { fetchRestaurantAdditionalType } from "../../redux/reducers/restrauntadditionalTypeSlice";
import { fetchEveryUser } from "../../redux/reducers/getEveryUser";
import DocumentPrinter from "../DocumentPrinter";

//import React, { useRef, useState } from "react";
const CheckOut = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const bookingId = location.state;
  const [printPage, setPrintPage] = useState(false);
  const [printDataDetails, setPrintDataDetails] = useState(null);
  const [isPostSuccess, setIsPostSuccess] = useState(false);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const [showAdvanceHistory, setShowAdvanceHistory] = useState(false);
  const [showAdditionalHistory, setShowAdditionalHistory] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [checkoutError, setCheckoutError] = useState({
    isOpen: false,
    errorMsg: "",
  });
  const { checkOutCompleteData, checkOutCompleteDataFetchStatus } = useSelector(
    (state) => state.rootReducer.checkOutCompleteDataReducer
  );
  const [isCheckOutBtnDisabled, setIsCheckOutBtnDisabled] = useState(false);
  const [additionalServicesData, setAdditionalServicesData] = useState([]);
  const { checkoutPermissions } = getPermissions();
  const { deleteData, postData } = useSelector(
    (states) => states.rootReducer.checkOut
  );
  const { checkOutTypeDataDeleteStatus } = deleteData;
  const { postcheckOutTypeData, checkOutTypeDataPostStatus } = postData;
  const { allUsers } = useSelector(
    (state) => state.rootReducer.getEveryUserReducer
  );

  useEffect(() => {
    if (checkOutTypeDataPostStatus === statusCodes.SUCCESS) {
      setIsPostSuccess(true);
      setCheckoutSuccess(true);
    }
    if (checkOutTypeDataPostStatus === statusCodes.ERROR) {
      setCheckoutError({ isOpen: true, errorMsg: postcheckOutTypeData });
      // alert(postcheckOutTypeData);
    }
    return () => {
      dispatch(resetCheckOutSlice());
    };
  }, [checkOutTypeDataPostStatus]);

  const { checkInDetailsData, checkInDetailsFetchStatus, checkInDetailsError } =
    useSelector((state) => state.rootReducer.getCheckInDetailsReducer);
  const { fetchBookingTypeData: reservationData } = useSelector(
    (state) => state.rootReducer.bookingTypeReducer.fetchData
  );

  const { fetchAdvanceByBookingIdData, advancebookingTypeDataFetchStatus } =
    useSelector((state) => state.rootReducer.advanceByBookingIdReducer);
  const {
    fetchadditionalBookingTypeData,
    additionalbookingTypeDataFetchStatus,
  } = useSelector(
    (state) => state.rootReducer.additionalbookingidTypeReducer.fetchData
  );
  const { fetchrestaurantadditionalTypeData } = useSelector(
    (state) => state.rootReducer.restaurantadditionalTypeReducer.fetchData
  );
  const { updateTariffData, updateTariffStatus, updateTariffError } =
    useSelector((state) => state.rootReducer.updateTariffCheckoutReducer);

  useEffect(() => {
    if (updateTariffStatus === statusCodes.SUCCESS) {
      alert("Data updated successfully!");
    }
    if (updateTariffStatus === statusCodes.ERROR) {
      alert(updateTariffError);
    }
    return () => {
      dispatch(resetUpdateTariffCheckout());
    };
  }, [updateTariffStatus]);

  useEffect(() => {
    if (additionalbookingTypeDataFetchStatus === statusCodes.SUCCESS) {
      let additionalCharges = 0;
      let additionalPaid = 0;
      let additionalBalance = 0;
      let additionalAdvancePaid = 0;
      fetchadditionalBookingTypeData.forEach((item) => {
        additionalCharges += Number(item.charges);
        additionalPaid += Number(item.presentPaid);
        additionalBalance += Number(item.balance);
      });
      const finalAdditionalServicesAdvance =
        fetchAdvanceByBookingIdData?.filter(
          (item) => item.paidStatus === ADVANCE_PAID_STATUS.ADDITIONAL_SERVICES
        );
      // restaurantPreviousAdvance = restaurantPageData?.reduce(
      //   (sum, a) => sum + Number(a.presentPaid),
      //   0
      // );
      if (finalAdditionalServicesAdvance?.length > 0) {
        additionalAdvancePaid = finalAdditionalServicesAdvance.reduce(
          (sum, a) => sum + Number(a.presentPaid),
          0
        );
      }
      setAdditionalServicesData({
        totalCharges: additionalCharges,
        totalPaid: additionalPaid + additionalAdvancePaid,
        balance: additionalBalance - additionalAdvancePaid,
      });
    }
  }, [additionalbookingTypeDataFetchStatus]);

  // const hed = useSelector(
  //   (state) => state.rootReducer.additionalbookingidTypeReducer
  // );

  const getAdvanceAmount = (reservationAdvanceAmount, bookingId) => {
    const advanceDetails = fetchAdvanceByBookingIdData?.findLast(
      (item) =>
        item.bookingId === bookingId &&
        item.paidStatus !== ADVANCE_PAID_STATUS.ADDITIONAL_SERVICES &&
        item.paidStatus !== ADVANCE_PAID_STATUS.RESTAURANT_SERVICES
    );

    let advanceAmount;
    if (advanceDetails) {
      advanceAmount =
        advanceDetails.grossAmount - advanceDetails.remainingBalance;
    } else {
      advanceAmount = reservationAdvanceAmount;
    }
    return advanceAmount;
  };

  useEffect(() => {
    if (checkOutCompleteDataFetchStatus === statusCodes.SUCCESS) {
      const finalAdvanceData = getAdvanceAmount(
        reservationData?.advanceAmount,
        reservationData?.bookingId
      );
      const finalGrossAmount = reservationData?.grossAmount;
      const finalRestaurantAdvanceData = fetchAdvanceByBookingIdData?.filter(
        (item) => item.paidStatus === ADVANCE_PAID_STATUS.RESTAURANT_SERVICES
      );
      const restaurantPageData =
        Array.isArray(fetchrestaurantadditionalTypeData) &&
        fetchrestaurantadditionalTypeData?.filter(
          (item) => item.bookingId === bookingId
        );
      let restaurantPreviousAdvance;
      let restaurantPreviousBalance;
      let restaurantGrossAmount;
      if (Array.isArray(restaurantPageData) && restaurantPageData.length > 0) {
        restaurantPreviousAdvance = restaurantPageData?.reduce(
          (sum, a) => sum + Number(a.presentPaid),
          0
        );
        restaurantPreviousBalance = restaurantPageData?.reduce(
          (sum, a) => sum + Number(a.remainingBalance),
          0
        );
        restaurantGrossAmount = restaurantPageData?.reduce(
          (sum, a) => sum + Number(a.charges),
          0
        );
      } else {
        restaurantPreviousAdvance = 0;
        restaurantPreviousBalance = 0;
        restaurantGrossAmount = 0;
      }
      if (
        Array.isArray(finalRestaurantAdvanceData) &&
        finalRestaurantAdvanceData.length > 0
      ) {
        const overallPresentPaid = finalRestaurantAdvanceData?.reduce(
          (sum, a) => sum + a.presentPaid,
          0
        );
        restaurantPreviousAdvance =
          overallPresentPaid + restaurantPreviousAdvance;
        restaurantPreviousBalance =
          restaurantGrossAmount - restaurantPreviousAdvance;
      }
      //additional services start
      const finalAdditionalAdvanceData = fetchAdvanceByBookingIdData?.filter(
        (item) => item.paidStatus === ADVANCE_PAID_STATUS.ADDITIONAL_SERVICES
      );
      const additionalPageData =
        Array.isArray(fetchadditionalBookingTypeData) &&
        fetchadditionalBookingTypeData?.filter(
          (item) => item.bookingId === bookingId
        );

      let additionalServicesPreviousAdvance;
      let additionalServicesPreviousBalance;
      let additionalServicesGrossAmount;
      if (Array.isArray(additionalPageData) && additionalPageData.length > 0) {
        additionalServicesPreviousAdvance = additionalPageData?.reduce(
          (sum, a) => sum + Number(a.presentPaid),
          0
        );
        additionalServicesPreviousBalance = additionalPageData?.reduce(
          (sum, a) => sum + Number(a.remainingBalance),
          0
        );
        additionalServicesGrossAmount = additionalPageData?.reduce(
          (sum, a) => sum + Number(a.charges),
          0
        );
      } else {
        additionalServicesPreviousAdvance = 0;
        additionalServicesPreviousBalance = 0;
        additionalServicesGrossAmount = 0;
      }
      if (
        Array.isArray(finalAdditionalAdvanceData) &&
        finalAdditionalAdvanceData.length > 0
      ) {
        const overallAdditionalPresentPaid = finalAdditionalAdvanceData?.reduce(
          (sum, a) => sum + a.presentPaid,
          0
        );
        additionalServicesPreviousAdvance =
          overallAdditionalPresentPaid + additionalServicesPreviousAdvance;
        additionalServicesPreviousBalance =
          additionalServicesGrossAmount - additionalServicesPreviousAdvance;
      }

      //additional services end
      let extractedCheckInDate;
      let extractedCheckInTime;
      let extractedCheckOutDate;
      let extractedCheckOutTime;
      if (checkInDetailsData.checkInDate) {
        [extractedCheckInDate, extractedCheckInTime] =
          checkInDetailsData.checkInDate.split("T");
      }
      if (checkInDetailsData.checkOutDate) {
        [extractedCheckOutDate, extractedCheckOutTime] =
          checkInDetailsData.checkOutDate.split("T");
      }
      setForm((prev) => ({
        ...prev,
        roomNumber: checkInDetailsData.roomNumber,
        guestName: checkInDetailsData.guestName,
        companyName: checkInDetailsData.companyName,
        checkInDate: extractedCheckInDate,
        checkInTime: extractedCheckInTime,
        checkOutDate: extractedCheckOutDate,
        checkOutTime: extractedCheckOutTime,
        noOfNights: reservationData?.noOfNights,
        epcpPlan: checkInDetailsData.epcpPlan,
        phoneNumber: checkInDetailsData.phoneNumber,
        bookingType: checkInDetailsData.bookingType,
        bookingId: checkInDetailsData.bookingId,
        roomType: checkInDetailsData.roomType,
        remark: checkInDetailsData.remark,
        onedayTariff:
          reservationData?.noOfNights > 1
            ? reservationData?.roomCharges / reservationData?.noOfNights
            : reservationData?.roomCharges,
        roomCharges: reservationData?.roomCharges ?? 0,
        tax: reservationData?.tax,
        grossAmount: reservationData?.grossAmount ?? 0,
        roomAmountTotalPaid: finalAdvanceData ?? 0,
        paymentMode: reservationData?.paymentModes,
        roomBalanceAmount: finalGrossAmount - finalAdvanceData,
        advanceAmountPaid: 0,
        nextInvoiceNumber: checkInDetailsData?.nextInvoiceNumber,
        gstCompanyName: checkInDetailsData?.gstCompanyName,
        gstCompanyNumber: checkInDetailsData?.gstCompanyNumber,
        creditCompany: checkInDetailsData?.creditCompany,
        // additionalServicesTotalCharges:
        //   additionalServicesData?.totalCharges ?? 0,
        // additionalServicesPaidAmount: additionalServicesData?.totalPaid ?? 0,
        // additionalServicesBalanceAmount: additionalServicesData?.balance ?? 0,
        additionalServicesTotalCharges: additionalServicesGrossAmount,
        additionalServicesPaidAmount: additionalServicesPreviousAdvance,
        additionalServicesBalanceAmount: additionalServicesPreviousBalance,
        updateSectionSingleDayTariff:
          reservationData?.noOfNights > 1
            ? reservationData?.roomCharges / reservationData?.noOfNights
            : reservationData?.roomCharges,
        updateSectionRoomCharges: reservationData?.roomCharges ?? 0,
        updateSectionTax: reservationData?.tax ?? 0,
        updateSectionGrossAmount: reservationData?.grossAmount ?? 0,
        restaurantBalanceAmount: restaurantPreviousBalance,
        restaurantPaidAmount: restaurantPreviousAdvance,
        restaurantTotalCharges: restaurantGrossAmount,
      }));
    }
  }, [checkOutCompleteDataFetchStatus]);

  const getData = () => {
    dispatch(fetchcheckOutType());
  };

  useEffect(() => {
    getData();
    dispatch(fetchCheckOutCompleteData(bookingId));
    dispatch(fetchtaxs());
    dispatch(fetchEveryUser());
  }, [dispatch]);

  useEffect(() => {
    if (checkOutTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [checkOutTypeDataDeleteStatus]);

  const onDelete = (deleteCh) => {
    const result = confirm(
      `Do you want to delete ${deleteCh.guestName} from  advance list   ?`
    );
    if (result) {
      dispatch(deletecheckOutType(deleteCh));
    }
  };
  const [form, setForm] = useState({
    roomNumber: [],
    bookingId: "",
    guestName: "",
    checkInDate: "",
    checkInTime: "",
    checkOutDate: "",
    checkOutTime: "",
    noOfNights: "",
    epcpPlan: "",
    idProofType: "",
    companyName: "",
    idProofNumber: "",
    phoneNumber: "",
    bookingType: "",
    state: "",
    roomType: "",
    cityName: "",
    noOfPersons: "",
    address: "",
    child: "",
    visitingPurpose: "",
    paymentMode: "",
    reference: "",
    remark: "",
    additionalServicesTotalCharges: 0,
    additionalServicesPaidAmount: 0,
    additionalServicesAdvanceAmount: 0,
    additionalServicesBalanceAmount: 0,
    roomCharges: "",
    grossAmount: "",
    tax: 0,
    roomAmountTotalPaid: "",
    advanceAmountPaid: "",
    roomBalanceAmount: 0,
    restaurantTotalCharges: 0,
    restaurantPaidAmount: 0,
    restaurantAdvanceAmount: 0,
    restaurantBalanceAmount: 0,
    creditCompany: "",
    gstCompanyName: "",
    gstCompanyNumber: "",
    nextInvoiceNumber: "",
    nights: "",
    transactionMode: "",
    oneDayTariff: "",
    updateSectionSingleDayTariff: "",
    updateSectionRoomCharges: "",
    updateSectionTax: "",
    updateSectionGrossAmount: "",
    username: getAuthData().username,
  });

  useEffect(() => {
    const gross = form.grossAmount === "" ? 0 : form.grossAmount;
    const totalPaid =
      form.roomAmountTotalPaid === "" ? 0 : form.roomAmountTotalPaid;
    const advance = form.advanceAmountPaid === "" ? 0 : form.advanceAmountPaid;

    if (!isNaN(gross) && !isNaN(totalPaid) && !isNaN(advance)) {
      const finalBalance =
        Number(gross) - Number(totalPaid) - Number(advance) < 0
          ? 0
          : Number(gross) - Number(totalPaid) - Number(advance);

      setForm((prev) => ({ ...prev, roomBalanceAmount: finalBalance }));
    }
  }, [form.grossAmount, form.roomAmountTotalPaid, form.advanceAmountPaid]);

  useEffect(() => {
    const gross =
      form.additionalServicesTotalCharges === ""
        ? 0
        : form.additionalServicesTotalCharges;
    const totalPaid =
      form.additionalServicesPaidAmount === ""
        ? 0
        : form.additionalServicesPaidAmount;
    const advance =
      form.additionalServicesAdvanceAmount === ""
        ? 0
        : form.additionalServicesAdvanceAmount;

    if (!isNaN(gross) && !isNaN(totalPaid) && !isNaN(advance)) {
      const finalBalance =
        Number(gross) - Number(totalPaid) - Number(advance) < 0
          ? 0
          : Number(gross) - Number(totalPaid) - Number(advance);

      setForm((prev) => ({
        ...prev,
        additionalServicesBalanceAmount: finalBalance,
      }));
    }
  }, [
    form.additionalServicesTotalCharges,
    form.additionalServicesPaidAmount,
    form.additionalServicesAdvanceAmount,
  ]);

  useEffect(() => {
    const gross =
      form.restaurantTotalCharges === "" ? 0 : form.restaurantTotalCharges;
    const totalPaid =
      form.restaurantPaidAmount === "" ? 0 : form.restaurantPaidAmount;
    const advance =
      form.restaurantAdvanceAmount === "" ? 0 : form.restaurantAdvanceAmount;

    if (!isNaN(gross) && !isNaN(totalPaid) && !isNaN(advance)) {
      const finalBalance =
        Number(gross) - Number(totalPaid) - Number(advance) < 0
          ? 0
          : Number(gross) - Number(totalPaid) - Number(advance);

      setForm((prev) => ({
        ...prev,
        restaurantBalanceAmount: finalBalance,
      }));
    }
  }, [
    form.restaurantTotalCharges,
    form.restaurantPaidAmount,
    form.restaurantAdvanceAmount,
  ]);

  const onCheckOut = () => {
    // const wantToCheckout = confirm("Do you want to checkout?");
    // if (wantToCheckout) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const formattedTime = `${now.getFullYear()}-${pad(
      now.getMonth() + 1
    )}-${pad(now.getDate())}T${pad(now.getHours())}:${pad(
      now.getMinutes()
    )}:${pad(now.getSeconds())}`;
    let previousAdvance;
    let previousBalance;
    const advanceDetails = fetchAdvanceByBookingIdData?.findLast(
      (item) => item.bookingId === bookingId && item.paidStatus !== "ADDL"
    );
    if (advanceDetails) {
      previousAdvance = advanceDetails.previousAdvance;
      previousBalance = advanceDetails.previousBalance;
    } else {
      previousAdvance = reservationData.advanceAmount;
      previousBalance = reservationData.balance;
    }
    // const currentTimeDetails = now.toISOString().slice(0, 19);
    const remBalance =
      form.previousBalance - form.advanceAmountPaid < 0
        ? 0
        : form.previousBalance - form.advanceAmountPaid;
    const checkOutPostJSON = {
      bookingId: form.bookingId,
      bookingType: form.bookingType,
      checkInDateTime: `${form.checkInDate}T${form.checkInTime}`,
      checkOutDateTime: `${form.checkOutDate}T${form.checkOutTime}`,
      checkOutStatus: "Completed",
      companyName: form.companyName,
      dateAndTime: formattedTime,
      epcpPlan: form.epcpPlan,
      grossAmount: form.grossAmount,
      guestName: form.guestName,
      loggedUserName: form.username,
      noOfNights: form.noOfNights,
      paidStatus: ADVANCE_PAID_STATUS.CHECK_OUT,
      paymentMode: form.paymentMode,
      phoneNumber: form.phoneNumber,
      reference: form.reference,
      refundVoucher: false,
      remarks: form.remark,
      roomCharges: form.roomCharges,
      roomNumber: form.roomNumber,
      roomType: form.roomType,
      tax: form.tax,
      totalCharges: form.roomCharges,
      advanceAmountPaid: form.advanceAmountPaid,
      balanceAmount: form.roomBalanceAmount,
      totalPaidAmount: form.advanceAmountPaid,
      previousAdvance,
      previousBalance,
      presentPaid: form.advanceAmountPaid,
      remainingBalance: remBalance,
      checkoutAdvancedType: remBalance === 0 ? "Full" : "Partial",
      gstCompanyName: form.gstCompanyName,
      gstNo: form.gstCompanyNumber,
      creditCompany: form.creditCompany,
      additionalChargespaidStatus: ADVANCE_PAID_STATUS.CHECK_OUT,
      additionalChargesAdvancedType:
        form.additionalServicesBalanceAmount === 0 ? "Full" : "Partial",
      additionalChargesPriviosBalance:
        form.additionalServicesTotalCharges - form.additionalServicesPaidAmount,
      additionalChargesPresentPaid: form.additionalServicesAdvanceAmount,
      additionalChargesTotalcharges: form.additionalServicesTotalCharges,
      additionalChargesTotalPaid: form.additionalServicesPaidAmount,
      additionalChargesBalance: form.additionalServicesBalanceAmount,
      restaurantChargespaidStatus: ADVANCE_PAID_STATUS.CHECK_OUT,
      restaurantChargesAdvancedType:
        form.restaurantBalanceAmount === 0 ? "Full" : "Partial",
      restaurantChargesPriviosBalance:
        form.restaurantTotalCharges - form.restaurantPaidAmount,
      restaurantChargesPresentPaid: form.restaurantAdvanceAmount,
      restaurantChargesTotalcharges: form.restaurantTotalCharges,
      restaurantChargesTotalPaid: form.restaurantPaidAmount,
      restaurantChargesBalance: form.restaurantBalanceAmount,
    };
    setPrintDataDetails(checkOutPostJSON);
    dispatch(postcheckOutType(checkOutPostJSON));
  };

  useEffect(() => {
    setIsCheckOutBtnDisabled(
      !(
        form.additionalServicesBalanceAmount === "0" &&
        form.roomBalanceAmount === "0" &&
        form.restaurantBalanceAmount === "0"
      )
    );
  }, [
    form.additionalServicesBalanceAmount,
    form.roomBalanceAmount,
    form.restaurantBalanceAmount,
  ]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // if (name in [roomBalanceAmount, add])
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    dispatch(fetchpaymentMode());
  }, []);

  const { fetchData: fetchData6 } = useSelector(
    (states) => states.rootReducer.paymentMode
  );

  const { fetchpaymentModeData, paymentModeDataFetchMode } = fetchData6;

  const {
    guestNameHistoryData,
    // idProofHistoryData,
    customervisithistoryTypeDataFetchStatus,
  } = useSelector((state) => state.rootReducer.customervisithistoryTypeReducer);

  const { fetchtaxsData, taxsModeDataFetchMode } = useSelector(
    (state) => state.rootReducer.taxReducers.fetchData
  );

  // Phone Number Debounce
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (form.guestName) {
        dispatch(fetchCustomervisithistoryType({ guestName: form.guestName }));
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [form.guestName, dispatch]);
  const handleSearchClick = () => {
    setShowSearchPanel(true);
  };

  const handleclose = () => {
    navigate("/dashboardCalender");
  };

  const { role } = getAuthData();
  const checkOutDisableCondition =
    (form.roomBalanceAmount == 0 &&
      form.additionalServicesBalanceAmount == 0 &&
      form.restaurantBalanceAmount == 0) ||
    form.paymentMode === "Credit";

  useEffect(() => {
    const finalGross = Math.round(form.roomCharges * (1 + form.tax / 100));
    setForm((prev) => ({ ...prev, grossAmount: finalGross }));
  }, [form.tax]);

  useEffect(() => {
    if (
      form.updateSectionRoomCharges !== undefined &&
      form.updateSectionTax !== undefined
    ) {
      const finalAmount =
        Number(form.updateSectionRoomCharges) *
        (1 + Number(form.updateSectionTax) / 100);
      setForm((prev) => ({
        ...prev,
        updateSectionGrossAmount: Math.round(finalAmount),
      }));
    }
  }, [form.updateSectionRoomCharges, form.updateSectionTax]);

  const onUpdate = () => {
    const updateJSON = {
      roomCharges: form.updateSectionSingleDayTariff,
      noOfNights: form.noOfNights,
      totalCharges: form.updateSectionRoomCharges,
      grossAmount: form.updateSectionGrossAmount,
      tax: form.updateSectionTax,
      bookingId: form.bookingId,
    };
    const response = confirm("Do you want to update the reservation charges?");
    if (response) {
      dispatch(updateTariffCheckout(updateJSON));
    }
  };

  return (
    <div className="w-[90%] min-[400px]:w-[65%] lg:w-[85%] min-[400px]:[p-4] 2xl:w-[50%] 3xl:w-[37%] mx-auto bg-[#252525] text-white p-1">
      {printPage && (
        <DocumentPrinter
          onPrinted={() => setPrintPage(false)}
          content={printDataDetails}
          fromPage={"checkOut"}
        />
      )}
      <h1 className="text-[15px] sm:text-xl lg:text-2xl font-bold text-center mb-6   ">
        Check-Out <span className="text-red-500">Page </span>
      </h1>
      <div className=" justify-between  w-full p-1   sm:w-full lg:w-[90%] m-auto sm:flex flex-wrap">
        <div className="w-full sm:w-[40%] lg:w-[20%]">
          <label className="font-medium text-[10px] sm:text-[8.5px] lg:text-[11.5px]">
            Check In Date <span className="text-red-500">*</span>
          </label>
          <input
            className="w-full border text-black border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[7.5px] lg:text-[11.5px]"
            value={form.checkInDate}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, checkInDate: e.target.value }))
            }
            type="date"
            required
            readOnly
          />
        </div>
        <div className="w-full sm:w-[40%] lg:w-[23%]">
          <label className="font-medium text-[10px] sm:text-[8.5px] lg:text-[11.5px]">
            Check In Time <span className="text-red-500">*</span>
          </label>
          <input
            className="w-full border text-black border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[8.5px] lg:text-[11.5px]"
            type="time"
            value={form.checkInTime}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, checkInTime: e.target.value }))
            }
            readOnly
          />
        </div>
        <div className="w-full sm:w-[40%] lg:w-[23%]">
          <label className="font-medium text-[10px] sm:text-[7.5px] lg:text-[11.5px]">
            Check out Date <span className="text-red-500">*</span>
          </label>
          <input
            className="w-full border text-black border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
            type="date"
            value={form.checkOutDate}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, checkOutDate: e.target.value }))
            }
          />
        </div>
        <div className="w-full sm:w-[40%] lg:w-[23%]">
          <label className="font-medium text-[10px] sm:text-[7.5px] lg:text-[11.5px]">
            Check Out Time <span className="text-red-500">*</span>
          </label>
          <input
            className="w-full border text-black border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
            type="time"
            value={form.checkOutTime}
            onChange={(e) =>
              setForm((prev) => ({ ...prev, checkOutTime: e.target.value }))
            }
            
          />
        </div>
      </div>

      <div className="w-full p-1 flex  sm:w-full lg:w-[90%] m-auto flex-wrap gap-1 justify-between ">
        <div className="lg:w-[27%] w-full space-y-6">
          <div className="w-full   sm:w-full md:w-full">
            <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]">
              Room Number <span className="text-red-500">*</span>
            </label>
            <input
              type="number   "
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]   "
              name="roomNumber"
              value={form?.roomNumber?.join(", ")}
              onChange={handleChange}
              readOnly
            />
          </div>

          <div className="w-full sm:w-full md:w-full">
            <div className="flex justify-between">
              <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]">
                Guest Name <span className="text-red-500">*</span>
              </label>
              {Array.isArray(guestNameHistoryData) &&
                guestNameHistoryData.length > 0 && (
                  <button
                    type="button"
                    // onClick={() => console.log("Open Phone History")}
                    onClick={handleSearchClick}
                    className="text-[9px] sm:text-[10px] text-red-500"
                  >
                    History
                  </button>
                )}
            </div>
            {showSearchPanel && (
              <div className="lg:w-[43%] sm:w-[90%] w-[84%] z-[1] top-[250px] absolute mt-4 border border-gray-300 rounded bg-white p-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="font-semibold text-sm text-black">
                    Guest Name History
                  </span>
                  <button
                    onClick={() => {
                      setShowSearchPanel(false);
                      setSearchDate("");
                      setIsFilterApplied(false);
                    }}
                    className="text-white bg-red-500 px-3 py-1 rounded text-sm"
                  >
                    Close
                  </button>
                </div>

                <div className="overflow-x-auto h-[190px] sm:h-[270px]">
                  <table className="w-full min-w-[1610px] text-xs text-center border-separate border-spacing-y-2">
                    <thead className="bg-[#1E2D2B] text-white">
                      <tr className="h-[45px]">
                        <th>
                          <div className="flex items-center justify-center gap-2">
                            <input type="checkbox" />
                            SL
                          </div>
                        </th>
                        <th>Date</th>
                        <th>Company Name</th>
                        <th>Guest Name</th>
                        <th>Booking Type</th>
                        <th>Room Type</th>
                        <th>Room Tariff</th>
                        <th>Tax</th>
                        <th>Total Amount</th>
                        <th>Night</th>
                        <th>Gross Amount</th>
                        <th>Extra Adult</th>
                      </tr>
                    </thead>
                    <tbody className="bg-white text-black">
                      {Array.isArray(guestNameHistoryData) &&
                      guestNameHistoryData.length > 0 ? (
                        guestNameHistoryData.map((role, index) => (
                          <tr
                            key={index}
                            onClick={() => handleRowClick(role)}
                            className="hover:bg-gray-100 h-[45px] shadow cursor-pointer"
                          >
                            <td>
                              <div className="flex items-center justify-center gap-2">
                                <input type="checkbox" />
                                {index + 1}
                              </div>
                            </td>
                            <td>{role.checkInDate}</td>
                            <td>{role.companyName}</td>
                            <td>{role.guestName}</td>
                            <td>{role.bookingType}</td>
                            <td>{role.roomType}</td>
                            <td>{role.roomCharges}</td>
                            <td>{role.tax}</td>
                            <td>{role.totalCharges}</td>
                            <td>{role.noOfNights}</td>
                            <td>{role.grossAmount}</td>
                            <td>{role.extraAdults}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="12" className="py-3 text-gray-500">
                            No history data available.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
              name="guestName"
              value={form.guestName}
              onChange={handleChange}
              // readOnly
            />
          </div>

          <div className="w-full   sm:w-full md:w-full">
            <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]">
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
              readOnly
            />
          </div>
          <div className="w-full sm:w-full md:w-full">
            <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]">
              Booking ID <span className="text-red-500">*</span>
            </label>
            {/* <select
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="bookingId"
            value={form.bookingId}
            onChange={handleChange}
          >
            <option value="">Select Booking ID</option>
            <option value="HINL00106">HINL00106</option>
          </select> */}
            <input
              type="text"
              value={form.bookingId}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]   "
              readOnly
            />
          </div>
          <div className="w-full sm:w-full md:w-full">
            <div className="flex justify-between">
              <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]">
                Booking Type <span className="text-red-500">*</span>
              </label>
              {/* <button className="text-[8px] sm:text-[9.5px] text-red-500">Search</button> */}
            </div>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
              name="guestName"
              value={form.bookingType}
              onChange={handleChange}
              readOnly
            />
          </div>
          <div className="w-full sm:w-full md:w-full">
            <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]">
              Room Type <span className="text-red-500">*</span>
            </label>
            {/* <input className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm" name="idCardProof"
            value={form.idCardProof}
            onChange={handleChange} /> */}
            <input
              type="text"
              value={form.roomType}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]   "
              readOnly
            />
          </div>
          <div className="w-full sm:w-full md:w-full">
            <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]">
              GST Company <span className="text-red-500">*</span>
            </label>
            {/* <input className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm" name="idCardProof"
            value={form.idCardProof}
            onChange={handleChange} /> */}
            <input
              name="gstCompanyName"
              value={form.gstCompanyName}
              onChange={handleChange}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]   "
            />
          </div>
          <div className="w-full sm:w-full md:w-full">
            <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]">
              GST Number <span className="text-red-500">*</span>
            </label>
            {/* <input className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm" name="idCardProof"
            value={form.idCardProof}
            onChange={handleChange} /> */}
            <input
              name="gstCompanyNumber"
              value={form.gstCompanyNumber}
              onChange={handleChange}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]   "
            />
          </div>
          <div className="w-full sm:w-full md:w-full">
            <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]">
              Credit Company <span className="text-red-500">*</span>
            </label>
            {/* <input className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm" name="idCardProof"
            value={form.idCardProof}
            onChange={handleChange} /> */}
            <input
              name="creditCompany"
              value={form.creditCompany}
              onChange={handleChange}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]   "
            />
          </div>
          <div className="w-full">
            <label className="font-medium text-[11px]">
              Logged In Username <span className="text-red-500">*</span>
            </label>
            {/* <input
              type="text"
              placeholder="Eg: 101"
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs"
            /> */}
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs mb-4"
              onChange={(e) => {
                setForm((prev) => ({
                  ...prev,
                  username: e.target.value,
                }));
              }}
              value={form.username}
            >
              {/* <option value="">--Select User Data--</option> */}

              {Array.isArray(allUsers) &&
                allUsers.map((userItem, index) => (
                  <option key={index}>{userItem.userName}</option>
                ))}
            </select>
          </div>
        </div>
        <div className="lg:w-[70%] w-full">
          <div className="w-full sm:flex justify-between">
            <div className="w-full sm:w-[47%] mt-4">
              <h3 className="text-white text-sm">Room Charges</h3>
              <div className="border border-white gap-3 space-y-3 flex flex-col p-1 mt-1 justify-between">
                <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                  <p className="text-[11px] w-full xl:w-[40%]">oneday Tariff</p>
                  <input
                    className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="onedayTariff"
                    value={form.onedayTariff}
                    onChange={handleChange}
                    disabled
                  />
                </div>
                <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                  <p className="text-[11px] w-full xl:w-[40%]">Room Charges</p>
                  <input
                    className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="roomCharges"
                    value={form.roomCharges}
                    onChange={handleChange}
                    disabled
                  />
                </div>
                <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                  <p className="text-[11px] w-full xl:w-[40%]">Tax</p>
                  {/* <input
                    className="text-black w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="tax"
                    value={form.tax}
                    onChange={handleChange}
                  /> */}
                  <select
                    name="tax"
                    value={form.tax}
                    onChange={handleChange}
                    className="text-black text-[10px] sm:text-[9.5px] lg:text-[11.5px] w-full xl:w-[60%] px-3 py-2 rounded-md"
                    disabled
                  >
                    <option>0</option>
                    {Array.isArray(fetchtaxsData) &&
                      fetchtaxsData?.map((item) => (
                        <option key={item.taxId}>{item.tax}</option>
                      ))}
                  </select>
                </div>
                <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                  <p className="text-[11px]  w-full xl:w-[40%]">Gross</p>
                  <input
                    className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="grossAmount"
                    value={form.grossAmount}
                    onChange={handleChange}
                    disabled
                  />
                </div>
                <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                  <p className="text-[11px] w-full xl:w-[40%]">Total Paid</p>
                  <input
                    className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="roomAmountTotalPaid"
                    value={form.roomAmountTotalPaid}
                    onChange={handleChange}
                    disabled
                  />
                </div>
                <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                  <div>
                    <p className="text-[11px] w-full xl:w-[40%]">Advance</p>
                    <button
                      className="text-[9px] text-blue-400"
                      onClick={() => setShowAdvanceHistory(true)}
                    >
                      History
                    </button>
                  </div>
                  {showAdvanceHistory && (
                    <div className="lg:w-[43%] sm:w-[90%] w-[84%] z-[10] fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-4 border border-gray-300 rounded bg-white p-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="font-semibold text-sm text-black">
                          Advance History
                        </span>
                        <button
                          onClick={() => {
                            setShowAdvanceHistory(false);
                          }}
                          className="text-white bg-red-500 px-3 py-1 rounded text-sm"
                        >
                          Close
                        </button>
                      </div>

                      <div className="overflow-x-auto h-[190px] sm:h-[270px]">
                        <table className="w-full min-w-[1610px] text-xs text-center border-separate border-spacing-y-2">
                          <thead className="bg-[#1E2D2B] text-white">
                            <tr className="h-[45px]">
                              <th>
                                <div className="flex items-center justify-center gap-2">
                                  <input type="checkbox" />
                                  SL
                                </div>
                              </th>
                              <th>Room Number</th>
                              <th>Guest Name</th>
                              <th>Booking ID</th>
                              <th>Company Name</th>
                              <th>Gross Amount</th>
                              <th>Previous Advance</th>
                              <th>Previous Balance</th>
                              <th>Amount Paid</th>
                              <th>Remaining Balance</th>
                              <th>Payment Timestamp</th>
                              <th>Receipt Number</th>
                              <th>Type of Payment</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white text-black">
                            {Array.isArray(fetchAdvanceByBookingIdData) &&
                            fetchAdvanceByBookingIdData.length > 0 ? (
                              fetchAdvanceByBookingIdData.map((role, index) => (
                                <tr
                                  key={index}
                                  // onClick={() => handleRowClick(role)}
                                  className="hover:bg-gray-100 h-[45px] shadow cursor-pointer"
                                >
                                  <td>
                                    <div className="flex items-center justify-center gap-2">
                                      <input type="checkbox" />
                                      {index + 1}
                                    </div>
                                  </td>
                                  <td>{role?.roomNo?.[0]}</td>
                                  <td>{role?.guestName}</td>
                                  <td>{role?.bookingId}</td>
                                  <td>{role.companyName}</td>
                                  <td>{role.grossAmount}</td>
                                  <td>{role.previousAdvance}</td>
                                  <td>{role.previousBalance}</td>
                                  <td>{role.presentPaid}</td>
                                  <td>{role.remainingBalance}</td>
                                  <td>
                                    {role.date} {role.time}
                                  </td>
                                  <td>{role.receiptNo}</td>
                                  <td>{role.advancedType}</td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td colSpan="12" className="py-3 text-gray-500">
                                  No history data available.
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                  <input
                    className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="advanceAmountPaid"
                    value={form.advanceAmountPaid}
                    onChange={handleChange}
                  />
                </div>
                <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                  <p className="text-[11px] w-full xl:w-[40%]">Balance</p>
                  <input
                    className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="roomBalanceAmount"
                    value={form.roomBalanceAmount}
                    onChange={handleChange}
                    disabled
                  />
                </div>
                <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                  <p className="text-[9px] md:text-[11px] w-full xl:w-[40%]">
                    Transaction Mode
                  </p>
                  <select
                    className="text-black w-full xl:w-[60%] border border-gray-300 rounded py-2 text-[7px] sm:text-[9.5px] lg:text-[9.5px]"
                    name="paymentMode"
                    value={form.paymentMode}
                    onChange={handleChange}
                  >
                    <option value="">Select Payment Mode</option>
                    {Array.isArray(fetchpaymentModeData) &&
                      fetchpaymentModeData.map((payment, index) => {
                        if (payment.name === "Credit") {
                          if (role === ROLE_TYPES.ROLE_ADMIN) {
                            return (
                              <option key={index} value={payment.name}>
                                {payment.name}
                              </option>
                            );
                          }
                        } else {
                          return (
                            <option key={index} value={payment.name}>
                              {payment.name}
                            </option>
                          );
                        }
                      })}
                  </select>
                </div>
              </div>
            </div>
            <div className="w-full sm:w-[47%] p-1 flex flex-col justify-betweeen gap-3 mt-3">
              <div>
                <h3 className="text-white">Additional Charges</h3>
                <div className="border border-white space-y-6 pb-1 pt-2 pl-1 pr-1">
                  <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                    <div>
                      <p className="text-[11px]">Total Charges</p>
                      <button
                        className="text-[7px] text-blue-400"
                        onClick={() => setShowAdditionalHistory(true)}
                      >
                        History
                      </button>
                    </div>
                    {showAdditionalHistory && (
                      <div className="lg:w-[43%] sm:w-[90%] w-[84%] z-[10] fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 mt-4 border border-gray-300 rounded bg-white p-4">
                        <div className="flex justify-between items-center mb-4">
                          <span className="font-semibold text-sm text-black">
                            Additional Services History
                          </span>
                          <button
                            onClick={() => {
                              setShowAdditionalHistory(false);
                            }}
                            className="text-white bg-red-500 px-3 py-1 rounded text-sm"
                          >
                            Close
                          </button>
                        </div>

                        <div className="overflow-x-auto h-[190px] sm:h-[270px]">
                          <table className="w-full min-w-[1610px] text-xs text-center border-separate border-spacing-y-2">
                            <thead className="bg-[#1E2D2B] text-white">
                              <tr className="h-[45px]">
                                <th>
                                  <div className="flex items-center justify-center gap-2">
                                    <input type="checkbox" />
                                    SL
                                  </div>
                                </th>
                                <th>Guest Name</th>
                                <th>Booking ID</th>
                                <th>Booking Type</th>
                                <th>Room Numbers</th>
                                <th>Service Type</th>
                                <th>Per Day Cost</th>
                                <th>Charges</th>
                                <th>Present Paid</th>
                                <th>Balance</th>
                                <th>Paid Status</th>
                                <th>Payment Status</th>
                                <th>Payment Mode</th>
                                <th>Transaction Timestamp</th>
                              </tr>
                            </thead>
                            <tbody className="bg-white text-black">
                              {Array.isArray(fetchadditionalBookingTypeData) &&
                              fetchadditionalBookingTypeData.length > 0 ? (
                                fetchadditionalBookingTypeData.map(
                                  (role, index) => (
                                    <tr
                                      key={index}
                                      className="hover:bg-gray-100 h-[45px] shadow cursor-pointer"
                                    >
                                      <td>
                                        <div className="flex items-center justify-center gap-2">
                                          <input type="checkbox" />
                                          {index + 1}
                                        </div>
                                      </td>
                                      <td>{role.guestName}</td>
                                      <td>{role.bookingId}</td>
                                      <td>{role.bookingType}</td>
                                      <td>{role.reservationRoomNos}</td>
                                      <td>{role.serviceType}</td>
                                      <td>{role.perDay}</td>
                                      <td>{role.charges}</td>
                                      <td>{role.presentPaid}</td>
                                      <td>{role.balance}</td>
                                      <td>{role.paidStatus}</td>
                                      <td>{role.paymentStatus}</td>
                                      <td>{role.paymentModes}</td>
                                      <td>
                                        {role.transactionDate}{" "}
                                        {role.transactionTime}
                                      </td>
                                    </tr>
                                  )
                                )
                              ) : (
                                <tr>
                                  <td
                                    colSpan="12"
                                    className="py-3 text-gray-500"
                                  >
                                    No history data available.
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                    <input
                      className="text-black shrink-0 w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                      name="additionalServicesTotalCharges"
                      value={form.additionalServicesTotalCharges}
                      onChange={handleChange}
                      disabled
                    />
                  </div>

                  <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                    <p className="text-[11px]">Total Paid</p>
                    <input
                      value={form.additionalServicesPaidAmount}
                      className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                      name="additionalServicesPaidAmount"
                      onChange={handleChange}
                      disabled
                    />
                  </div>
                  <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                    <p className="text-[11px]">Advance</p>
                    <input
                      value={form.additionalServicesAdvanceAmount}
                      className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                      name="additionalServicesAdvanceAmount"
                      onChange={handleChange}
                    />
                  </div>

                  <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                    <p className="text-[11px]">Balance</p>
                    <input
                      className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                      name="additionalServicesBalanceAmount"
                      value={form.additionalServicesBalanceAmount}
                      onChange={handleChange}
                      disabled
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4">
                <h3>Restraunt Charges</h3>
                <div className="border border-white pb-2 space-y-6 pl-1 pr-1 pt-2">
                  <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                    <div>
                      <p className="text-[11px]">Total Charges</p>
                      {/* <p className="text-[7px] text-blue-400">History</p> */}
                    </div>
                    <input
                      className="text-black shrink-0 w-full xl:w-[60%] rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                      name="restaurantTotalCharges"
                      value={form.restaurantTotalCharges}
                      onChange={handleChange}
                      disabled
                    />
                  </div>

                  <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                    {/* <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]"> */}
                    <p className="text-[11px]">Total Paid</p>
                    {/* </label> */}
                    <input
                      className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                      name="restaurantPaidAmount"
                      value={form.restaurantPaidAmount}
                      onChange={handleChange}
                      disabled
                    />
                  </div>

                  <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                    {/* <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]"> */}
                    <p className="text-[11px]">Advance</p>
                    {/* </label> */}
                    <input
                      className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                      name="restaurantAdvanceAmount"
                      value={form.restaurantAdvanceAmount}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="w-full flex flex-col xl:flex-row items-start xl:items-center justify-between">
                    {/* <label className="font-medium text-[10px] sm:text-[9.5px] lg:text-[11.5px]"> */}
                    <p className="text-[11px]">Balance</p>
                    {/* </label> */}
                    <input
                      className="text-black w-full xl:w-[60%] border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                      name="restaurantBalanceAmount"
                      onChange={handleChange}
                      value={form.restaurantBalanceAmount}
                      disabled
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center gap-2 md:gap-4 items-end mt-5 text-xs">
            {/* <div className="w-[70%] md:w-[30%] items-center mb-4 md:mb-0">
              <p className="text-[11px]">Invoice Number</p>
              <input
                className="text-black w-full md:w-[79%] border border-gray-300 rounded px-3 py-1 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                name="nextInvoiceNumber"
                value={form.nextInvoiceNumber}
                onChange={handleChange}
              />
            </div> */}

            <button
              className="rounded-md effect-btn text-[8px] md:text-sm px-2 md:w-[20%] py-2 bg-green-600 text-white mr-2"
              onClick={handleclose}
            >
              CLOSE
            </button>
            <button
              disabled={!checkOutDisableCondition}
              className={`${
                checkOutDisableCondition
                  ? "effect-btn bg-[#C8102E] "
                  : "bg-gray-400 cursor-not-allowed"
              } rounded-md text-[8px] md:text-sm px-2  py-2 text-white`}
              onClick={() => {
                if (checkoutPermissions.addPermission) {
                  setShowConfirmModal(true);
                } else {
                  alert(
                    "Your current role doesn't have permission to do checkout!"
                  );
                }
              }}
            >
              CHECK OUT
            </button>
            {printDataDetails !== null && isPostSuccess && (
              <button
                type="button"
                className=" text-[8px] md:text-sm effect-btn  bg-[#00AF8A] text-white p-2 rounded"
                onClick={() => setPrintPage(true)}
              >
                Print Receipt
              </button>
            )}
          </div>
          {showConfirmModal && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
              <div className="bg-white p-6 rounded-lg shadow-xl text-center">
                <p className="text-md text-black font-medium mb-4">
                  Do you want to checkout the selected reservation details?
                </p>
                <div className="flex justify-center gap-4">
                  <button
                    className="px-4 py-2 text-black bg-gray-300 rounded hover:bg-gray-600"
                    onClick={() => {
                      onCheckOut();
                      setShowConfirmModal(false);
                    }}
                  >
                    Yes
                  </button>
                  <button
                    className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                    onClick={() => {
                      setShowConfirmModal(false);
                    }}
                  >
                    No
                  </button>
                </div>
              </div>
            </div>
          )}
          {checkoutSuccess && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
              <div className="bg-white p-6 rounded-lg shadow-xl text-center">
                <p className="text-lg font-semibold text-black mb-4">
                  Checkout done successfully!
                </p>
                <button
                  onClick={() => setCheckoutSuccess(false)}
                  className="px-4 py-2 text-black bg-gray-300 rounded hover:bg-gray-600"
                >
                  OK
                </button>
              </div>
            </div>
          )}
          {checkoutError.isOpen && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
              <div className="bg-white p-6 rounded-lg shadow-xl text-center">
                <p className="text-lg font-semibold text-black mb-4">
                  {checkoutError.errorMsg}
                </p>
                <button
                  onClick={() =>
                    setCheckoutError({ isOpen: false, errorMsg: "" })
                  }
                  className="px-4 py-2 text-white bg-gray-300 rounded hover:bg-gray-600"
                >
                  OK
                </button>
              </div>
            </div>
          )}
          <div className="mt-5">
            <h3 className="text-white">Tariff Charges</h3>
            <div className="mt-3 border-2 p-2">
              <div className="flex flex-col gap-2 sm:flex-row justify-between flex-wrap lg:px-2">
                <div className="w-full sm:w-[45%] items-center ">
                  <p className="text-[11px]">Tariff</p>
                  <input
                    className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="roomCharges"
                    value={form.updateSectionSingleDayTariff}
                    onChange={handleChange}
                    readOnly
                  />
                </div>
                <div className="w-full sm:w-[45%] items-center ">
                  <p className="text-[11px]">Nights</p>
                  <input
                    className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="noOfNights"
                    value={form.noOfNights}
                    onChange={handleChange}
                    readOnly
                  />
                </div>
                <div className="w-full sm:w-[45%] items-center ">
                  <p className="text-[11px]">Room Charges</p>
                  <input
                    className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="updateSectionRoomCharges"
                    value={form.updateSectionRoomCharges}
                    onChange={handleChange}
                  />
                </div>
                <div className="w-full sm:w-[45%] items-center">
                  <p className="text-[11px]">Tax %</p>
                  <select
                    name="updateSectionTax"
                    value={form.updateSectionTax}
                    onChange={handleChange}
                    className="w-full text-black text-[10px] lg:text-[11.5px] px-3 py-2 rounded-md"
                  >
                    <option>0</option>
                    {Array.isArray(fetchtaxsData) &&
                      fetchtaxsData?.map((item) => (
                        <option key={item.taxId}>{item.tax}</option>
                      ))}
                  </select>
                </div>
                <div className="w-full sm:w-[45%] items-center">
                  <p className="text-[11px]">Gross Amount</p>
                  <input
                    className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="tariffgrossAmount"
                    value={form.updateSectionGrossAmount}
                    onChange={handleChange}
                    readOnly
                  />
                </div>
              </div>
              {/* <div className="w-fit items-center sm:flex md:justify-end md:pr-[30px] md:mt-3 gap-10 mt-5 mx-auto">
                <p className="text-[11px]">Tax %</p>               
                <select
                  name="updateSectionTax"
                  value={form.updateSectionTax}
                  onChange={handleChange}
                  className="text-black text-[10px] sm:text-[9.5px] lg:text-[11.5px] px-3 py-2 rounded-md"
                >
                  <option>0</option>
                  {fetchtaxsData?.map((item) => (
                    <option key={item.taxId}>{item.tax}</option>
                  ))}
                </select>
              </div> */}
              <div className="flex justify-between items-center mt-3 lg:px-2">
                <button
                  className="effect-btn text-[9px] sm:text-[12px] p-2 rounded-md bg-gradient-to-b from-[#00e89d] to-[#00c2a8] text-white"
                  onClick={onUpdate}
                >
                  UPDATE
                </button>
                {/* <div className="w-[50%] sm:w-[40%] sm:flex items-center ">
                  <p className="text-[11px]">Gross Amount</p>
                  <input
                    className="text-black w-full sm:w-[70%] border border-gray-300 rounded px-3 py-1 text-[10px] sm:text-[9.5px] lg:text-[11.5px]"
                    name="tariffgrossAmount"
                    value={form.updateSectionGrossAmount}
                    onChange={handleChange}
                    readOnly
                  />
                </div> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default CheckOut;
