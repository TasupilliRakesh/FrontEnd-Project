import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  postreservation,
  resetReservationState,
} from "../../redux/reducers/reservationReducers";
import { fetchNewCompanyType } from "../../redux/reducers/newcompanyTypeSlice";
import { fetchBookingType } from "../../redux/reducers/RoomFacilitiesReducers/bookingTypeSlice";
import { fetchRoomsNumber } from "../../redux/reducers/RoomFacilitiesReducers/roomsNumberSlice";
import { fetchRoomsType } from "../../redux/reducers/RoomFacilitiesReducers/roomsTypeSlice";
import { fetchPlansType } from "../../redux/reducers/RoomFacilitiesReducers/plansTypeSlice";
import { fetchpaymentStatus } from "../../redux/reducers/RoomFacilitiesReducers/paymentStatus";
import { fetchpaymentMode } from "../../redux/reducers/RoomFacilitiesReducers/paymentMode";
import {
  fetchTariffDetails,
  resetTariffDetails,
} from "../../redux/reducers/getTariffByCompany";
import { fetchEveryUser } from "../../redux/reducers/getEveryUser";
import { fetchLatestnewcompanyType } from "../../redux/reducers/latestnewcompanyTypeSlice";
import { fetchInvoiceNumber } from "../../redux/reducers/walkinInvoiceGeneratorSlice";
import { fetchCompanyType } from "../../redux/reducers/RoomFacilitiesReducers/companyTypeSlice";
import { getAuthData } from "../../utils/userData";
import { IoIosArrowDown } from "react-icons/io";
import { SlArrowUp } from "react-icons/sl";
import { SlCalender } from "react-icons/sl";
import { useLocation, useNavigate } from "react-router-dom";
import "./NewReservationPage.css";
import statusCodes from "../../utils/statusCodes";
import { noShow } from "../../redux/reducers/noShow";
import { updatereservation } from "../../redux/reducers/reservationReducers";
import {
  trashReservationByBookingId,
  resetTrashReservationDetails,
} from "../../redux/reducers/trashReservationSlice";
import { fetchAdvanceType } from "../../redux/reducers/advanceTypeSlice";
import { ADVANCE_PAID_STATUS } from "../../utils/constants";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { fetchCustomervisithistoryType } from "../../redux/reducers/customervisithistory";
import { fetchReservationDetails } from "../../redux/reducers/getReservationByReservationId";
import { fetchtaxs } from "../../redux/reducers/RoomFacilitiesReducers/taxsReducers";
import { getPermissions } from "../../utils/permissions";
import DocumentPrinter from "../DocumentPrinter";
import { fetchGetallavailabilityroomsType } from "../../redux/reducers/getallavailabilityroomsTypeSlice";

const UpdateReservationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { reservationPermissions } = getPermissions();
  //recently added start
  9502965003
  const [showEditConfirmModal, setShowEditConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  const [showTrashSuccessModal, setShowTrashSuccessModal] = useState(false);
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const [showChildLimitModal, setShowChildLimitModal] = useState(false);
  const [childLimitMessage, setChildLimitMessage] = useState("");
  const [showPersonLimitModal, setShowPersonLimitModal] = useState(false);
  const [personLimitMessage, setPersonLimitMessage] = useState("");
  const [showGrossModal, setShowGrossModal] = useState(false);
  const [grossMessage, setGrossMessage] = useState("");
  const [showRoomChargesModal, setShowRoomChargesModal] = useState("");
  const [roomChargesMessage, setRoomChargesMessage] = useState("");
  const [printPage, setPrintPage] = useState(false);
  const [printDataDetails, setPrintDataDetails] = useState(null);
  const [isUpdateSuccess, setIsUpdateSuccess] = useState(false);
  const [minimumGrossAmount, setMinimumGrossAmount] = useState(0);
  const {
    fetchGetallavailabiolityroomsTypeData,
    getallavailabiolityroomsTypeDataFetchStatus,
  } = useSelector(
    (states) =>
      states.rootReducer.getallavailabilityroomsgetTypeReducer.fetchData
  );
  const { invoiceNumberData, invoiceDataFetchStatus } = useSelector(
    (state) => state.rootReducer.walkinInvoiceGeneratorReducer
  );
  const { reservationDetails, reservationDetailsFetchStatus } = useSelector(
    (state) => state.rootReducer.reservationByIdReducer
  );
  const [state, setState] = useState(null);

  useEffect(() => {
    setState({ reservationItem: reservationDetails });
    setFormDetails({
      companyName: reservationDetails?.companyName,
      guestName: reservationDetails?.guestName,
      bookingId: reservationDetails?.bookingId,
      phoneNumber: reservationDetails?.phone,
      bookingType: reservationDetails?.bookingType,
      roomNumbers: reservationDetails?.reservationRoomNos?.map((item) =>
        parseInt(item)
      ),
      roomType: reservationDetails?.roomType,
      planType: reservationDetails?.complementary,
      reference: reservationDetails?.reference,
      remarks: reservationDetails?.remark,
      checkInDate: dateExtractor(reservationDetails?.checkIn),
      checkInTime: timeExtractor(reservationDetails?.checkIn),
      checkOutDate: dateExtractor(reservationDetails?.checkOut),
      checkOutTime: timeExtractor(reservationDetails?.checkOut),
      noOfPersons: reservationDetails?.noOfPersons,
      noOfNights: reservationDetails?.noOfNights,
      noOfRooms: reservationDetails?.noOfRooms,
      noOfChilds: reservationDetails?.child,
      paymentStatus: reservationDetails?.paymentStatus,
      paymentMode: reservationDetails?.paymentModes,
      grossAmount: reservationDetails?.grossAmount,
      advance: reservationDetails?.advanceAmount,
      balanceAmount: reservationDetails?.balance,
      username: getAuthData().username,
      roomCharges: reservationDetails?.roomCharges,
      tax: reservationDetails?.tax,
    });
    // state = { reservationItem: reservationDetails };
  }, [reservationDetails]);

  const [gotoAdvance, setGotoAdvance] = useState(false);
  useEffect(() => {
    if (invoiceDataFetchStatus === statusCodes.SUCCESS) {
      setFormDetails((prev) => ({ ...prev, bookingId: invoiceNumberData }));
    }
  }, [invoiceDataFetchStatus]);
  const [selectedCompanies, setSelectedCompanies] = useState();
  const location = useLocation();
  const reservationId = location.state;

  const dateExtractor = (dateObj) => {
    if (dateObj) {
      const [date, time] = dateObj.split("T");
      return date;
    } else {
      return null;
    }
  };

  const timeExtractor = (dateObj) => {
    if (dateObj) {
      const [date, time] = dateObj.split("T");
      return time;
    } else {
      return null;
    }
  };

  const getEndDate = () => {
    const todayDate = new Date();
    todayDate.setDate(todayDate.getDate() + 1);
    return todayDate;
  };
  const [checkInAndOutDateDetails, setCheckInAndOutDateDetails] = useState([
    {
      startDate: reservationDetails?.checkIn
        ? new Date(dateExtractor(reservationDetails.checkIn))
        : new Date(),

      endDate: reservationDetails?.checkOut
        ? new Date(dateExtractor(reservationDetails.checkOut))
        : getEndDate(),
      key: "selection",
    },
  ]);

  const [formDetails, setFormDetails] = useState({
    companyName: state?.reservationItem?.companyName,
    guestName: state?.reservationItem?.guestName,
    bookingId: state?.reservationItem?.bookingId,
    phoneNumber: state?.reservationItem?.phone,
    bookingType: state?.reservationItem?.bookingType,
    roomNumbers: state?.reservationItem?.reservationRoomNos?.map((item) =>
      parseInt(item)
    ),
    roomType: state?.reservationItem?.roomType,
    planType: state?.reservationItem?.complementary,
    reference: state?.reservationItem?.reference,
    remarks: state?.reservationItem?.remark,
    checkInDate: dateExtractor(state?.reservationItem?.checkIn),
    checkInTime: timeExtractor(state?.reservationItem?.checkIn),
    checkOutDate: dateExtractor(state?.reservationItem?.checkOut),
    checkOutTime: timeExtractor(state?.reservationItem?.checkOut),
    noOfPersons: state?.reservationItem?.noOfPersons,
    noOfNights: state?.reservationItem?.noOfNights,
    noOfRooms: state?.reservationItem?.noOfRooms,
    noOfChilds: state?.reservationItem?.child,
    paymentStatus: state?.reservationItem?.paymentStatus,
    paymentMode: state?.reservationItem?.paymentModes,
    grossAmount: state?.reservationItem?.grossAmount,
    advance: state?.reservationItem?.advanceAmount,
    balanceAmount: state?.reservationItem?.balance,
    username: getAuthData().userName,
    roomCharges: state?.reservationItem?.roomCharges,
    tax: state?.reservationItem?.tax,
  });

  const [notAlphaNumeric, setNotAlphaNumeric] = useState(false);

  const { trashReservationTrashStatus } = useSelector(
    (state) => state.rootReducer.trashReservationReducer
  );

  // useEffect(() => {
  //   if (trashReservationTrashStatus === statusCodes.SUCCESS) {
  //     // alert("Data trashed successfully!");
  //     setShowTrashSuccessModal(true);
  //     dispatch(resetTrashReservationDetails());
  //     setFormDetails({
  //       companyName: "",
  //       guestName: "",
  //       bookingId: "",
  //       phoneNumber: "",
  //       bookingType: "",
  //       roomNumbers: [],
  //       roomType: "",
  //       planType: "",
  //       reference: "",
  //       remarks: "",
  //       checkInDate: "",
  //       checkInTime: "",
  //       checkOutDate: "",
  //       checkOutTime: "",
  //       noOfPersons: "",
  //       noOfNights: "",
  //       noOfRooms: "",
  //       noOfChilds: "",
  //       paymentStatus: "",
  //       paymentMode: "",
  //       grossAmount: "",
  //       advance: "",
  //       balanceAmount: "",
  //       username: getAuthData().userName,
  //     });
  //   }
  // }, [trashReservationTrashStatus]);

  const getFieldBehavior = (config) => {
    // const [visibility, behavior] = config || [];
    if (!config) return null;
    const alteredConfig = config.map((item) => item.toLowerCase());
    const isDisabled = alteredConfig.includes("hidden");
    const isRequired = alteredConfig.includes("mandatory");
    const isCopyOnly = alteredConfig.includes("copypaste");
    const isTextOnly = alteredConfig.includes("text");

    const handleKeyDown = (e) => {
      const isPaste = e.ctrlKey && e.key.toLowerCase() === "v";
      const isBackspace = e.key === "Backspace";

      if (isCopyOnly && !isPaste && !isBackspace) {
        e.preventDefault();
      }
    };
    const handlePaste = (e) => {
      e.preventDefault();
    };
    return {
      disabled: isDisabled,
      required: isRequired,
      onKeyDown: isCopyOnly ? handleKeyDown : undefined,
      onPaste: isTextOnly ? handlePaste : undefined,
    };
  };

  const getFieldStatus = (config) => {
    let isRequired;
    let isDisabled;
    if (config === "MANDATORY") {
      isRequired = true;
    }
    if (config === "HIDDEN") {
      isDisabled = true;
    }
    return { required: isRequired, disabled: isDisabled };
  };
  const [formValidations, setFormValidations] = useState({
    referenceValidations: "",
    nameValidations: "",
    phoneValidations: "",
    guestNameValidations: "",
    remarksValidations: "",
    bookingIdValidations: "",
  });
  const [isRequiredFormValidations, setIsRequiredFormValidations] = useState({
    guestPhotoValidations: "",
  });
  const [grossAmountValidations, setGrossAmountValidations] = useState(null);
  const [selectedCompanyDetails, setSelectedCompanyDetails] = useState("");

  const getOnlyDate = (date) => {
    const formattedDate = new Date(date);
    return format(formattedDate, "yyyy-MM-dd");
  };

  // const edit = (e) => {
  //   e.preventDefault();
  //   alert("Do you want to update reservation details?");

  //   dispatch(
  //     updatereservation({
  //       id: state.reservationItem.id,
  //       balance: formDetails.balanceAmount,
  //       advanceAmount: formDetails.advance,
  //       reference: formDetails.reference,
  //       bookingId: formDetails.bookingId,
  //       bookingType: formDetails.bookingType,
  //       child: formDetails.noOfChilds,
  //       companyName: formDetails.companyName,
  //       complementary: formDetails.planType,
  //       grossAmount: formDetails.grossAmount,
  //       guestName: formDetails.guestName,
  //       noOfNights: formDetails.noOfNights,
  //       noOfRooms: formDetails.noOfRooms,
  //       noOfPersons: formDetails.noOfPersons,
  //       phone: formDetails.phoneNumber,
  //       remark: formDetails.remarks,
  //       roomType: formDetails.roomType,
  //       reservationRoomNos: formDetails.roomNumbers,
  //       checkIn: `${getOnlyDate(checkInAndOutDateDetails[0].startDate)}T${
  //         formDetails.checkInTime
  //       }`,
  //       paymentModes: formDetails.paymentMode,
  //       paymentStatus: formDetails.paymentStatus,
  //       checkOut: `${getOnlyDate(checkInAndOutDateDetails[0].endDate)}T${
  //         formDetails.checkOutTime
  //       }`,
  //       loggedUserName: formDetails.username,
  //     })
  //   );
  // };

  const edit = (e) => {
    if (reservationPermissions.editPermission) {
      e.preventDefault();
      setShowEditConfirmModal(true);
    } else {
      alert("Your current role doesn't have role to edit reservation details!");
    }
  };

  const handleEditConfirmYes = () => {
    setShowEditConfirmModal(false);
    setPrintDataDetails(formDetails);
    dispatch(
      updatereservation({
        id: state.reservationItem.id,
        balance: formDetails.balanceAmount,
        advanceAmount: formDetails.advance,
        reference: formDetails.reference,
        bookingId: formDetails.bookingId,
        bookingType: formDetails.bookingType,
        child: formDetails.noOfChilds,
        companyName: formDetails.companyName,
        complementary: formDetails.planType,
        grossAmount: formDetails.grossAmount,
        guestName: formDetails.guestName,
        noOfNights: formDetails.noOfNights,
        noOfRooms: formDetails.noOfRooms,
        noOfPersons: formDetails.noOfPersons,
        phone: formDetails.phoneNumber,
        remark: formDetails.remarks,
        roomType: formDetails.roomType,
        reservationRoomNos: formDetails.roomNumbers,
        checkIn: `${getOnlyDate(checkInAndOutDateDetails[0].startDate)}T${
          formDetails.checkInTime
        }:00`,
        checkOut: `${getOnlyDate(checkInAndOutDateDetails[0].endDate)}T${
          formDetails.checkOutTime
        }:00`,
        paymentModes: formDetails.paymentMode,
        paymentStatus: formDetails.paymentStatus,
        loggedUserName: formDetails.username,
        roomCharges: formDetails.roomCharges,
        tax: Number(formDetails.tax),
      })
    );
  };

  const firstTimeData = useRef(true);
  useEffect(() => {
    if (!firstTimeData.current) {
      if (selectedCompanyDetails?.companyName?.toLowerCase() === "walkin") {
        dispatch(fetchInvoiceNumber());
      }
      // else {
      //   setFormDetails((prev) => ({ ...prev, bookingId: "" }));
      // }
      setFormDetails((prev) => ({
        ...prev,
        planType: selectedCompanyDetails?.type?.[0],
        checkInTime: selectedCompanyDetails?.bookingStartTime?.split("T")[1],
        checkOutTime: selectedCompanyDetails?.bookingEndTime?.split("T")[1],
        // roomType: selectedCompanyDetails?.roomType?.[0],
      }));
    }
    firstTimeData.current = false;

    setFormValidations({
      referenceValidations: getFieldBehavior(selectedCompanyDetails?.reference),
      nameValidations: getFieldBehavior(selectedCompanyDetails?.name),
      phoneValidations: getFieldBehavior(selectedCompanyDetails?.phoneNumber),
      guestNameValidations: getFieldBehavior(selectedCompanyDetails?.guestName),
      remarksValidations: getFieldBehavior(selectedCompanyDetails?.remarks),
      bookingIdValidations: getFieldBehavior(selectedCompanyDetails?.bookingId),
    });
    setIsRequiredFormValidations({
      guestPhotoValidations: getFieldStatus(
        selectedCompanyDetails?.guestPhotoUrl
      ),
    });
  }, [selectedCompanyDetails]);

  //RoomNoStart
  const [isRoomNoOpen, setIsRoomNoOpen] = useState(false);
  const roomNoDropdownRef = useRef();
  const toggleRoomNoOption = (value) => {
    const updated = formDetails.roomNumbers.includes(value)
      ? formDetails.roomNumbers.filter((v) => v !== value)
      : [...formDetails.roomNumbers, value];

    setFormDetails((prev) => ({
      ...prev,
      roomNumbers: updated,
    }));
  };
  const bookingDetailsTypes = [
    { type: "Single", rate: "1000/-" },
    { type: "Double", rate: "1200/-" },
    { type: "Triple", rate: "1800/-" },
  ];

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        roomNoDropdownRef.current &&
        !roomNoDropdownRef.current.contains(event.target)
      ) {
        setIsRoomNoOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  //RoomNoEnd
  //Payment Status
  const [isPaymentStatusOpen, setIsPaymentStatusOpen] = useState(false);
  const paymentStatusDropdownRef = useRef();
  const togglePaymentStatusOption = (value) => {
    const updated = formDetails.paymentStatus.includes(value)
      ? formDetails.paymentStatus.filter((v) => v !== value)
      : [...formDetails.paymentStatus, value];

    setFormDetails((prev) => ({
      ...prev,
      paymentStatus: updated,
    }));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        paymentStatusDropdownRef.current &&
        !paymentStatusDropdownRef.current.contains(event.target)
      ) {
        setIsPaymentStatusOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  //Payment Status

  //Payment Mode
  const [isPaymentModeOpen, setIsPaymentModeOpen] = useState(false);
  const paymentModeDropdownRef = useRef();
  const togglePaymentModeOption = (value) => {
    const updated = formDetails.paymentMode.includes(value)
      ? formDetails.paymentMode.filter((v) => v !== value)
      : [...formDetails.paymentMode, value];

    setFormDetails((prev) => ({
      ...prev,
      paymentMode: updated,
    }));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        paymentModeDropdownRef.current &&
        !paymentModeDropdownRef.current.contains(event.target)
      ) {
        setIsPaymentModeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  //Payment Mode

  const onSave = (e) => {
    e.preventDefault();
    const confirmStatus = confirm(
      `Do you want to add the reservation details?`
    );
    if (confirmStatus) {
      const alteredFormDetails = {
        companyName: selectedCompanyDetails.companyName,
        guestName: formDetails.guestName,
        bookingId: formDetails.bookingId,
        phone: formDetails.phoneNumber,
        reference: formDetails.reference,
        remark: formDetails.remarks,
        bookingType: formDetails.bookingType,
        checkIn: `${formDetails.checkInDate}T${formDetails.checkInTime}`,
        checkOut: `${formDetails.checkOutDate}T${formDetails.checkOutTime}`,
        reservationRoomNos: formDetails.roomNumbers.map((item) =>
          item.toString()
        ),
        roomType: formDetails.roomType,
        complementary: formDetails.planType,
        paymentStatus: formDetails.paymentStatus,
        noOfRooms: Number(formDetails.noOfRooms),
        noOfNights: Number(formDetails.noOfNights),
        child: Number(formDetails.noOfChilds),
        noOfPersons: Number(formDetails.noOfPersons),
        grossAmount: Number(formDetails.grossAmount),
        // advanceAmount: Number(formDetails.advance),
        advanceAmount: 0,
        balance: Number(formDetails.balanceAmount),
        // paymentModes: formDetails.paymentMode,
        loggedUserName: formDetails.username,
      };
      dispatch(postreservation(alteredFormDetails));
    }
  };

  const handleBookingTypeChange = (bookingType) => {
    if (formDetails.companyName && bookingType) {
      const tariffGetJSON = {
        companyName: formDetails.companyName,
        bookingType: bookingType,
      };
      dispatch(fetchTariffDetails(tariffGetJSON));
      // console.log("the selected companies are", selectedCompanies);
      // const selectedCompany = selectedCompanies.find((item) =>
      //   item.bookingType.includes(bookingType)
      // );
      // if (selectedCompany) {
      //   setSelectedCompanyDetails(selectedCompany);
      // } else {
      //   alert("Tariff Details are not present for the selected booking type!");
      //   setFormDetails((prev) => ({
      //     ...prev,
      //     bookingType: "",
      //     checkInTime: "",
      //     checkOutTime: "",
      //     roomType: "",
      //     planType: "",
      //   }));
      //   setSelectedCompanyDetails("");
      // }
      // console.log("the selected company is", selectedCompany);
      // const selectedCompany = selectedCompanies.find(
      //   (item) => item.bookingType[0] === bookingType
      // );
      // setSelectedCompanyDetails(selectedCompany);
      // console.log("setted compnay details to ", selectedCompany);
    } else {
      dispatch(resetTariffDetails());
      // setSelectedCompanyDetails("");
      setFormDetails((prev) => ({
        ...prev,
        checkInTime: "",
        checkOutTime: "",
        roomType: "",
      }));
    }
  };

  const handleGrossAmountDependency = () => {
    setFormDetails((prev) => ({ ...prev, grossAmount: "", roomCharges: "" }));
  };

  const handleNoOfRoomsDependency = () => {
    setFormDetails((prev) => ({
      ...prev,
      noOfPersons: "",
      noOfChilds: "",
      grossAmount: "",
      roomCharges: "",
    }));
  };

  const handleCheckDateChange = (checkInDate, checkOutDate) => {
    if (checkInDate && checkOutDate) {
      const checkInDateFormatted = new Date(checkInDate);
      const checkOutDateFormatted = new Date(checkOutDate);
      const diffInMs = checkOutDateFormatted - checkInDateFormatted;

      const nights = diffInMs / (1000 * 60 * 60 * 24);
      setFormDetails((prev) => ({
        ...prev,
        noOfNights: nights > 0 ? nights : 0,
      }));
    }
  };

  useEffect(() => {
    const mainDetails = checkInAndOutDateDetails[0];
    if (mainDetails.startDate && mainDetails.endDate) {
      const checkInDate = new Date(mainDetails.startDate);
      const checkOutDate = new Date(mainDetails.endDate);
      checkInDate.setHours(0, 0, 0, 0);
      checkOutDate.setHours(0, 0, 0, 0);
      const diffInMs = checkOutDate - checkInDate;
      const nights = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
      setFormDetails((prev) => ({
        ...prev,
        noOfNights: nights > 0 ? nights : 0,
      }));
    }
  }, [checkInAndOutDateDetails]);

  useEffect(() => {
    dispatch(fetchNewCompanyType());
    dispatch(fetchBookingType());
    dispatch(fetchRoomsNumber());
    dispatch(fetchRoomsType());
    dispatch(fetchPlansType());
    dispatch(fetchpaymentStatus());
    dispatch(fetchpaymentMode());
    dispatch(fetchEveryUser());
    dispatch(fetchLatestnewcompanyType());
    dispatch(fetchCompanyType());
    dispatch(fetchAdvanceType());
    dispatch(fetchReservationDetails(reservationId));
    dispatch(fetchtaxs());
    dispatch(fetchGetallavailabilityroomsType());
  }, [dispatch]);

  const { fetchtaxsData } = useSelector(
    (state) => state.rootReducer.taxReducers.fetchData
  );

  const { fetchCompanyTypeData, companyTypeDataFetchStatus } = useSelector(
    (state) => state.rootReducer.companyTypeReducer.fetchData
  );
  const { fetchLatestnewcompanyTypeData, latestnewcompanyTypeDataFetchStatus } =
    useSelector(
      (state) => state.rootReducer.latestnewcompanyTypeReducer.fetchData
    );

  const { fetchnewCompanyTypeData } = useSelector(
    (states) => states.rootReducer.newcompanyTypeReducer.fetchData
  );
  const { fetchBookingTypeData } = useSelector(
    (state) => state.rootReducer.bookingTypeReducer.fetchData
  );
  const { fetchRoomsNumberData } = useSelector(
    (state) => state.rootReducer.roomsNumberReducer.fetchData
  );
  const { fetchRoomsTypeData } = useSelector(
    (state) => state.rootReducer.roomsTypeReducer.fetchData
  );
  const { fetchPlansTypeData } = useSelector(
    (state) => state.rootReducer.plansTypeReducer.fetchData
  );

  const { fetchpaymentStatusData } = useSelector(
    (state) => state.rootReducer.paymentStatus.fetchData
  );

  const { fetchpaymentModeData } = useSelector(
    (state) => state.rootReducer.paymentMode.fetchData
  );

  const { fetchAdvanceTypeData, advanceTypeDataFetchStatus } = useSelector(
    (state) => state.rootReducer.advanceTypeReducer.fetchData
  );

  const { allUsers } = useSelector(
    (state) => state.rootReducer.getEveryUserReducer
  );

  const { postreservationData, reservationDataPostMode } = useSelector(
    (state) => state.rootReducer.reservationReducer.postData
  );

  const { putreservationData, reservationDataPutMode } = useSelector(
    (state) => state.rootReducer.reservationReducer.putData
  );
  const { tariffDetails, tariffDetailsFetchStatus } = useSelector(
    (state) => state.rootReducer.fetchTariffDetailsReducer
  );

  useEffect(() => {
    const selectedCompaniesItem = fetchnewCompanyTypeData?.find(
      (company) => company.companyName === state?.reservationItem?.companyName
    );
    setSelectedCompanyDetails(selectedCompaniesItem);
    handleBookingTypeChange(state?.reservationItem?.bookingType);
    // setSelectedCompanies(selectedCompaniesItem);
  }, [fetchnewCompanyTypeData]);
  const didExecuteOnce = useRef(false);

  useEffect(() => {
    if (!didExecuteOnce.current && selectedCompanies?.length > 0) {
      handleBookingTypeChange(state?.reservationItem?.bookingType);
      didExecuteOnce.current = true;
    }
  }, [selectedCompanies]);

  useEffect(() => {
    if (advanceTypeDataFetchStatus === statusCodes.SUCCESS) {
      const { data } = fetchAdvanceTypeData;
      const currentBookingIdAdvanceDetails = data?.findLast(
        (item) =>
          item.bookingId === state?.reservationItem?.bookingId &&
          item.paidStatus !== ADVANCE_PAID_STATUS.ADDITIONAL_SERVICES
      );
      if (currentBookingIdAdvanceDetails) {
        setFormDetails((prev) => ({
          ...prev,
          advance:
            currentBookingIdAdvanceDetails.grossAmount -
            currentBookingIdAdvanceDetails.remainingBalance,
        }));
      }
    }
  }, [advanceTypeDataFetchStatus]);

  useEffect(() => {
    return () => {
      dispatch(resetReservationState());
      dispatch(resetTariffDetails());
    };
  }, [dispatch]);

  const timeFormatter = (time) => {
    return time.toString().padStart(2, "0");
  };
  useEffect(() => {
    if (tariffDetailsFetchStatus === statusCodes.LOADING) {
      setFormDetails((prev) => ({
        ...prev,
        checkInTime: "",
        checkOutTime: "",
      }));
    }
    if (tariffDetailsFetchStatus === statusCodes.SUCCESS) {
      // console.log("the tariff time", tariffDetails.checkInTime);
      const checkInTimeFromTariff = `${timeFormatter(
        tariffDetails.checkInTime[3]
      )}:${timeFormatter(tariffDetails.checkInTime[4])}`;
      const checkOutTimeFromTariff = `${timeFormatter(
        tariffDetails.checkoutTime[3]
      )}:${timeFormatter(tariffDetails.checkoutTime[4])}`;
      setFormDetails((prev) => ({
        ...prev,
        checkInTime: checkInTimeFromTariff,
        checkOutTime: checkOutTimeFromTariff,
      }));
      setGrossAmountValidations(getFieldBehavior([tariffDetails.grossAmount]));
    }
    if (tariffDetailsFetchStatus === statusCodes.ERROR) {
      alert(tariffDetails);
      setFormDetails((prev) => ({ ...prev, bookingType: "" }));
    }
  }, [tariffDetailsFetchStatus]);

  useEffect(() => {
    if (reservationDataPutMode === statusCodes.ERROR) {
      alert(putreservationData);
    }
    if (reservationDataPutMode === statusCodes.SUCCESS) {
      // alert("Data Updated Successfully!");
      setIsUpdateSuccess(true);
      setShowSuccessModal(true);
      dispatch(resetTariffDetails());
      setFormDetails({
        companyName: "",
        guestName: "",
        bookingId: "",
        phoneNumber: "",
        bookingType: "",
        roomNumbers: [],
        roomType: "",
        planType: "",
        reference: "",
        remarks: "",
        checkInDate: "",
        checkInTime: "",
        checkOutDate: "",
        checkOutTime: "",
        noOfPersons: "",
        noOfNights: "",
        noOfRooms: "",
        noOfChilds: "",
        paymentStatus: [],
        paymentMode: [],
        grossAmount: "",
        advance: "0",
        balanceAmount: "",
        roomCharges: "",
        tax: 0,
      });
    }
  }, [reservationDataPutMode]);

  useEffect(() => {
    if (reservationDataPostMode === statusCodes.ERROR) {
      alert(postreservationData);
    }
    if (reservationDataPostMode === statusCodes.SUCCESS) {
      alert("Data Posted Successfully!");
      if (gotoAdvance && formDetails.bookingId) {
        navigate("/advancepage", {
          state: { bookingId: formDetails.bookingId },
        });
      }
      setGotoAdvance(false);
      setFormDetails({
        companyName: "",
        guestName: "",
        bookingId: "",
        phoneNumber: "",
        bookingType: "",
        roomNumbers: [],
        roomType: "",
        planType: "",
        reference: "",
        remarks: "",
        checkInDate: "",
        checkInTime: "",
        checkOutDate: "",
        checkOutTime: "",
        noOfPersons: "",
        noOfNights: "",
        noOfRooms: "",
        noOfChilds: "",
        paymentStatus: [],
        paymentMode: [],
        grossAmount: "",
        advance: "0",
        balanceAmount: "",
      });
    }
  }, [reservationDataPostMode]);

  useEffect(() => {
    if (formDetails.bookingType && checkInAndOutDateDetails) {
      if (
        formDetails.bookingType.toLowerCase().includes("hours") ||
        formDetails.bookingType.toLowerCase().includes("1 day") ||
        formDetails.bookingType.toLowerCase().includes("dayuse")
      ) {
        setFormDetails((prev) => ({
          ...prev,
          noOfNights: 0,
        }));
        setCheckInAndOutDateDetails((prev) => [
          { ...prev[0], endDate: prev[0].startDate },
        ]);
      }
    }
  }, [formDetails.bookingType]);

  // console.log("the deeee", fetchnewCompanyTypeData);
  // console.log("form validations", formValidations);
  const getPattern = (type) => {
    if (type.includes("NUMERIC")) {
      return /^[0-9]*$/;
    } else if (type.includes("ALPHABETIC")) {
      return /^[a-zA-Z]*$/;
    } else if (type.includes("ALPHANUMERIC")) {
      return /^[a-zA-Z0-9]*$/;
    } else {
      return /.*/;
    }
  };

  const onGrossAmountBlur = (e) => {
    const grossAmount = e.target.value;
    // if (grossAmount && Number(grossAmount) < minimumGrossAmount) {
    //   setFormDetails((prev) => ({
    //     ...prev,
    //     grossAmount: "",
    //     balanceAmount: "",
    //   }));
    //   alert(
    //     `Minimum gross amount for given details is Rs. ${minimumGrossAmount}!`
    //   );
    // }
    const noOfFullRooms = Math.floor(
      Number(formDetails?.noOfPersons) / Number(selectedCompanyDetails?.adults)
    );
    const peopleRemaining =
      Number(formDetails?.noOfPersons) % Number(selectedCompanyDetails?.adults);

    const amountProvider = (noOfPersons) => {
      switch (noOfPersons) {
        case 1:
          return tariffDetails?.singlePersonRate;

        case 2:
          return tariffDetails?.doublePersonRate;

        case 3:
          return tariffDetails?.triplePersonRate;

        case 4:
          return tariffDetails?.fourPersonRate;
        default:
          return null;
      }
    };

    const grossMinAmountPerDay =
      noOfFullRooms * amountProvider(Number(selectedCompanyDetails?.adults)) +
      amountProvider(peopleRemaining);

    let grossMinAmount;
    if (Number(formDetails.noOfNights) < 2) {
      grossMinAmount = grossMinAmountPerDay;
    } else {
      grossMinAmount = grossMinAmountPerDay * Number(formDetails.noOfNights);
    }
    if (Number(grossAmount) < grossMinAmount) {
      setFormDetails((prev) => ({
        ...prev,
        grossAmount: "",
        balanceAmount: "",
      }));
      alert(`Minimum gross amount is Rs. ${grossMinAmount}!`);
    } else if (
      Number(formDetails.noOfNights) === 0 &&
      Number(grossAmount) < Number(tariffDetails?.singlePersonRate)
    ) {
      setFormDetails((prev) => ({
        ...prev,
        grossAmount: "",
        balanceAmount: "",
      }));
      alert(
        `Minimum gross amount is Rs. ${Number(
          tariffDetails?.singlePersonRate
        )}!`
      );
    }
  };

  const onRoomChargesBlur = (e) => {
    const roomCharges = e.target.value;
    const noOfFullRooms = Math.floor(
      Number(formDetails?.noOfPersons) / Number(selectedCompanyDetails?.adults)
    );
    const peopleRemaining =
      Number(formDetails?.noOfPersons) % Number(selectedCompanyDetails?.adults);

    const amountProvider = (noOfPersons) => {
      switch (noOfPersons) {
        case 1:
          return tariffDetails?.singlePersonRate;

        case 2:
          return tariffDetails?.doublePersonRate;

        case 3:
          return tariffDetails?.triplePersonRate;

        case 4:
          return tariffDetails?.fourPersonRate;
        default:
          return null;
      }
    };

    const roomChargesMinAmountPerDay =
      noOfFullRooms * amountProvider(Number(selectedCompanyDetails?.adults)) +
      amountProvider(peopleRemaining);

    let roomChargesMinAmount;
    if (Number(formDetails.noOfNights) < 2) {
      roomChargesMinAmount = roomChargesMinAmountPerDay;
    } else {
      roomChargesMinAmount =
        roomChargesMinAmountPerDay * Number(formDetails.noOfNights);
    }
    if (Number(roomCharges) < roomChargesMinAmount) {
      setFormDetails((prev) => ({
        ...prev,
        roomCharges: "",
        balanceAmount: "",
      }));
      // alert(`Minimum gross amount is Rs. ${grossMinAmount}!`);
      setRoomChargesMessage(
        `Minimum room charges amount is Rs. ${roomChargesMinAmount}!`
      );
      setShowRoomChargesModal(true);
    } else if (
      Number(formDetails.noOfNights) === 0 &&
      Number(roomCharges) < Number(tariffDetails?.singlePersonRate)
    ) {
      setFormDetails((prev) => ({
        ...prev,
        roomCharges: "",
        balanceAmount: "",
      }));
      // alert(
      //   `Minimum roomCharges amount is Rs. ${Number(
      //     selectedCompanyDetails?.singlePersonRate
      //   )}!`
      // );
      setRoomChargesMessage(
        `Minimum room charges amount is Rs. ${Number(
          tariffDetails?.singlePersonRate
        )}!`
      );
      setShowRoomChargesModal(true);
    }
  };

  const onBlurNoOfPersons = (e) => {
    const noOfPersons = e.target.value;
    if (
      formDetails.noOfRooms &&
      selectedCompanyDetails &&
      selectedCompanyDetails.adults
    ) {
      const minNoOfPersons =
        (Number(formDetails.noOfRooms) - 1) *
          Number(selectedCompanyDetails.adults) +
        1;
      const maxNoOfPersons =
        Number(formDetails.noOfRooms) * Number(selectedCompanyDetails.adults);
      if (noOfPersons > maxNoOfPersons) {
        setFormDetails((prev) => ({
          ...prev,
          noOfPersons: "",
        }));
        // alert(
        //   `Number of persons per room can't be greater than ${maxNoOfPersons}!`
        // );
        setPersonLimitMessage(
          `Number of persons per room can't be greater than ${maxNoOfPersons}!`
        );
        setShowPersonLimitModal(true);
        return;
      }
      if (noOfPersons < minNoOfPersons) {
        setFormDetails((prev) => ({
          ...prev,
          noOfPersons: "",
        }));
        // alert(`Number of persons can't be less than ${minNoOfPersons}!`);
        setPersonLimitMessage(
          `Number of persons can't be less than ${minNoOfPersons}!`
        );
        setShowPersonLimitModal(true);
        return;
      }
    }
    // if (formDetails.noOfRooms) {
    //   if (noOfPersons > formDetails.noOfRooms * 3) {
    //     setFormDetails((prev) => ({
    //       ...prev,
    //       noOfPersons: "",
    //     }));
    //     alert(
    //       `Number of persons can't be greater than ${
    //         formDetails.noOfRooms * 3
    //       }!`
    //     );
    //   }
    // }
  };

  const onBlurNoOfChilds = (e) => {
    const noOfChilds = e.target.value;

    if (
      formDetails.noOfRooms &&
      selectedCompanyDetails &&
      selectedCompanyDetails.childs
    ) {
      const minNoOfChilds =
        (Number(formDetails.noOfRooms) - 1) *
        Number(selectedCompanyDetails.childs);
      const maxNoOfChilds =
        Number(formDetails.noOfRooms) * Number(selectedCompanyDetails.childs);
      if (noOfChilds > maxNoOfChilds) {
        setFormDetails((prev) => ({
          ...prev,
          noOfChilds: "",
        }));
        // alert(
        //   `Number of childs per room can't be greater than ${maxNoOfChilds}!`
        // );
        setChildLimitMessage(
          `Number of childs per room can't be greater than ${maxNoOfChilds}!`
        );
        setShowChildLimitModal(true);
      }
      // if (noOfChilds < minNoOfChilds) {
      //   setFormDetails((prev) => ({
      //     ...prev,
      //     noOfChilds: "",
      //   }));
      //   alert(`Number of childs can't be less than ${minNoOfChilds}!`);
      // }
    }
    // if (formDetails.noOfRooms) {
    //   if (noOfChilds > formDetails.noOfRooms * 3) {
    //     setFormDetails((prev) => ({
    //       ...prev,
    //       noOfChilds: "",
    //     }));
    //     alert(
    //       `Number of childs can't be greater than ${
    //         formDetails.noOfRooms * 3
    //       }!`
    //     );
    //   }
    // }
  };

  useEffect(() => {
    if (formDetails.grossAmount) {
      const balance =
        Number(formDetails.grossAmount) - Number(formDetails.advance) < 0
          ? 0
          : Number(formDetails.grossAmount) - Number(formDetails.advance);
      setFormDetails((prev) => ({ ...prev, balanceAmount: balance }));
    }
  }, [formDetails.grossAmount, formDetails.advance]);

  useEffect(() => {
    if (
      formDetails.noOfPersons &&
      formDetails.noOfNights &&
      formDetails.noOfRooms
    ) {
      let rate;
      if (formDetails.noOfPersons == 1) {
        rate = tariffDetails?.singlePersonRate;
      } else if (formDetails.noOfPersons == 2) {
        rate = tariffDetails?.doublePersonRate;
      } else if (formDetails.noOfPersons == 3) {
        rate = tariffDetails?.triplePersonRate;
      }
      const total =
        Number(rate) *
        Number(formDetails.noOfRooms) *
        Number(formDetails.noOfNights);
      setMinimumGrossAmount(total);
    }
  }, [formDetails.noOfPersons, formDetails.noOfNights, formDetails.noOfRooms]);

  const isMainDetailsNotSelected = !selectedCompanyDetails;
  const show = (e) => {
    const ConfirmNoShow = confirm(
      "Do you want to add this user to no show?",
      formDetails.guestName
    );

    if (ConfirmNoShow) {
      dispatch(
        noShow({
          bookingId: formDetails.bookingId,
          id: state.reservationItem.id,
        })
      );
    }
  };

  // const deleteBooking = (bookingId) => {
  //   const didConfirm = confirm(
  //     `Do you want to delete the reservation with booking id - ${bookingId}`
  //   );
  //   if (didConfirm) {
  //     dispatch(trashReservationByBookingId(bookingId));
  //   }
  // };
  const deleteBooking = (bookingId) => {
    setSelectedBookingId(bookingId);
    setShowDeleteModal(true);
  };

  const handleDeleteConfirmYes = () => {
    if (selectedBookingId) {
      dispatch(trashReservationByBookingId(selectedBookingId));
      setShowDeleteModal(false);
      setSelectedBookingId(null);
    }
  };

  const formatDate = (date) => {
    return format(new Date(date), "d MMM yyyy");
  };

  const [dateSelectorVisible, setDateSelectorVisible] = useState(false);
  const dateSelectorRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dateSelectorRef.current &&
        !dateSelectorRef.current.contains(event.target)
      ) {
        setDateSelectorVisible(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  //phone history data based on the customer visit history start
  const {
    phoneHistoryData,
    // idProofHistoryData,
    customervisithistoryTypeDataFetchStatus,
  } = useSelector((state) => state.rootReducer.customervisithistoryTypeReducer);

  // Phone Number Debounce
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (formDetails.phoneNumber.length === 10) {
        dispatch(
          fetchCustomervisithistoryType({
            phoneNumber: formDetails.phoneNumber,
          })
        );
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [formDetails.phoneNumber, dispatch]);

  const handleSearchClick = () => {
    setShowSearchPanel(true);
  };

  const handleclose = () => {
    setFormDetails({
      companyName: "",
      guestName: "",
      bookingId: "",
      phoneNumber: "",
      bookingType: "",
      roomNumbers: [],
      roomType: "",
      planType: "",
      reference: "",
      remarks: "",
      checkInDate: "",
      checkInTime: "",
      checkOutDate: "",
      checkOutTime: "",
      noOfPersons: "",
      noOfNights: "",
      noOfRooms: "",
      noOfChilds: "",
      paymentStatus: [],
      paymentMode: [],
      grossAmount: "",
      advance: "0",
      balanceAmount: "",
    });
    navigate("/dashboardCalender");
  };

  const onBlurBookingId = (e) => {
    const value = e.target.value;
    const hasAlphabet = /[a-zA-Z]/.test(value);
    const hasDigit = /\d/.test(value);
    if (!(hasAlphabet && hasDigit)) {
      setFormDetails((prev) => ({ ...prev, bookingId: "" }));
      setNotAlphaNumeric(true);
      // alert("Booking Id should contain both alphabets and numbers");
      // console.log("Invalid Booking ID: Resetting...");
    }
  };

  useEffect(() => {
    if (
      formDetails.roomCharges !== undefined &&
      formDetails.tax !== undefined
    ) {
      const roomCharge = Number(formDetails.roomCharges);
      const tax = Number(formDetails.tax);
      const finalAmount = Math.round(roomCharge * (1 + tax / 100));
      setFormDetails((prev) => ({ ...prev, grossAmount: finalAmount }));
    }
  }, [formDetails.roomCharges, formDetails.tax]);

  return (
    <form
      onSubmit={edit}
      id="booking-page"
      className="md:w-[65%] 3xl:w-[37%] mt-3 bg-black text-white m-auto shadow-2xl"
    >
      {/*<form onSubmit ={onSave   } >  */}
      <h1 className="text-xl sm:text-2xl lg:text-2xl pb-3 font-bold text-center">
        Reservation <span className="text-red-500">Update Page </span>
      </h1>
      {printPage && (
        <DocumentPrinter
          onPrinted={() => setPrintPage(false)}
          content={printDataDetails}
          fromPage={"reservation"}
        />
      )}
      <hr className="w-[70%] m-auto" />

      {showEditConfirmModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl text-center w-80">
            <p className="text-md font-medium mb-4 text-black">
              Do you want to update reservation details?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
                onClick={handleEditConfirmYes}
              >
                Yes
              </button>
              <button
                className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                onClick={() => setShowEditConfirmModal(false)}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
      {showSuccessModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl text-center">
            <p className="text-lg font-semibold text-black mb-4">
              Data Updated Successfully!
            </p>
            <button
              onClick={() => setShowSuccessModal(false)}
              className="px-4 py-2 text-black bg-gray-300 rounded hover:bg-gray-600"
            >
              OK
            </button>
          </div>
        </div>
      )}
      {showDeleteModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl text-center w-96">
            <p className="text-sm text-black font-medium mb-4">
              Do you want to delete the reservation with booking ID -{" "}
              {selectedBookingId}
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-600"
                onClick={handleDeleteConfirmYes}
              >
                Yes
              </button>
              <button
                className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-600"
                onClick={() => {
                  setShowDeleteModal(false);
                  setSelectedBookingId(null);
                }}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
      {showTrashSuccessModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl text-center w-80">
            <p className="text-sm font-semibold text-black mb-4">
              Data trashed successfully!
            </p>
            <button
              onClick={() => setShowTrashSuccessModal(false)}
              className="px-4 py-2 bg-gray-300 text-white rounded hover:bg-gray-600"
            >
              OK
            </button>
          </div>
        </div>
      )}

      <div className="lg:flex text-white m-auto w-full md:w-[90%] lg:w-[80%]">
        <div className=" gap-3 relative flex flex-col w-full lg:w-[50%] pl-4 pr-4 rounded justify-between">
          <div className="w-full">
            <label className="font-medium text-xs">
              Company Name <span className="text-red-500">*</span>
            </label>

            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs   "
              onChange={(e) => {
                dispatch(resetTariffDetails());
                const selectedCompanyName = e.target.value;
                if (selectedCompanyName !== "") {
                  const selectedCompany = fetchnewCompanyTypeData?.find(
                    (company) => company.companyName === selectedCompanyName
                  );
                  // setSelectedCompanies(selectedCompanies);
                  setSelectedCompanyDetails(selectedCompany);
                } else {
                  setSelectedCompanyDetails("");
                }
                setFormDetails((prev) => ({
                  ...prev,
                  checkInTime: "",
                  checkOutTime: "",
                  noOfChilds: "",
                  noOfPersons: "",
                  noOfRooms: "",
                  grossAmount: "",
                  // guestName: "",
                  bookingId: "",
                  // phoneNumber: "",
                  bookingType: "",
                  planType: "",
                  reference: "",
                  remarks: "",
                  paymentStatus: "",
                  roomType: "",
                }));
                // setSelectedCompanyDetails(selectedCompany);
                // setFormDetails((prev) => ({
                //   ...prev,
                //   companyName: selectedCompany
                //     ? selectedCompany.companyName
                //     : "",
                //   bookingType: "",
                // }));
                // dispatch(resetTariffDetails());
                setFormDetails((prev) => ({
                  ...prev,
                  companyName: selectedCompanyName,
                }));
              }}
              // value={
              //   selectedCompanyDetails ? selectedCompanyDetails.companyId : ""
              // }
              value={formDetails.companyName}
            >
              <option value="">--Select Company Name--</option>
              {Array.isArray(fetchnewCompanyTypeData) &&
                fetchnewCompanyTypeData.map((companyItem) => {
                  return (
                    <option
                      key={companyItem.companyId}
                      value={companyItem.companyName}
                    >
                      {companyItem.companyName}
                    </option>
                  );
                })}
            </select>
          </div>
          <div className="w-full">
            <label className="font-medium text-xs">
              Guest Name <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
              disabled={isMainDetailsNotSelected}
              {...formValidations.guestNameValidations}
              onChange={(e) => {
                setFormDetails((prev) => ({
                  ...prev,
                  guestName: e.target.value,
                }));
              }}
              value={formDetails.guestName}
            />
          </div>
          <div className="w-full">
            <label className="font-medium text-xs">
              Booking ID <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
              required
              onBlur={onBlurBookingId}
              disabled={
                isMainDetailsNotSelected ||
                selectedCompanyDetails?.companyName?.toLowerCase() === "walkin"
              }
              onChange={(e) => {
                const value = e.target.value;

                const pattern = getPattern(selectedCompanyDetails.bookingId);
                if (pattern.test(value)) {
                  setFormDetails((prev) => ({
                    ...prev,
                    bookingId: value,
                  }));
                }
                // setFormDetails((prev) => ({ ...prev, bookingId: value }));
              }}
              {...formValidations.bookingIdValidations}
              value={formDetails.bookingId}
            />
          </div>
          {notAlphaNumeric && (
            <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
              <div className="bg-white p-6 rounded-lg shadow-xl text-center">
                <p className="text-lg font-semibold text-black mb-4">
                  Booking id must contain both numbers and alphabets!
                </p>
                <button
                  onClick={() => setNotAlphaNumeric(false)}
                  className="px-4 py-2 text-black bg-gray-300 rounded hover:bg-gray-600"
                >
                  OK
                </button>
              </div>
            </div>
          )}
          <div className="w-full">
            <div className="flex justify-between">
              <label className="font-medium text-xs">
                Phone Number <span className="text-red-500">*</span>
              </label>
              {Array.isArray(phoneHistoryData) &&
                phoneHistoryData.length > 0 && (
                  <button
                    type="button"
                    // onClick={() => console.log("Open Phone History")}
                    onClick={handleSearchClick}
                    className="text-sm text-red-500"
                  >
                    History
                  </button>
                )}
            </div>
            <input
              className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
              type="tel"
              maxLength={10}
              disabled={isMainDetailsNotSelected}
              {...formValidations.phoneValidations}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, ""); // remove non-digits
                setFormDetails((prev) => ({
                  ...prev,
                  phoneNumber: value,
                }));
              }}
              value={formDetails.phoneNumber}
            />
          </div>
          {showSearchPanel && (
            <div className="lg:w-[194%] sm:w-[90%] w-[84%] z-[1] top-[250px] absolute mt-4 border border-gray-300 rounded bg-white p-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-sm text-black">
                  Phone Number History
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
                    {Array.isArray(phoneHistoryData) &&
                    phoneHistoryData?.length > 0 ? (
                      phoneHistoryData.map((role, index) => (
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
          <div className="w-full">
            <label className="font-medium text-[11px]   ">
              Booking Type <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
              onChange={(e) => {
                setFormDetails((prev) => ({
                  ...prev,
                  bookingType: e.target.value,
                }));
                handleBookingTypeChange(e.target.value);
              }}
              value={formDetails.bookingType}
            >
              <option value="">--Select Booking Type--</option>
              {selectedCompanyDetails &&
                selectedCompanyDetails.bookingType.map(
                  (bookingTypeValue, index) => (
                    <option key={index} value={bookingTypeValue}>
                      {bookingTypeValue}
                    </option>
                  )
                )}
              {/* {selectedCompanies?.map((item) => (
                <option key={item.id} value={item.bookingType[0]}>
                  {Array.isArray(item.bookingType) &&
                    item.bookingType.join(",")}
                </option>
              ))} */}
              {/* {selectedCompanyDetails?.bookingType?.map(
                (bookingTypeItem, index) => (
                  <option key={index} value={bookingTypeItem}>
                    {bookingTypeItem}
                  </option>
                )
              )} */}
            </select>
          </div>
          <div className="w-full relative text-black" ref={roomNoDropdownRef}>
            <label className="font-medium text-white text-xs">
              Room Number <span className="text-red-500">*</span>
            </label>

            <div
              onClick={() => setIsRoomNoOpen(!isRoomNoOpen)}
              className="text-black w-full border border-gray-300 rounded px-3 py-1 text-xs bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {formDetails?.roomNumbers?.length > 0
                  ? formDetails?.roomNumbers?.join(", ")
                  : "Select Room Number"}
              </span>
              <span className="text-gray-500 text-xs">
                {isRoomNoOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isRoomNoOpen && (
              <div className="absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-auto">
                {Array.isArray(fetchGetallavailabiolityroomsTypeData) &&
                  fetchGetallavailabiolityroomsTypeData.map((item, index) => {
                    const value = item.roomNumber;
                    return (
                      <label
                        key={index}
                        className="flex items-center p-2 text-xs hover:bg-gray-100"
                      >
                        <input
                          type="checkbox"
                          checked={formDetails?.roomNumbers?.includes(value)}
                          onChange={() => toggleRoomNoOption(value)}
                          className="mr-2"
                        />
                        {value}
                      </label>
                    );
                  })}
                {state?.reservationItem?.reservationRoomNos?.map((item) => (
                  <label className="flex items-center p-2 text-xs hover:bg-gray-100">
                    <input
                      type="checkbox"
                      checked={formDetails?.roomNumbers?.includes(
                        parseInt(item)
                      )}
                      onChange={() => toggleRoomNoOption(item)}
                      className="mr-2"
                    />
                    {item}
                  </label>
                ))}
              </div>
            )}
          </div>
          {/* <div className="w-full   ">
            <label className="font-medium text-xs   ">
              Room Numbers <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-2 text-xs"
              onChange={(e) => {
                setFormDetails((prev) => ({
                  ...prev,
                  roomNumbers: e.target.value,
                }));
              }}
              value={formDetails.roomNumbers}
            >
              {Array.isArray(fetchRoomsNumberData) &&
                fetchRoomsNumberData.map((roomNumberItem, i) => (
                  <option>{roomNumberItem.roomNumber}</option>
                ))}
            </select>
          </div> */}

          {/* room numbers */}
          {/* <div className="w-full relative text-black" ref={roomNoDropdownRef}>
            <label className="font-medium text-white text-xs">
              Room Number <span className="text-red-500">*</span>
            </label>

            <div
              onClick={() => setIsRoomNoOpen(!isRoomNoOpen)}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-xs bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {formDetails.roomNumbers.length > 0
                  ? formDetails.roomNumbers.join(", ")
                  : "Select Room Number"}
              </span>
              <span className="text-gray-500 text-xs">
                {isRoomNoOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isRoomNoOpen && (
              <div className="absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-auto">
                {Array.isArray(fetchRoomsNumberData) &&
                  fetchRoomsNumberData.map((roomNumberData, index) => {
                    const value = roomNumberData.roomNumber;
                    return (
                      <label
                        key={index}
                        className="flex items-center p-2 text-xs hover:bg-gray-100"
                      >
                        <input
                          type="checkbox"
                          checked={formDetails.roomNumbers.includes(value)}
                          onChange={() => toggleRoomNoOption(value)}
                          className="mr-2"
                        />
                        {value}
                      </label>
                    );
                  })}
              </div>
            )}
          </div> */}
          {/* rooms numbers */}

          <div className="w-full">
            <label className="font-medium text-[11px]">
              Room Type <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
              onChange={(e) => {
                setFormDetails((prev) => ({
                  ...prev,
                  roomType: e.target.value,
                }));
              }}
              value={formDetails.roomType}
            >
              <option value="">--Select Room Type--</option>
              {tariffDetails?.roomType?.map((item, index) => (
                <option value={item} key={index}>
                  {item}
                </option>
              ))}
              {/* {Array.isArray(fetchRoomsTypeData) &&
                fetchRoomsTypeData.map((roomTypeItem) => (
                  <option key={roomTypeItem.roomTypeId}>
                    {roomTypeItem.roomType}
                  </option>
                ))} */}
            </select>
          </div>
          <div className="w-full">
            <label className="font-medium text-xs">
              EP/CP Plan <span className="text-red-500">*</span>
            </label>
            {/* <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs"
              value={selectedCompanyDetails?.type}
            /> */}
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
              onChange={(e) => {
                setFormDetails((prev) => ({
                  ...prev,
                  planType: e.target.value,
                }));
              }}
              value={formDetails.planType}
            >
              <option value="">--Select Plan Type--</option>
              {selectedCompanyDetails?.type?.map((item, index) => (
                <option key={index} value={item}>
                  {item}
                </option>
              ))}
              {/* {selectedCompanyDetails?.epcpPlan?.toUpperCase() !== "BOTH" && (
                <option value={selectedCompanyDetails?.epcpPlan}>
                  {selectedCompanyDetails?.epcpPlan}
                </option>
              )}
              {selectedCompanyDetails?.epcpPlan?.toUpperCase() === "BOTH" && (
                <>
                  <option value="EP">EP</option>
                  <option value="CP">CP</option>
                </>
              )} */}
              {/* {Array.isArray(fetchPlansTypeData) &&
                fetchPlansTypeData.map((planTypeItem) => (
                  <option key={planTypeItem.epcpId}>{planTypeItem.type}</option>
                ))} */}
            </select>
          </div>
          <div className="w-full">
            <label className="font-medium text-xs">
              Reference <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
              type="text"
              disabled={isMainDetailsNotSelected}
              {...formValidations.referenceValidations}
              onChange={(e) => {
                setFormDetails((prev) => ({
                  ...prev,
                  reference: e.target.value,
                }));
              }}
              value={formDetails.reference}
            />
          </div>
          <div className="w-full">
            <label className="font-medium text-xs">
              Remarks <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
              type="text"
              disabled={isMainDetailsNotSelected}
              {...formValidations.remarksValidations}
              onChange={(e) => {
                setFormDetails((prev) => ({
                  ...prev,
                  remarks: e.target.value,
                }));
              }}
              value={formDetails.remarks}
            />
          </div>
        </div>

        <div className=" gap-4 w-full lg:w-[50%] pl-4 rounded justify-between">
          <div className="justify-between flex flex-wrap">
            <div className="w-full" ref={dateSelectorRef}>
              <label className="font-medium text-xs">
                Check In Date & Check Out Date{" "}
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div
                  onClick={() => setDateSelectorVisible((prev) => !prev)}
                  className="cursor-pointer text-xs flex justify-between w-full border bg-white text-black px-3 py-1 rounded-sm"
                >
                  {formatDate(checkInAndOutDateDetails[0].startDate)}
                  {"    "}-{"     "}
                  {formatDate(checkInAndOutDateDetails[0].endDate)}
                  <SlCalender />
                </div>
                <DateRange
                  className={`absolute z-[1] top-[120%] left-[-20px] transition-opacity duration-[400ms] ease-in-out ${
                    dateSelectorVisible
                      ? "opacity-100"
                      : "opacity-0 pointer-events-none"
                  }`}
                  editableDateInputs={true}
                  onChange={(item) => {
                    handleGrossAmountDependency();
                    return setCheckInAndOutDateDetails([item.selection]);
                  }}
                  moveRangeOnFirstSelection={false}
                  ranges={checkInAndOutDateDetails}
                  minDate={new Date()}
                />
              </div>
              {/* <input
                      className="w-full border text-black border-gray-300 rounded px-3 py-2 text-xs"
                      type="date"
                      onChange={(e) => {
                        setFormDetails((prev) => ({
                          ...prev,
                          checkInDate: e.target.value,
                        }));
                        handleCheckDateChange(e.target.value, formDetails.checkOutDate);
                      }}
                      value={formDetails.checkInDate}
                      required
                    /> */}
            </div>
            {/* <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-xs">
                Check In Date <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-2 text-xs"
                type="date"
                onChange={(e) => {
                  setFormDetails((prev) => ({
                    ...prev,
                    checkInDate: e.target.value,
                  }));
                  handleCheckDateChange(
                    e.target.value,
                    formDetails.checkOutDate
                  );
                  handleGrossAmountDependency();
                }}
                value={formDetails.checkInDate}
                required
              />
            </div> */}
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-xs">
                Check In Time <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
                type="time"
                disabled
                value={formDetails.checkInTime}
                onChange={(e) =>
                  setFormDetails((prev) => ({
                    ...prev,
                    checkInTime: e.target.value,
                  }))
                }
              />
            </div>
            {/* <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-xs">
                Check out Date<span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-2 text-xs"
                type="date"
                onChange={(e) => {
                  setFormDetails((prev) => ({
                    ...prev,
                    checkOutDate: e.target.value,
                  }));
                  handleCheckDateChange(
                    formDetails.checkInDate,
                    e.target.value
                  );
                  handleGrossAmountDependency();
                }}
                value={formDetails.checkOutDate}
                required
              />
            </div> */}
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-xs">
                Check Out Time <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
                type="time"
                disabled
                onChange={(e) =>
                  setFormDetails((prev) => ({
                    ...prev,
                    checkOutTime: e.target.value,
                  }))
                }
                value={formDetails.checkOutTime}
              />
            </div>

            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-xs">
                No. Of Rooms <span className="text-red-500">* </span>
              </label>
              <input
                className="text-black no-spinner w-full border border-gray-300 rounded px-3 py-1 text-xs"
                required
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setFormDetails((prev) => ({
                      ...prev,
                      noOfRooms: value,
                    }));
                  }
                  handleNoOfRoomsDependency();
                }}
                value={formDetails.noOfRooms}
                disabled={isMainDetailsNotSelected}
              />
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-xs">
                No. Of Nights <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs   "
                type="number"
                disabled
                onChange={(e) => {
                  setFormDetails((prev) => ({
                    ...prev,
                    noOfNights: Number(e.target.value),
                  }));
                }}
                value={formDetails.noOfNights}
              />
            </div>

            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-xs">
                No. Of Persons <span className="text-red-500">*</span>
              </label>
              <input
                onBlur={onBlurNoOfPersons}
                max={3}
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs   "
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setFormDetails((prev) => ({
                      ...prev,
                      noOfPersons: value,
                    }));
                  }
                  handleGrossAmountDependency();
                }}
                value={formDetails.noOfPersons}
                disabled={isMainDetailsNotSelected}
              />
              {showPersonLimitModal && (
                <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                  <div className="bg-white p-6 rounded-lg shadow-xl text-center w-80">
                    <p className="text-sm font-medium text-black mb-4">
                      {personLimitMessage}
                    </p>
                    <button
                      onClick={() => setShowPersonLimitModal(false)}
                      className="px-4 py-2 bg-gray-300 text-white rounded hover:bg-gray-600"
                    >
                      OK
                    </button>
                  </div>
                </div>
              )}
            </div>
            <div className="w-full   sm:w-[48%] lg:w-[42%] ">
              <label className="font-medium text-xs">
                No. Of Childs <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs   "
                required
                onBlur={onBlurNoOfChilds}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setFormDetails((prev) => ({
                      ...prev,
                      noOfChilds: value,
                    }));
                  }
                }}
                value={formDetails.noOfChilds}
                disabled={isMainDetailsNotSelected}
              />
            </div>
            {showChildLimitModal && (
              <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                <div className="bg-white p-6 rounded-lg shadow-xl text-center w-80">
                  <p className="text-sm font-medium text-black mb-4">
                    {childLimitMessage}
                  </p>
                  <button
                    onClick={() => setShowChildLimitModal(false)}
                    className="px-4 py-2 bg-gray-300 text-white rounded hover:bg-gray-600"
                  >
                    OK
                  </button>
                </div>
              </div>
            )}
          </div>
          <div className="w-full">
            <label className="font-medium text-xs">
              Payment Status <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs   "
              onChange={(e) => {
                setFormDetails((prev) => ({
                  ...prev,
                  paymentStatus: e.target.value,
                }));
              }}
              value={formDetails.paymentStatus}
              required
            >
              <option value="">--Select Payment Status--</option>
              {selectedCompanyDetails?.paymentStatus?.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>
          </div>
          {/* Payment Status Start */}
          {/* <div
            className="w-full relative text-black"
            ref={paymentStatusDropdownRef}
          >
            <label className="font-medium text-white">
              Payment Status <span className="text-red-500">*</span>
            </label>

            <div
              onClick={() => setIsPaymentStatusOpen(!isPaymentStatusOpen)}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-xs bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {formDetails.paymentStatus.length > 0
                  ? formDetails.paymentStatus.join(", ")
                  : "Select Payment Status"}
              </span>
              <span className="text-gray-500 text-xs">
                {isPaymentStatusOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isPaymentStatusOpen && (
              <div className="absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-auto">
                {Array.isArray(fetchpaymentStatusData) &&
                  fetchpaymentStatusData.map((fetchpaymentStatusItem) => {
                    const value = fetchpaymentStatusItem.name;
                    return (
                      <label
                        key={fetchpaymentStatusItem.id}
                        className="flex items-center p-2 text-xs hover:bg-gray-100"
                      >
                        <input
                          type="checkbox"
                          checked={formDetails.paymentStatus.includes(value)}
                          onChange={() => togglePaymentStatusOption(value)}
                          className="mr-2"
                        />
                        {value}
                      </label>
                    );
                  })}
              </div>
            )}
          </div> */}
          {/* Payment Status End */}

          <div className="text-white borer-2 pr-5 pl-5 pt-1 pb-2 mt-1 border-gray-300 bg-green-700">
            <div className="w-full">
              <label className="font-medium text-[11px]">
                Room Charges <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setFormDetails((prev) => ({
                      ...prev,
                      roomCharges: value,
                    }));
                  }
                }}
                onBlur={onRoomChargesBlur}
                {...grossAmountValidations}
                value={formDetails.roomCharges}
                disabled={isMainDetailsNotSelected}
                required
              />
            </div>
            <div className="w-full">
              <label className="font-medium text-[11px]">
                Tax <span className="text-red-500">*</span>
              </label>
              {/* <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setFormDetails((prev) => ({
                      ...prev,
                      grossAmount: value,
                    }));
                  }
                }}
                onBlur={onGrossAmountBlur}
                {...grossAmountValidations}
                value={formDetails.grossAmount}
                disabled={isMainDetailsNotSelected}
                required
              /> */}
              <select
                name="tax"
                value={formDetails.tax}
                disabled={isMainDetailsNotSelected}
                required
                onChange={(e) =>
                  setFormDetails((prev) => ({ ...prev, tax: e.target.value }))
                }
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
              >
                <option>0</option>
                {fetchtaxsData?.map((item) => (
                  <option key={item.taxId}>{item.tax}</option>
                ))}
              </select>
            </div>
            <div className="w-full">
              <label className="font-medium text-xs">
                Gross Amount <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setFormDetails((prev) => ({
                      ...prev,
                      grossAmount: value,
                    }));
                  }
                }}
                onBlur={onGrossAmountBlur}
                value={formDetails.grossAmount}
                disabled={isMainDetailsNotSelected}
                readOnly
                required
              />
            </div>
            {showRoomChargesModal && (
              <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
                <div className="bg-white p-6 rounded-lg shadow-xl text-center w-80">
                  <p className="text-sm font-medium text-black mb-4">
                    {roomChargesMessage}
                  </p>
                  <button
                    onClick={() => setShowRoomChargesModal(false)}
                    className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-700"
                  >
                    OK
                  </button>
                </div>
              </div>
            )}
            <div className="w-full ">
              <label className="font-medium text-xs">
                Advance <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs   "
                disabled={isMainDetailsNotSelected}
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setFormDetails((prev) => ({
                      ...prev,
                      advance: value,
                    }));
                  }
                }}
                value={formDetails.advance}
                required
              />
            </div>
            <div className="w-full ">
              <label className="font-medium text-xs">
                Payment Mode <span className="text-red-500">* </span>
              </label>
              <select
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs   "
                onChange={(e) => {
                  setFormDetails((prev) => ({
                    ...prev,
                    paymentMode: e.target.value,
                  }));
                }}
                value={formDetails.paymentMode}
              >
                <option value="">--Select Payment Mode--</option>
                {selectedCompanyDetails?.paymentMode?.map((item, index) => (
                  <option key={index}>{item}</option>
                ))}
              </select>
            </div>
            {/* Payment Mode */}
            {/* <div
              className="w-full relative text-black"
              ref={paymentModeDropdownRef}
            >
              <label className="font-medium text-[14px] text-white">
                Payment Mode <span className="text-red-500">*</span>
              </label>

              <div
                onClick={() => setIsPaymentModeOpen(!isPaymentModeOpen)}
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-xs bg-white cursor-pointer flex justify-between items-center"
              >
                <span>
                  {formDetails.paymentMode.length > 0
                    ? formDetails.paymentMode.join(", ")
                    : "--Select Payment Mode--"}
                </span>
                <span className="text-gray-500 text-xs">
                  {isPaymentModeOpen ? <SlArrowUp /> : <IoIosArrowDown />}
                </span>
              </div>

              {isPaymentModeOpen && (
                <div className="absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-auto">
                  {Array.isArray(fetchpaymentModeData) &&
                    fetchpaymentModeData.map((fetchpaymentModeItem) => {
                      const value = fetchpaymentModeItem.name;
                      return (
                        <label
                          key={fetchpaymentModeItem.id}
                          className="flex items-center p-2 text-xs hover:bg-gray-100"
                        >
                          <input
                            type="checkbox"
                            checked={formDetails.paymentMode.includes(value)}
                            onChange={() => togglePaymentModeOption(value)}
                            className="mr-2"
                          />
                          {value}
                        </label>
                      );
                    })}
                </div>
              )}
            </div> */}
            {/* Payment Mode */}
            <div className="w-full">
              <label className="font-medium text-xs">
                Balance Amount <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs   "
                type="number"
                onChange={(e) => {
                  setFormDetails((prev) => ({
                    ...prev,
                    balanceAmount: e.target.value,
                  }));
                }}
                disabled
                value={formDetails.balanceAmount}
              />
              {/* <input type="checkbox" />
              <label className="font-medium text-xs   ">
                Remind Me <span className="text-red-500">*</span>
              </label> */}
            </div>
            <div className="w-full">
              <label className="font-medium text-xs">
                Logged In Username <span className="text-red-500">*</span>
              </label>
              {/* <input
              type="text"
              placeholder="Eg: 101"
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs"
            /> */}
              <select
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs   "
                onChange={(e) => {
                  setFormDetails((prev) => ({
                    ...prev,
                    username: e.target.value,
                  }));
                }}
                value={formDetails.username}
              >
                {/* <option value="">--Select User Data--</option> */}

                {Array.isArray(allUsers) &&
                  allUsers.map((userItem, index) => (
                    <option key={index}>{userItem.userName}</option>
                  ))}
              </select>
            </div>
            {tariffDetails?.singlePersonRate && (
              <div className="w-full flex gap-2 mt-1">
                {/* {bookingDetailsTypes.map((item, index) => (
                <li
                  key={index}
                  className="bg-white text-black text-xs p-1 rounded-sm"
                >
                  {item.type} {item.rate}
                </li>
              ))} */}
                <div className="flex justify-evenly flex-wrap items-center gap-2 w-full">
                  <div className="bg-white w-16 text-black text-center text-[10px] p-1 rounded-sm">
                    Single {tariffDetails.singlePersonRate}/-
                  </div>
                  <div className="bg-white w-16 text-black text-center text-[10px] p-1 rounded-sm">
                    Double {tariffDetails.doublePersonRate}/-
                  </div>

                  <div className="bg-white w-16 text-black text-center text-[10px] p-1 rounded-sm">
                    Triple {tariffDetails.triplePersonRate}/-
                  </div>
                  <div className="bg-white w-16 text-black text-center text-[10px] p-1 rounded-sm">
                    Four {tariffDetails.fourPersonRate}/-
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap justify-evenly sm:justify-center gap-4 mt-2 pb-2">
        {/* <button
          onClick={() => show()}
          className="effect-btn bg-gradient-to-b from-green-700 to-green-500 text-white px-6 py-1 rounded"
          type="button"
        >
          No Show{" "}
        </button>
        <button
          type="button"
          className="effect-btn bg-gradient-to-b from-red-700 to-red-500 text-white px-6 py-1 rounded"
          onClick={() => deleteBooking(formDetails.bookingId)}
        >
          Delete{" "}
        </button> */}
        {/* <button className="effect-btn bg-gradient-to-b from-orange-700 to-orange-500 text-white px-6 py-1 rounded">
          Cancel
        </button> */}        
        <button
          className="effect-btn bg-gradient-to-b from-cyan-700 to-cyan-500 text-white px-6 py-1 rounded"
          onClick={handleclose}
        >
          Close
        </button>
        <button
          // onClick={() => edit({ id: state?.reservationItem?.id })}
          className="effect-btn bg-gradient-to-b from-green-700 to-green-500 text-white px-6 py-1 rounded "
          type="submit"
        >
          Update
        </button>
        {printDataDetails !== null && isUpdateSuccess && (
          <button
            type="button"
            className="effect-btn  bg-[#00AF8A] text-white px-6 py-1 rounded"
            onClick={() => setPrintPage(true)}
          >
            Print Receipt
          </button>
        )}
      </div>
      {/* </form  >  */}
    </form>
  );
};

export default UpdateReservationPage;
