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
import { useNavigate } from "react-router-dom";
import "./NewReservationPage.css";
import statusCodes from "../../utils/statusCodes";
import { ADVANCE_PAID_STATUS } from "../../utils/constants";
import { DateRange } from "react-date-range";
import { format } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { fetchCustomervisithistoryType } from "../../redux/reducers/customervisithistory";
import { fetchtaxs } from "../../redux/reducers/RoomFacilitiesReducers/taxsReducers";
import { getPermissions } from "../../utils/permissions";
import DocumentPrinter from "../DocumentPrinter";

const NewReservationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const reservationPermission = getPermissions().Reservation;
  const [minimumGrossAmount, setMinimumGrossAmount] = useState(0);
  const { invoiceNumberData, invoiceDataFetchStatus } = useSelector(
    (state) => state.rootReducer.walkinInvoiceGeneratorReducer
  );
  const [gotoAdvance, setGotoAdvance] = useState(false);
  useEffect(() => {
    if (invoiceDataFetchStatus === statusCodes.SUCCESS) {
      setFormDetails((prev) => ({ ...prev, bookingId: invoiceNumberData }));
    }
  }, [invoiceDataFetchStatus]);

  const [selectedCompanies, setSelectedCompanies] = useState([]);

  //recently added start
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [pendingSave, setPendingSave] = useState(false);
  const [showChildLimitModal, setShowChildLimitModal] = useState(false);
  const [childLimitMessage, setChildLimitMessage] = useState("");
  const [showPersonLimitModal, setShowPersonLimitModal] = useState(false);
  const [personLimitMessage, setPersonLimitMessage] = useState("");
  const [showGrossModal, setShowGrossModal] = useState(false);
  const [grossMessage, setGrossMessage] = useState("");
  const [showRoomChargesModal, setShowRoomChargesModal] = useState("");
  const [roomChargesMessage, setRoomChargesMessage] = useState("");
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  //recently added end

  function getNightsBetweenDates(checkIn, checkOut) {
    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    // Validate dates
    if (isNaN(checkInDate) || isNaN(checkOutDate)) {
      throw new Error("Invalid date format");
    }

    // Calculate difference in milliseconds
    const diffInMs = checkOutDate - checkInDate;

    // Convert to number of nights
    const nights = diffInMs / (1000 * 60 * 60 * 24);

    return nights > 0 ? nights : 0; // ensure non-negative
  }

  const getEndDate = () => {
    const todayDate = new Date();
    todayDate.setDate(todayDate.getDate() + 1);
    return todayDate;
  };
  const [checkInAndOutDateDetails, setCheckInAndOutDateDetails] = useState([
    {
      startDate: new Date(),
      endDate: getEndDate(),
      key: "selection",
    },
  ]);

  const initialDetails = {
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
    paymentStatus: "",
    paymentMode: "",
    grossAmount: "",
    advance: "0",
    balanceAmount: "",
    roomCharges: "",
    tax: 0,
    username: getAuthData().username,
  };

  const [formDetails, setFormDetails] = useState(initialDetails);
  const [isPostSuccess, setIsPostSuccess] = useState(false);
  const [printDataDetails, setPrintDataDetails] = useState(null);

  const getFieldBehavior = (config, name) => {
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

  useEffect(() => {
    // console.log("the selected company details are", selectedCompanyDetails);
    if (selectedCompanyDetails?.companyName?.toLowerCase() === "walkin") {
      dispatch(fetchInvoiceNumber());
    } else {
      setFormDetails((prev) => ({ ...prev, bookingId: "" }));
    }
    setFormDetails((prev) => ({
      ...prev,
      planType:
        selectedCompanyDetails?.epcpPlan && selectedCompanyDetails.epcpPlan[0],
      checkInTime: selectedCompanyDetails?.bookingStartTime?.split("T")[1],
      checkOutTime: selectedCompanyDetails?.bookingEndTime?.split("T")[1],
      roomType: selectedCompanyDetails?.roomType?.[0],
    }));
    setFormValidations({
      referenceValidations: getFieldBehavior(
        selectedCompanyDetails?.reference,
        "reference"
      ),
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

  const getOnlyDate = (date) => {
    const formattedDate = new Date(date);
    return format(formattedDate, "yyyy-MM-dd");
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

  // const onSave = (e) => {
  //   e.preventDefault();
  //   const confirmStatus = confirm(
  //     `Do you want to add the reservation details?`
  //   );
  //   if (confirmStatus) {
  //     const alteredFormDetails = {
  //       companyName: selectedCompanyDetails.companyName,
  //       guestName: formDetails.guestName,
  //       bookingId: formDetails.bookingId,
  //       phone: formDetails.phoneNumber,
  //       reference: formDetails.reference,
  //       remark: formDetails.remarks,
  //       bookingType: formDetails.bookingType,
  //       checkIn: `${getOnlyDate(checkInAndOutDateDetails[0].startDate)}T${
  //         formDetails.checkInTime
  //       }:00`,
  //       checkOut: `${getOnlyDate(checkInAndOutDateDetails[0].endDate)}T${
  //         formDetails.checkOutTime
  //       }:00`,
  //       reservationRoomNos: formDetails.roomNumbers.map((item) =>
  //         item.toString()
  //       ),
  //       roomType: formDetails.roomType,
  //       complementary: formDetails.planType,
  //       paymentStatus: formDetails.paymentStatus,
  //       noOfRooms: Number(formDetails.noOfRooms),
  //       noOfNights: Number(formDetails.noOfNights),
  //       child: Number(formDetails.noOfChilds),
  //       noOfPersons: Number(formDetails.noOfPersons),
  //       grossAmount: Number(formDetails.grossAmount),
  //       advanceAmount: Number(formDetails.advance),
  //       // advanceAmount: 0,
  //       balance: Number(formDetails.balanceAmount),
  //       paymentModes: formDetails.paymentMode,
  //       loggedUserName: formDetails.username,
  //     };
  //     //console.log(alteredFormDetails);
  //     dispatch(postreservation(alteredFormDetails));
  //   }
  // };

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

  const onSave = (e) => {
    e.preventDefault();
    const { reservationPermissions } = getPermissions();
    if (reservationPermissions.addPermission) {
      setShowConfirmModal(true);
      setPendingSave(true);
    } else {
      alert(
        "Your current role doesn't have permission to create a new booking!"
      );
    }
  };

  const handleConfirmYes = () => {
    setShowConfirmModal(false);
    setPendingSave(false);

    const alteredFormDetails = {
      companyName: selectedCompanyDetails.companyName,
      guestName: formDetails.guestName,
      bookingId: formDetails.bookingId,
      phone: formDetails.phoneNumber,
      reference: formDetails.reference,
      remark: formDetails.remarks,
      bookingType: formDetails.bookingType,
      checkIn: `${getOnlyDate(checkInAndOutDateDetails[0].startDate)}T${
        formDetails.checkInTime
      }:00`,
      checkOut: `${getOnlyDate(checkInAndOutDateDetails[0].endDate)}T${
        formDetails.checkOutTime
      }:00`,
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
      advanceAmount: Number(formDetails.advance),
      balance: Number(formDetails.balanceAmount),
      paymentModes: formDetails.paymentMode,
      loggedUserName: formDetails.username,
      roomCharges: formDetails.roomCharges,
      tax: formDetails.tax,
    };

    setPrintDataDetails({
      ...formDetails,
      checkInDate: getOnlyDate(checkInAndOutDateDetails[0].startDate),
      checkOutDate: getOnlyDate(checkInAndOutDateDetails[0].endDate),
    });

    dispatch(postreservation(alteredFormDetails));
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
        roomCharges: "",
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
    dispatch(fetchtaxs());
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

  const { allUsers } = useSelector(
    (state) => state.rootReducer.getEveryUserReducer
  );

  const { postreservationData, reservationDataPostMode } = useSelector(
    (state) => state.rootReducer.reservationReducer.postData
  );
  const { tariffDetails, tariffDetailsFetchStatus } = useSelector(
    (state) => state.rootReducer.fetchTariffDetailsReducer
  );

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
    if (reservationDataPostMode === statusCodes.ERROR) {
      alert(postreservationData);
    }
    if (reservationDataPostMode === statusCodes.SUCCESS) {
      // alert("Data Posted Successfully!");
      setIsPostSuccess(true);
      setShowSuccessModal(true);
      if (gotoAdvance && formDetails.bookingId) {
        navigate("/advancepage", {
          state: {
            bookingId: formDetails.bookingId,
            paidStatus: ADVANCE_PAID_STATUS.RESERVATION,
          },
        });
      }
      setGotoAdvance(false);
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
  }, [reservationDataPostMode]);

  // useEffect(() => {
  //   if (formDetails.bookingType && formDetails.checkInDate) {
  //     if (
  //       formDetails.bookingType.toLowerCase().includes("hours") ||
  //       formDetails.bookingType.toLowerCase().includes("1 day") ||
  //       formDetails.bookingType.toLowerCase().includes("dayuse")
  //     ) {
  //       setFormDetails((prev) => ({
  //         ...prev,
  //         checkOutDate: formDetails.checkInDate,
  //         noOfNights: 0,
  //       }));
  //     }
  //   }
  // }, [formDetails.checkInDate, formDetails.bookingType]);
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
    // switch (convertedType) {
    //   case "numeric":
    //     return /^[0-9]*$/;
    //   case "alphabetic":
    //     return /^[a-zA-Z]*$/;
    //   case "alphanumeric":
    //     return /^[a-zA-Z0-9]*$/;
    //   default:
    //     return /.*/;
    // }
  };

  const onGrossAmountBlur = (e) => {
    const grossAmount = e.target.value;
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
      // alert(`Minimum gross amount is Rs. ${grossMinAmount}!`);
      setGrossMessage(`Minimum gross amount is Rs. ${grossMinAmount}!`);
      setShowGrossModal(true);
    } else if (
      Number(formDetails.noOfNights) === 0 &&
      Number(grossAmount) < Number(tariffDetails?.singlePersonRate)
    ) {
      setFormDetails((prev) => ({
        ...prev,
        grossAmount: "",
        balanceAmount: "",
      }));
      // alert(
      //   `Minimum gross amount is Rs. ${Number(
      //     selectedCompanyDetails?.singlePersonRate
      //   )}!`
      // );
      setGrossMessage(
        `Minimum gross amount is Rs. ${Number(
          tariffDetails?.singlePersonRate
        )}!`
      );
      setShowGrossModal(true);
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
    setFormDetails((prev) => ({ ...prev, roomCharges: "" }));
  }, [
    checkInAndOutDateDetails,
    formDetails.noOfRooms,
    formDetails.noOfPersons,
    formDetails.noOfChilds,
  ]);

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

  const onBlurBookingId = (e) => {
    const value = e.target.value;
    const hasAlphabet = /[a-zA-Z]/.test(value);
    const hasDigit = /\d/.test(value);
    if (
      !(hasAlphabet && hasDigit) &&
      selectedCompanyDetails.bookingId.includes("ALPHANUMERIC")
    ) {
      setFormDetails((prev) => ({ ...prev, bookingId: "" }));
      setNotAlphaNumeric(true);
    }
  };

  const [notAlphaNumeric, setNotAlphaNumeric] = useState(false);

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

  const [printPage, setPrintPage] = useState(false);

  const onPrinted = () => {
    setPrintPage(false);
  };

  const invoiceHTML = `    
          <div className="mb-12">
            <span className="text-black font-semibold">Date: </span>
            <span className="text-gray-700">02 June, 2030</span>
          </div>
       
          <div className="grid grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-black font-semibold mb-3">Billed to:</h3>
              <div className="text-gray-700 space-y-1">
                <div>Studio Shodwe</div>
                <div>123 Anywhere St., Any City</div>
                <div>hello@reallygreatsite.com</div>
              </div>
            </div>
            <div>
              <h3 className="text-black font-semibold mb-3">From:</h3>
              <div className="text-gray-700 space-y-1">
                <div>Olivia Wilson</div>
                <div>123 Anywhere St., Any City</div>
                <div>hello@reallygreatsite.com</div>
              </div>
            </div>
          </div>    <div className="col-span-2 text-center text-gray-700">1</div>
                <div className="col-span-2 text-center text-gray-700">$500</div>
                <div className="col-span-3 text-right text-gray-700">$500</div>
              </div>
              
              <div className="px-6 py-4 grid grid-cols-12 gap-4 border-b border-gray-100">
                <div className="col-span-5 text-gray-700">Banner (2x6m)</div>
                <div className="col-span-2 text-center text-gray-700">2</div>
                <div className="col-span-2 text-center text-gray-700">$45</div>
                <div className="col-span-3 text-right text-gray-700">$90</div>
              </div>
              
              <div className="px-6 py-4 grid grid-cols-12 gap-4 border-b border-gray-100">
                <div className="col-span-5 text-gray-700">Poster (1x2m)</div>
                <div className="col-span-2 text-center text-gray-700">3</div>
                <div className="col-span-2 text-center text-gray-700">$55</div>
                <div className="col-span-3 text-right text-gray-700">$165</div>
              </div>

              {/* Total Row */}
              <div className="px-6 py-4 grid grid-cols-12 gap-4 bg-gray-50">
                <div className="col-span-9"></div>
                <div className="col-span-3 text-right">
                  <div className="font-semibold text-lg text-black">
                    <span className="mr-8">Total</span>
                    <span>$755</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
  `;

  return (
    <form
      onSubmit={onSave}
      id="booking-page"
      className="md:w-[65%] 3xl:w-[37%] bg-black text-white m-auto shadow-2xl"
    >
      {/* <div className="flex flex-col justify-center items-center z-[10] bg-gray-400 fixed inset-20 rounded-md "> */}
      {printPage && (
        <DocumentPrinter
          onPrinted={onPrinted}
          content={printDataDetails}
          fromPage={"reservation"}
        />
      )}
      {/* </div> */}
      {showSuccessModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl text-center">
            <p className="text-lg font-semibold text-black mb-4">
              Data Posted Successfully!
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
      {showConfirmModal && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl text-center">
            <p className="text-md text-black font-medium mb-4">
              Do you want to add the reservation details?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="px-4 py-2 text-black bg-gray-300 rounded hover:bg-gray-600"
                onClick={handleConfirmYes}
              >
                Yes
              </button>
              <button
                className="px-4 py-2 bg-gray-300 text-black rounded hover:bg-gray-400"
                onClick={() => {
                  setShowConfirmModal(false);
                  setPendingSave(false);
                }}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
      {/*<form onSubmit ={onSave   } >  */}
      <h1 className="text-xl sm:text-2xl lg:text-2xl pb-1 font-bold text-center">
        Reservation <span className="text-red-500">Page </span>
      </h1>
      <hr className="w-[70%] m-auto" />

      <div className="lg:flex text-white m-auto w-full md:w-[90%] lg:w-[77%]">
        <div className=" relative gap-3 flex flex-col w-full lg:w-[50%] pl-4 pr-4 rounded justify-between">
          <div className="w-full">
            <label className="font-medium text-[11px]">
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
                  guestName: "",
                  bookingId: "",
                  phoneNumber: "",
                  bookingType: "",
                  planType: "",
                  reference: "",
                  remarks: "",
                  paymentStatus: "",
                  roomType: "",
                  advance: "0",
                  balanceAmount: "0",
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
            <label className="font-medium text-[11px]">
              Guest Name <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
              disabled={isMainDetailsNotSelected}
              {...formValidations.guestNameValidations}
              onChange={(e) => {
                setFormDetails((prev) => ({
                  ...prev,
                  guestName: e.target.value,
                }));
              }}
              value={formDetails.guestName}
              required
            />
          </div>
          <div className="w-full">
            <label className="font-medium text-[11px]">
              Booking ID <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
              required
              disabled={
                isMainDetailsNotSelected ||
                selectedCompanyDetails?.companyName?.toLowerCase() === "walkin"
              }
              {...formValidations.bookingIdValidations}
              onBlur={onBlurBookingId}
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
              value={formDetails.bookingId}
            />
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
          </div>
          <div className="w-full">
            <div className="flex justify-between">
              <label className="font-medium text-[11px]">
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
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
              type="tel"
              maxLength={10}
              disabled={isMainDetailsNotSelected}
              {...formValidations.phoneValidations}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                setFormDetails((prev) => ({
                  ...prev,
                  phoneNumber: value,
                }));
              }}
              value={formDetails.phoneNumber}
            />
            {formDetails.phoneNumber.length > 0 &&
              formDetails.phoneNumber.length !== 10 && (
                <p className="text-red-500 text-[10px] mt-1">
                  Phone number must be exactly 10 digits.
                </p>
              )}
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
                    phoneHistoryData.length > 0 ? (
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
            <label className="font-medium text-[11px]">
              EP/CP Plan <span className="text-red-500">*</span>
            </label>
            {/* <input
              type="text"
              className="w-full border border-gray-300 rounded px-3 py-2 text-xs"
              value={selectedCompanyDetails?.type}
            /> */}
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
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
            <label className="font-medium text-[11px]">
              Reference <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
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
            <label className="font-medium text-[11px]">
              Remark <span className="text-red-500">*</span>
            </label>
            <input
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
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
        <div className=" gap-4 w-full lg:w-[50%] pl-1 pr-1 rounded justify-between">
          <div className="justify-between flex flex-wrap">
            <div className="w-full" ref={dateSelectorRef}>
              <label className="font-medium text-[11px]">
                Check In Date & Check Out Date
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <div
                  onClick={() => setDateSelectorVisible((prev) => !prev)}
                  className="cursor-pointer text-xs flex justify-between w-full border bg-white text-black px-3 py-1.5 rounded-sm"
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
                    return setCheckInAndOutDateDetails([item.selection]);
                  }}
                  moveRangeOnFirstSelection={false}
                  ranges={checkInAndOutDateDetails}
                  minDate={new Date()}
                />
              </div>
              {/* {console.log("aa", checkInAndOutDateDetails[0].startDate)} */}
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
                }}
                value={formDetails.checkInDate}
                required
              />
            </div> */}
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px]">
                Check In Time <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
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
                }}
                value={formDetails.checkOutDate}
                required
              />
            </div> */}
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px]">
                Check Out Time <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs"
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
              <label className="font-medium text-[11px]">
                No. Of Rooms <span className="text-red-500">* </span>
              </label>
              <input
                className="text-black no-spinner w-full border border-gray-300 rounded px-3 py-1.5 text-xs"
                required
                onChange={(e) => {
                  const value = e.target.value;
                  if (/^\d*$/.test(value)) {
                    setFormDetails((prev) => ({
                      ...prev,
                      noOfRooms: value,
                    }));
                  }
                  // handleGrossAmountDependency();
                  handleNoOfRoomsDependency();
                }}
                value={formDetails.noOfRooms}
                disabled={isMainDetailsNotSelected}
              />
            </div>
            <div className="w-full sm:w-[48%] lg:w-[42%]">
              <label className="font-medium text-[11px]">
                No. Of Nights <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs   "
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
              <label className="font-medium text-[11px]">
                No. Of Adults <span className="text-red-500">*</span>
              </label>
              <input
                onBlur={onBlurNoOfPersons}
                className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs   "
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
            </div>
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
            <div className="w-full   sm:w-[48%] lg:w-[42%] ">
              <label className="font-medium text-[11px]">
                No. Of Childs <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs   "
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
            <label className="font-medium text-[11px]">
              Payment Status <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-1.5 text-xs   "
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
          <div className="text-white borer-2 pr-5 pl-5 pt-0.5 pb-1 mt-1.5 border-gray-300 bg-green-700">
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
                <option value="">--Select tax amount --</option>
                {fetchtaxsData?.map((item) => (
                  <option key={item.taxId}>{item.tax}</option>
                ))}
              </select>
            </div>
            <div className="w-full">
              <label className="font-medium text-[11px]">
                Gross Amount <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs"
                readOnly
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
              <label className="font-medium text-[11px]">
                Advance <span className="text-red-500">*</span>
              </label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-1 text-xs   "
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
                disabled={isMainDetailsNotSelected}
                required
              />
            </div>
            <div className="w-full ">
              <label className="font-medium text-[11px]">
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
                required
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
              <label className="font-medium text-[11px]">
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
              <label className="font-medium text-[11px]">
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

      <div className="flex flex-wrap justify-evenly sm:justify-center gap-4 pb-2 pt-2">
        {/* <button className="bg-gradient-to-b from-blue-700 to-blue-500 text-white px-6 py-2 rounded">
          No Show
        </button> */}
        {/* <button className="bg-gradient-to-b from-green-700 to-green-500 text-white px-6 py-2 rounded">
          Update
          </button> */}
        {printDataDetails !== null && isPostSuccess && (
          <button
            type="button"
            className="effect-btn  bg-[#00AF8A] text-white px-6 py-1 rounded"
            onClick={() => setPrintPage(true)}
          >
            Print Receipt
          </button>
        )}
        {/* <button
          className="effect-btn bg-gradient-to-b bg-[#32ABF8] text-white px-6 py-2 rounded"
          type="submit"
          onClick={() => setGotoAdvance(true)}
        >
          Advance
        </button> */}
        <button
          className="effect-btn bg-gradient-to-b bg-[#FF0000] text-white px-6 py-1 rounded"
          onClick={handleclose}
        >
          Close
        </button>
        {/* <button className="bg-gradient-to-b from-green-700 to-green-500 text-white px-6 py-2 rounded">
          Submit
        </button> */}
        <button
          className="effect-btn bg-[#CF5C73] text-white px-6 py-1 rounded"
          type="submit"
          // onClick={onSave}
        >
          Save
        </button>
        {/* <button className="bg-gradient-to-b from-orange-700 to-orange-500 text-white px-6 py-2 rounded">
          Print Receipt
        </button> */}
      </div>
      {/* </form  >  */}
    </form>
  );
};

export default NewReservationPage;
