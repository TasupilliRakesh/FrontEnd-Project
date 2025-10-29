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
import {
  fetchTariffDetails,
  resetTariffDetails,
} from "../../redux/reducers/getTariffByCompany";
import { fetchEveryUser } from "../../redux/reducers/getEveryUser";
import { fetchInvoiceNumber } from "../../redux/reducers/walkinInvoiceGeneratorSlice";
import { getAuthData } from "../../utils/userData";
import { IoIosArrowDown } from "react-icons/io";
import { SlArrowUp } from "react-icons/sl";
import { useNavigate } from "react-router-dom";

import statusCodes from "../../utils/statusCodes";
import { fetchCompanyType } from "../../redux/reducers/RoomFacilitiesReducers/companyTypeSlice";
import { fetchpaymentMode } from "../../redux/reducers/RoomFacilitiesReducers/paymentMode";
import { fetchNewCompanyGetType } from "../../redux/reducers/newcompanygetTypeSlice";
import { fetchVisitingType } from "../../redux/reducers/RoomFacilitiesReducers/visitingpurposeTypeSlice";
import { fetchPersons } from "../../redux/reducers/RoomFacilitiesReducers/personsReducer";
import {
  postLatestnewcompanyType,
  fetchLatestnewcompanyType,
  deleteLatestnewcompanyType,
  updateLatestnewcompanyType,
  resetLatestnewcompanyReducers,
} from "../../redux/reducers/latestnewcompanyTypeSlice";
import { fetchInvoiceType } from "../../redux/reducers/RoomFacilitiesReducers/invoiceTypeSlice";
import { MdEdit, MdDelete } from "react-icons/md";

const Latestnewcompany = () => {
  const dispatch = useDispatch();
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });

  const [isSaveDisabled, setIsSaveDisabled] = useState(false);
  const [iseditSaveDisabled, setIsEditSaveDisabled] = useState(true);
  const [isdeleteSaveDisabled, setIsDeleteSaveDisabled] = useState(true);

  const [formData, setFormData] = useState({
    companyName: "",
    paymentMode: "",
    guestPhotoUrl: "",
    invoiceGenerate: "",
    invoiceNumber: "",
    guestName: [],
    idCardPhotoUrlA: "",
    idCardPhotoUrlB: "",
    bookingIdCode: "",
    walkinIdFormat: "",
    idCardBSide: "",
    phoneNumber: "",
    blinkingTime: "",
    epcpPlan: "",
    // visitPurpose: "",
    bookingStartTime: "",
    bookingEndTime: "",
    bookingType: "",
    earlyCheckInStartTime: "",
    earlyCheckInEndTime: "",
    earlyCheckInAmount: "",
    reference: "",
    singlePersonRate: "",
    doublePersonRate: "",
    triplePersonRate: "",
    fourPersonRate: "",
    remarks: "",
    commissionPercentage: "",
    commissionGST: "",
    tds: "",
    tcs: "",
    // totalCommission: "",
    roomType: "",
    walkingIdFormat: "",
    paymentStatus: "",
    grossAmount: "",
    noOfPersons: "",
    noOfChild: "",
  });

  //Payment Mode Start
  useEffect(() => {
    getData6();
  }, [dispatch]);
  const getData6 = () => {
    dispatch(fetchpaymentMode());
  };
  const { fetchData: fetchData6 } = useSelector(
    (states) => states.rootReducer.paymentMode
  );
  const { fetchpaymentModeData, paymentModeDataFetchMode } = fetchData6;
  const [isPaymentmodeOpen, setIsPaymentmodeOpen] = useState(false);
  const paymentmodeDropdownRef = useRef();
  const togglePaymentmodeOption = (value) => {
    const updated = formData.paymentMode.includes(value)
      ? formData.paymentMode.filter((v) => v !== value)
      : [...formData.paymentMode, value];

    setFormData((prev) => ({
      ...prev,
      paymentMode: updated,
    }));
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
  //Payment Mode End

  //latest new company start
  useEffect(() => {
    getData2();
  }, [dispatch]);
  const getData2 = () => {
    dispatch(fetchLatestnewcompanyType());
  };
  const {
    fetchData: fetchData2,
    postData: postData2,
    deleteData: deleteData2,
    putData: putData2,
  } = useSelector((states) => states.rootReducer.latestnewcompanyTypeReducer);
  const { fetchLatestnewcompanyTypeData, latestnewcompanyTypeDataFetchStatus } =
    fetchData2;
  const { postLatestnewcompanyTypeData, latestnewcompanyTypeDataPostStatus } =
    postData2;
  const {
    deleteLatestnewcompanyTypeData,
    latestnewcompanyTypeDataDeleteStatus,
  } = deleteData2;
  const { putLatestnewcompanyTypeData, latestnewcompanyTypeDataPutStatus } =
    putData2;
  useEffect(() => {
    if (latestnewcompanyTypeDataPostStatus === statusCodes.SUCCESS) {
      getData2();
    }
  }, [latestnewcompanyTypeDataPostStatus]);
  useEffect(() => {
    if (latestnewcompanyTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData2();
    }
  }, [latestnewcompanyTypeDataDeleteStatus]);
  const onDelete = (company) => {
    if (!window.confirm("Are you sure you want to delete this record?")) return;
    dispatch(deleteLatestnewcompanyType(company.id));
  };
  const handleDeleted = () => {
    const selected = updatingMode.latestnewcompanyTypeData;
    if (!selected?.id) {
      // console.warn("No record selected for deletion.");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this record?")) return;
    dispatch(deleteLatestnewcompanyType(selected.id));
    setFormData({
      companyName: "",
      paymentMode: [],
      guestPhotoUrl: "",
      invoiceGenerate: "",
      invoiceNumber: "",
      guestName: [],
      idCardPhotoUrlA: "",
      idCardPhotoUrlB: "",
      bookingIdCode: "",
      walkinIdFormat: "",
      idCardBSide: "",
      phoneNumber: [],
      blinkingTime: "",
      epcpPlan: [],
      // visitPurpose: "",
      bookingStartTime: "",
      bookingEndTime: "",
      bookingType: "",
      earlyCheckInStartTime: "",
      earlyCheckInEndTime: "",
      earlyCheckInAmount: "",
      reference: [],
      singlePersonRate: "",
      doublePersonRate: "",
      triplePersonRate: "",
      fourPersonRate: "",
      remarks: [],
      walkingIdFormat: "",
      commissionPercentage: "",
      commissionGST: "",
      tds: "",
      tcs: "",
      // totalCommission: "",
      roomType: [],
      paymentStatus: [],
      grossAmount: "",
      noOfPersons: "",
      noOfChild: "",
    });
  };
  useEffect(() => {
    if (latestnewcompanyTypeDataPutStatus === statusCodes.SUCCESS) {
      getData2();
    }
  }, [latestnewcompanyTypeDataPutStatus]);
  useEffect(() => {
    if (latestnewcompanyTypeDataDeleteStatus === statusCodes.ERROR) {
      alert(deleteLatestnewcompanyTypeData);
    } else if (latestnewcompanyTypeDataDeleteStatus === statusCodes.SUCCESS) {
      alert("Data Deleted Successfully!");
    }
  }, [latestnewcompanyTypeDataDeleteStatus]);
  useEffect(() => {
    if (latestnewcompanyTypeDataPutStatus === statusCodes.ERROR) {
      alert(putLatestnewcompanyTypeData);
    } else if (latestnewcompanyTypeDataPutStatus === statusCodes.SUCCESS) {
      alert("Data updated Successfully!");
    }
  }, [latestnewcompanyTypeDataPutStatus]);
  useEffect(() => {
    if (latestnewcompanyTypeDataPostStatus === statusCodes.ERROR) {
      alert(postLatestnewcompanyTypeData);
    } else if (latestnewcompanyTypeDataPostStatus === statusCodes.SUCCESS) {
      alert("Data posted Successfully!");
    }
  }, [latestnewcompanyTypeDataPostStatus]);

  useEffect(() => {
    return () => {
      // console.log('resetting all the reducers')
      dispatch(resetLatestnewcompanyReducers());
    };
  }, []);
  //latest new company end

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

  // Handle input/select changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    const numberFields = [
      "earlyCheckInAmount",
      "singlePersonRate",
      "doublePersonRate",
      "triplePersonRate",
      "fourPersonRate",
      "commissionPercentage",
      "commissionGST",
      // "totalCommission",
      "tds",
      "tcs",
      // "grossAmount",
    ];
    const timeFields = ["bookingStartTime", "bookingEndTime"];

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
      [name]: newValue, // ✅ use newValue instead of value
    }));
    // setFormData((prev) => {
    //   const updated = {
    //     ...prev,
    //     [name]: newValue,
    //   };

    //   // Auto-calculate totalCommission when related fields change
    //   if (
    //     ["tcs", "tds", "commissionGST", "commissionPercentage"].includes(name)
    //   ) {
    //     const tcs = parseFloat(updated.tcs) || 0;
    //     const tds = parseFloat(updated.tds) || 0;
    //     const gst = parseFloat(updated.commissionGST) || 0;
    //     const pct = parseFloat(updated.commissionPercentage) || 0;

    //     updated.totalCommission = (tcs + tds + gst + pct).toFixed(2);
    //   }

    //   return updated;
    // });
  };

  // handle update button
  const handleUpdate = (e) => {
    e.preventDefault();
    if (!window.confirm("Are you sure you want to update this record?")) return;
    dispatch(
      updateLatestnewcompanyType({
        latestnewcompanyId: updatingMode.latestnewcompanyTypeData.id,
        ...formData,
        // bookingType: [formData.bookingType]
        bookingType: Array.isArray(formData.bookingType)
          ? formData.bookingType
          : [formData.bookingType],
      })
    );
    setFormData({
      companyName: "",
      paymentMode: [],
      guestPhotoUrl: "",
      invoiceGenerate: "",
      invoiceNumber: "",
      guestName: [],
      idCardPhotoUrlA: "",
      idCardPhotoUrlB: "",
      bookingIdCode: "",
      walkinIdFormat: "",
      idCardBSide: "",
      phoneNumber: [],
      blinkingTime: "",
      epcpPlan: [],
      // visitPurpose: "",
      bookingStartTime: "",
      bookingEndTime: "",
      bookingType: "",
      earlyCheckInStartTime: "",
      earlyCheckInEndTime: "",
      earlyCheckInAmount: "",
      reference: [],
      singlePersonRate: "",
      doublePersonRate: "",
      triplePersonRate: "",
      fourPersonRate: "",
      remarks: [],
      walkingIdFormat: "",
      commissionPercentage: "",
      commissionGST: "",
      tds: "",
      tcs: "",
      // totalCommission: "",
      roomType: [],
      paymentStatus: [],
      grossAmount: "",
      noOfPersons: "",
      noOfChild: "",
    });
  };

  // Handle Save button click
  const handleSave = (e) => {
    e.preventDefault();
    const requiredFields = [
      "companyName",
      "paymentMode",
      "guestPhotoUrl",
      "invoiceGenerate",
      "invoiceNumber",
      "guestName",
      "idCardPhotoUrlA",
      "idCardPhotoUrlB",
      "bookingIdCode",
      // "walkinIdFormat",
      // "idCardBSide",
      "phoneNumber",
      "blinkingTime",
      "epcpPlan",
      // "visitPurpose",
      "bookingStartTime",
      "bookingEndTime",
      "bookingType",
      "earlyCheckInStartTime",
      "earlyCheckInEndTime",
      "earlyCheckInAmount",
      "reference",
      "singlePersonRate",
      "doublePersonRate",
      "triplePersonRate",
      "fourPersonRate",
      "remarks",
      "commissionPercentage",
      "commissionGST",
      "tds",
      "tcs",
      // "walkingIdFormat",
      // "totalCommission",
      "roomType",
      "paymentStatus",
      "grossAmount",
      "noOfPersons",
      "noOfChild",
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
    if (!window.confirm("Are you sure you want to save this record?")) return;
    dispatch(
      postLatestnewcompanyType({
        ...formData,
        bookingType: [formData.bookingType],
      })
    );
    setFormData({
      companyName: "",
      paymentMode: [],
      guestPhotoUrl: "",
      invoiceGenerate: "",
      invoiceNumber: "",
      guestName: [],
      idCardPhotoUrlA: "",
      idCardPhotoUrlB: "",
      bookingIdCode: "",
      walkinIdFormat: "",
      idCardBSide: "",
      phoneNumber: [],
      blinkingTime: "",
      epcpPlan: [],
      // visitPurpose: "",
      bookingStartTime: "",
      bookingEndTime: "",
      bookingType: "",
      earlyCheckInStartTime: "",
      earlyCheckInEndTime: "",
      earlyCheckInAmount: "",
      reference: [],
      singlePersonRate: "",
      doublePersonRate: "",
      triplePersonRate: "",
      fourPersonRate: "",
      remarks: [],
      walkingIdFormat: [],
      commissionPercentage: "",
      commissionGST: "",
      tds: "",
      tcs: "",
      // totalCommission: "",
      roomType: [],
      paymentStatus: [],
      grossAmount: "",
      noOfPersons: "",
      noOfChild: "",
    });
  };

  const [isIduploadOpen, setIsIduploadOpen] = useState(false);
  const iduploadDropdownRef = useRef();
  const { fetchData: fetchData7 } = useSelector(
    (state) => state.rootReducer.newcompanygetTypeReducer
  );
  useEffect(() => {
    getData7();
  }, [dispatch]);

  const getData7 = () => {
    dispatch(fetchVisitingType());
  };
  const { fetchnewCompanyGetTypeData, newcompanygetTypeDataFetchStatus } =
    fetchData7;
  const toggleIdNameOption1 = (value) => {
    setFormData((prev) => {
      const isSelected = prev.guestName.includes(value);
      const updated = isSelected
        ? prev.guestName.filter((v) => v !== value)
        : [...prev.guestName, value];

      return {
        ...prev,
        guestName: updated,
      };
    });
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        iduploadDropdownRef.current &&
        !iduploadDropdownRef.current.contains(event.target)
      ) {
        setIsIduploadOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  //phonenumber start
  const [isPhoneOpen, setIsPhoneOpen] = useState(false);
  const phoneDropdownRef = useRef();
  const togglePhoneOption = (value) => {
    const updated = formData.phoneNumber.includes(value)
      ? formData.phoneNumber.filter((v) => v !== value)
      : [...formData.phoneNumber, value];

    setFormData((prev) => ({
      ...prev,
      phoneNumber: updated,
    }));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        phoneDropdownRef.current &&
        !phoneDropdownRef.current.contains(event.target)
      ) {
        setIsPhoneOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  //phonenumber end

  //visitingpurpose start
  useEffect(() => {
    getData5();
  }, [dispatch]);

  const getData5 = () => {
    dispatch(fetchNewCompanyGetType());
  };
  const { fetchData: fetchData5 } = useSelector(
    (state) => state.rootReducer.visitingpurposeTypeReducer
  );
  const { fetchVistingTypeData } = fetchData5;
  //visitingpurpose end

  // epcp plan start
  const [isEpcpTypeOpen, setIsEpcpTypeOpen] = useState(false);
  const epcpTypeRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (epcpTypeRef.current && !epcpTypeRef.current.contains(event.target)) {
        setIsEpcpTypeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleEpcpType = (type) => {
    setFormData((prev) => ({
      ...prev,
      epcpPlan: prev.epcpPlan.includes(type)
        ? prev.epcpPlan.filter((item) => item !== type)
        : [...prev.epcpPlan, type],
    }));
  };
  //epcp plan end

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
  const [isBookingTypeOpen, setIsBookingTypeOpen] = useState(false);
  const bookingTypeRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        bookingTypeRef.current &&
        !bookingTypeRef.current.contains(event.target)
      ) {
        setIsBookingTypeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleBookingType = (type) => {
    setFormData((prev) => ({
      ...prev,
      bookingType: prev.bookingType.includes(type)
        ? prev.bookingType.filter((item) => item !== type)
        : [...prev.bookingType, type],
    }));
  };
  //booking type end

  //reference start
  const [isReferenceOpen, setIsReferenceOpen] = useState(false);
  const referenceRef = useRef();
  const toggleReference = (value) => {
    const updatedSelection = formData.reference.includes(value)
      ? formData.reference.filter((item) => item !== value)
      : [...formData.reference, value];

    setFormData((prev) => ({
      ...prev,
      reference: updatedSelection,
    }));
  };

  // Close reference dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        referenceRef.current &&
        !referenceRef.current.contains(event.target)
      ) {
        setIsReferenceOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  //reference end

  //remarks start
  const [isRemarksOpen, setIsRemarksOpen] = useState(false);
  const remarksDropdownRef = useRef();
  // const toggleRemarksOption = (option) => {
  //   const updated = formData.remarks.includes(option)
  //     ? formData.remarks.filter((item) => item !== option)
  //     : [...formData.remarks, option];

  //   setFormData((prev) => ({
  //     ...prev,
  //     remarks: updated,
  //   }));
  // };
  const toggleRemarksOption = (option) => {
    const currentRemarks = formData.remarks || [];

    const updated = currentRemarks.includes(option)
      ? currentRemarks.filter((item) => item !== option)
      : [...currentRemarks, option];

    setFormData((prev) => ({
      ...prev,
      remarks: updated,
    }));
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        remarksDropdownRef.current &&
        !remarksDropdownRef.current.contains(event.target)
      ) {
        setIsRemarksOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  //remarks end

  //RoomType Start
  // const roomTypeOptions = ["Copy", "Text"];
  const { fetchData: fetchData1 } = useSelector(
    (state) => state.rootReducer.roomsTypeReducer
  );
  const { fetchRoomsTypeData, roomsTypeDataFetchStatus } = fetchData1;

  useEffect(() => {
    getData1();
  }, [dispatch]);

  const getData1 = () => {
    dispatch(fetchRoomsType());
  };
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

  //Payment Status Start
  const getData4 = () => {
    dispatch(fetchpaymentStatus());
  };
  useEffect(() => {
    getData4();
  }, []);
  const { fetchData: fetchData4 } = useSelector(
    (state) => state.rootReducer.paymentStatus
  );
  const { fetchpaymentStatusData, paymentStatusDataFetchStatus } = fetchData4;
  const [isPaymentstatusOpen, setIsPaymentstatusOpen] = useState(false);
  const paymentstatusDropdownRef = useRef();
  const togglePaymentstatusOption = (value) => {
    const updated = formData.paymentStatus.includes(value)
      ? formData.paymentStatus.filter((v) => v !== value)
      : [...formData.paymentStatus, value];

    setFormData((prev) => ({
      ...prev,
      paymentStatus: updated,
    }));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        paymentstatusDropdownRef.current &&
        !paymentstatusDropdownRef.current.contains(event.target)
      ) {
        setIsPaymentstatusOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  //Payment Status End

  //no.of persons, child start
  useEffect(() => {
    dispatch(fetchPersons());
  }, []);
  const { fetchpersonData } = useSelector(
    (states) => states.rootReducer.personsReducer.fetchData
  );
  //no.of persons, child end

  //invoice number start
  const { fetchData: fetchData11 } = useSelector(
    (state) => state.rootReducer.invoiceTypeReducer
  );
  const { fetchInvoiceTypeData, invoiceTypeDataFetchStatus } = fetchData11;
  useEffect(() => {
    getData11();
  }, [dispatch]);

  const getData11 = () => {
    dispatch(fetchInvoiceType());
  };
  //invoice number end

  return (
    <form
      //onSubmit ={onSave   }
      id="booking-page   "
      className=" h-fit md:w-[90%] 3xl:w-[37%] mt-3 bg-black text-white mb-3 m-auto shadow-2xl py-2  w-[100%] "
      onSubmit={handleSave}
    >
      <h1 className="text-xl pt-5 sm:text-2xl lg:text-2xl pb-3 font-bold text-center">
        <span className="text-red-500">New Company Page </span>
      </h1>
      <hr className="w-[70%] m-auto   " />

      <div className="lg:flex text-white m-auto w-full md:w-[90%] lg:w-[70%]">
        <div className="gap-3 flex   flex-col   w-full   lg:w-[50%] pl-4   pr-4   rounded justify-between ">
          <div className="w-full">
            <label className="font-medium text-xs">
              Company Name <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2 text-[11px] text-black"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
            >
              <option value="">Select a Company</option>
              {Array.isArray(fetchCompanyTypeData.data) &&
                fetchCompanyTypeData.data.map((companyItem, index) => (
                  <option key={index} value={companyItem.companyName}>
                    {companyItem.companyName}
                  </option>
                ))}
            </select>
          </div>
          <div className="w-full relative   " ref={iduploadDropdownRef}>
            <label className="font-medium text-xs">
              Guest Name <span className="text-red-500">*</span>
            </label>
            <div
              onClick={() => setIsIduploadOpen(!isIduploadOpen)}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {Array.isArray(formData.guestName) &&
                formData.guestName.length > 0
                  ? formData.guestName.join(", ")
                  : "Select Guest Name"}
              </span>
              <span className="text-gray-500 text-xs">
                {isIduploadOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isIduploadOpen && (
              <div className="text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-64 overflow-y-auto">
                {Array.isArray(fetchnewCompanyGetTypeData?.data) &&
                  fetchnewCompanyGetTypeData.data.map((optionss, index) => {
                    const value = optionss.optional;
                    return (
                      <label
                        key={index}
                        className="flex items-center p-2 text-sm hover:bg-gray-100"
                      >
                        <input
                          type="checkbox"
                          checked={
                            Array.isArray(formData.guestName) &&
                            formData.guestName.includes(value)
                          }
                          onChange={() => toggleIdNameOption1(value)}
                          className="mr-2"
                        />
                        {value}
                      </label>
                    );
                  })}
              </div>
            )}
          </div>

          <div className="w-full">
            <label className="font-medium text-xs">
              Booking ID Formate <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border text-black border-gray-300 rounded px-2 py-2 text-[11px]   "
              name="bookingIdCode"
              value={formData.bookingIdCode}
              onChange={handleChange}
            >
              <option value="Select Booking ID Formate">
                Select Booking ID Code
              </option>
              <option value="ALPHANUMERIC">ALPHANUMERIC </option>
              <option value="NUMERIC">NUMERIC </option>
              <option value="ALPHABETIC">ALPHABETIC </option>
            </select>
          </div>
          <div className="w-full relative" ref={phoneDropdownRef}>
            <label className="font-medium text-xs">
              Phone Number <span className="text-red-500">*</span>
            </label>
            <div
              onClick={() => setIsPhoneOpen(!isPhoneOpen)}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {Array.isArray(formData.phoneNumber) &&
                formData.phoneNumber.length > 0
                  ? formData.phoneNumber.join(", ")
                  : "Select Phone Number"}
              </span>
              <span className="text-gray-500 text-xs">
                {isPhoneOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isPhoneOpen && (
              <div className="text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-auto">
                {/* {phoneOptions.map((option, index) => (
        <label
          key={index}
          className="flex items-center p-2 text-sm hover:bg-gray-100"
        >
          <input
            type="checkbox"
            checked={formData.phoneNumber.includes(option)}
            onChange={() => togglePhoneOption(option)}
            className="mr-2"
          />
          {option}
        </label>
      ))} */}
                {Array.isArray(fetchnewCompanyGetTypeData?.data) &&
                  fetchnewCompanyGetTypeData.data.map((options, index) => {
                    const value = options.optional;
                    return (
                      <label
                        key={index}
                        className="flex items-center p-2 text-sm hover:bg-gray-100"
                      >
                        <input
                          type="checkbox"
                          checked={
                            Array.isArray(formData.phoneNumber) &&
                            formData.phoneNumber.includes(value)
                          }
                          onChange={() => togglePhoneOption(value)}
                          className="mr-2"
                        />
                        {value}
                      </label>
                    );
                  })}
              </div>
            )}
          </div>

          {/* <div className="w-full">
            <label className="font-medium text-xs">
              EP/CP Plan <span className="text-red-500">*</span>
            </label>

            <select
              className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px]"
              name="epcpPlan"
              value={formData.epcpPlan}
              onChange={handleChange}
            >
              <option value="">Select Plan Type</option>
              <option value="EP">EP </option>
              <option value="CP">CP </option>
              <option value="Both">Both </option>
            </select>
          </div> */}
          <div className="w-full relative" ref={epcpTypeRef}>
            <label className="font-medium text-xs">
              EP/CP Plan <span className="text-red-500">*</span>
            </label>

            <div
              onClick={() => setIsEpcpTypeOpen(!isEpcpTypeOpen)}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {Array.isArray(formData.epcpPlan) &&
                formData.epcpPlan.length > 0
                  ? formData.epcpPlan.join(", ")
                  : "Select Plan Type"}
              </span>
              <span className="text-gray-500 text-xs">
                {isEpcpTypeOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isEpcpTypeOpen && (
              <div className="text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-y-auto">
                {["EP", "CP"].map((type) => (
                  <label
                    key={type}
                    className="flex items-center p-2 text-sm hover:bg-gray-100"
                  >
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={
                        Array.isArray(formData.epcpPlan) &&
                        formData.epcpPlan.includes(type)
                      }
                      onChange={() => toggleEpcpType(type)}
                    />
                    {type}
                  </label>
                ))}
              </div>
            )}
          </div>

          {/* <div className="w-full relative" ref={bookingTypeRef}>
            <label className="font-medium text-xs   ">
              Booking Type <span className="text-red-500">*</span>
            </label>
            <div
              onClick={() => setIsBookingTypeOpen(!isBookingTypeOpen)}
              className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {Array.isArray(formData.bookingType) &&
                formData.bookingType.length > 0
                  ? formData.bookingType.join(", ")
                  : "Select Booking Type"}
              </span>
              <span className="text-gray-500 text-xs">
                {isBookingTypeOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isBookingTypeOpen && (
              <div className=" text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-y-auto">
                {fetchBookingTypeData.map((item, index) => (
                  <label
                    key={index}
                    className="flex items-center p-2 text-sm hover:bg-gray-100"
                  >
                    <input
                      type="checkbox"
                      className="mr-2"
                      checked={
                        Array.isArray(formData.bookingType) &&
                        formData.bookingType.includes(item.bookingType)
                      }
                      onChange={() => toggleBookingType(item.bookingType)}
                    />
                    {item.bookingType}
                  </label>
                ))}
              </div>
            )}
          </div> */}

          <div className="w-full">
            <label className="font-medium text-xs">
              Booking Type <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border border-gray-300 rounded px-3 py-2 text-[11px] text-black"
              name="bookingType"
              value={formData.bookingType}
              onChange={handleChange}
            >
              <option value="">Select a booking type</option>
              {Array.isArray(fetchBookingTypeData) &&
                fetchBookingTypeData.map((item, index) => (
                  <option key={index} value={item.bookingType}>
                    {item.bookingType}
                  </option>
                ))}
            </select>
          </div>

          <div className="w-full relative" ref={referenceRef}>
            <label className="font-medium text-xs">
              Reference <span className="text-red-500">*</span>
            </label>
            <div
              onClick={() => setIsReferenceOpen(!isReferenceOpen)}
              className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {Array.isArray(formData.reference) &&
                formData.reference.length > 0
                  ? formData.reference.join(", ")
                  : "Select Reference"}
              </span>
              <span className="text-gray-500 text-xs">
                {isReferenceOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isReferenceOpen && (
              <div className=" text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-64 overflow-y-auto">
                {Array.isArray(fetchnewCompanyGetTypeData?.data) &&
                  fetchnewCompanyGetTypeData.data.map(
                    (referenceItem, index) => {
                      const value = referenceItem.optional;
                      return (
                        <label
                          key={index}
                          className="flex items-center p-2 text-sm hover:bg-gray-100"
                        >
                          <input
                            type="checkbox"
                            checked={
                              Array.isArray(formData.reference) &&
                              formData.reference.includes(value)
                            }
                            onChange={() => toggleReference(value)}
                            className="mr-2"
                          />
                          {value}
                        </label>
                      );
                    }
                  )}
              </div>
            )}
          </div>

          <div className="w-full relative   " ref={remarksDropdownRef}>
            <label className="font-medium text-xs">
              remark <span className="text-red-500">*</span>
            </label>
            <div
              onClick={() => setIsRemarksOpen(!isRemarksOpen)}
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {Array.isArray(formData.remarks) && formData.remarks?.length > 0
                  ? formData.remarks.join(", ")
                  : "Select Remarks"}
              </span>
              <span className="text-gray-500 text-xs">
                {isRemarksOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isRemarksOpen && (
              <div className="text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-y-auto">
                {Array.isArray(fetchnewCompanyGetTypeData?.data) &&
                  fetchnewCompanyGetTypeData.data.map((item, index) => {
                    const value = item.optional;
                    return (
                      <label
                        key={index}
                        className="flex items-center p-2 text-sm hover:bg-gray-100"
                      >
                        <input
                          type="checkbox"
                          className="mr-2"
                          checked={
                            Array.isArray(formData.remarks) &&
                            formData.remarks.includes(value)
                          }
                          onChange={() => toggleRemarksOption(value)}
                        />
                        {value}
                      </label>
                    );
                  })}
              </div>
            )}
          </div>

          <div className="w-full relative   " ref={roomtypeDropdownRef}>
            <label className="font-medium text-xs">
              Room Type <span className="text-red-500">*</span>
            </label>
            <div
              onClick={() => setIsRoomtypeOpen(!isRoomtypeOpen)}
              className="text-black h-[25px] w-full border border-gray-300 rounded px-3 py-4 text-[11px] bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {Array.isArray(formData.roomType) &&
                formData.roomType.length > 0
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
                        checked={
                          Array.isArray(formData.roomType) &&
                          formData.roomType.includes(roomTypeItem.roomType)
                        }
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

          <div className="w-full relative   " ref={paymentstatusDropdownRef}>
            <label className="font-medium text-xs">
              Payment Status <span className="text-red-500">*</span>
            </label>
            <div
              onClick={() => setIsPaymentstatusOpen(!isPaymentstatusOpen)}
              className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] bg-white cursor-pointer flex justify-between items-center"
            >
              <span>
                {Array.isArray(formData.paymentStatus) &&
                formData.paymentStatus.length > 0
                  ? formData.paymentStatus.join(", ")
                  : "Select Payment Status"}
              </span>
              <span className="text-gray-500 text-xs">
                {isPaymentstatusOpen ? <SlArrowUp /> : <IoIosArrowDown />}
              </span>
            </div>

            {isPaymentstatusOpen && (
              <div className=" text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-auto">
                {Array.isArray(fetchpaymentStatusData) &&
                  fetchpaymentStatusData.map((payment, index) => {
                    const value = payment.name;
                    return (
                      <label
                        key={index}
                        className="flex items-center p-2 text-sm hover:bg-gray-100"
                      >
                        <input
                          type="checkbox"
                          checked={
                            Array.isArray(formData.paymentStatus) &&
                            formData.paymentStatus.includes(value)
                          }
                          onChange={() => togglePaymentstatusOption(value)}
                          className="mr-2"
                        />
                        {value}
                      </label>
                    );
                  })}
              </div>
            )}
          </div>
          <div className="w-full   ">
            <label className="font-medium text-xs">
              Gross Amount <span className="text-red-500">*</span>
            </label>
            <select
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px]"
              name="grossAmount"
              value={formData.grossAmount}
              onChange={handleChange}
            >
              <option value="">Select an option</option>
              <option value="copypaste">copypaste</option>
              <option value="text">text</option>
            </select>
          </div>
        </div>

        <div className="gap-3 w-full   lg:w-[50%] pl-4  pr-4   ">
          <div className="justify-between flex   flex-wrap  gap-3 ">
            <div className="w-full relative   " ref={paymentmodeDropdownRef}>
              <label className="font-medium text-xs">
                Payment Mode <span className="text-red-500">* </span>
              </label>
              <div
                onClick={() => setIsPaymentmodeOpen(!isPaymentmodeOpen)}
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px] bg-white cursor-pointer flex justify-between items-center"
              >
                <span>
                  {Array.isArray(formData.paymentMode) &&
                  formData.paymentMode.length > 0
                    ? formData.paymentMode.join(", ")
                    : "Select Payment"}
                </span>
                <span className="text-gray-500 text-xs">
                  {isPaymentmodeOpen ? <SlArrowUp /> : <IoIosArrowDown />}
                </span>
              </div>

              {isPaymentmodeOpen && (
                <div className=" text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-64 overflow-y-auto">
                  {Array.isArray(fetchpaymentModeData) &&
                    fetchpaymentModeData.map((payment, index) => {
                      const value = payment.name;
                      return (
                        <label
                          key={index}
                          className="flex items-center p-2 text-sm hover:bg-gray-100"
                        >
                          <input
                            type="checkbox"
                            checked={
                              Array.isArray(formData.paymentMode) &&
                              formData.paymentMode.includes(value)
                            }
                            onChange={() => togglePaymentmodeOption(value)}
                            className="mr-2"
                          />
                          {value}
                        </label>
                      );
                    })}
                </div>
              )}
            </div>

            <div className="w-full   ">
              <label className="font-medium text-xs">
                Invoice Number <span className="text-red-500">*</span>
              </label>
              <select
                className="text-black w-full border border-gray-300 rounded px-2 py-2 text-[11px] text-left"
                name="invoiceNumber"
                value={formData.invoiceNumber}
                onChange={handleChange}
              >
                <option value="">Select Invoice Number</option>
                {fetchInvoiceTypeData &&
                  Array.isArray(fetchInvoiceTypeData) &&
                  fetchInvoiceTypeData.map((invoiceTypeItem, index) => (
                    <option key={index} value={invoiceTypeItem.invoice}>
                      {invoiceTypeItem.invoice}
                    </option>
                  ))}
              </select>
            </div>
            <div className="w-full   ">
              <label className="font-medium text-xs">Walkin Booking Id</label>
              <input
                className="w-full border text-black border-gray-300 rounded px-3 py-[6.5px] text-xs   "
                name="walkingIdFormat"
                value={formData.walkingIdFormat}
                onChange={handleChange}
              />
            </div>

            <div className="w-full   ">
              <label className="font-medium text-xs">
                Invoice Generate <span className="text-red-500">*</span>
              </label>
              <select
                className="text-black w-full border border-gray-300 rounded px-2 py-2 text-[11px] text-left"
                name="invoiceGenerate"
                value={formData.invoiceGenerate}
                onChange={handleChange}
              >
                <option value="">Select Invoice Generate</option>
                <option value="Generate">Generate</option>
                <option value="Don't Generate">Don't Generate</option>
              </select>
            </div>

            {/* <div className   ="w-full   ">
              <label className   ="font-medium text-xs">
                Visiting Purpose <span className="text-red-500">*</span>
              </label >
              <select
            className="text-black w-full border border-gray-300 rounded px-1 py-[9px] text-[11px]"
            name="visitPurpose"
            value={formData.visitPurpose}
            onChange={handleChange}
          >
            <option value="">Select Visiting Purpose</option>
            {Array.isArray(fetchVistingTypeData) &&
              fetchVistingTypeData.map((item, index) => (
                <option key={index} value={item.visitingPurpose}>
                  {item.visitingPurpose}
                </option>
              ))}
          </select>
            </div > */}

            <div className="w-full  ">
              <label className="font-medium text-xs">
                No. of Persons <span className="text-red-500">*</span>
              </label>
              <select
                className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] text-left"
                name="noOfPersons"
                value={formData.noOfPersons}
                onChange={handleChange}
              >
                <option value="">Select No. of persons</option>
                {Array.isArray(fetchpersonData) &&
                  fetchpersonData.map((person, index) => (
                    <option key={index} value={person.value}>
                      {person.audults}
                    </option>
                  ))}
              </select>
            </div>

            <div className="w-full   ">
              <label className="font-medium text-xs">
                No. of Child <span className="text-red-500">*</span>
              </label>
              <select
                className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] text-left"
                name="noOfChild"
                value={formData.noOfChild}
                onChange={handleChange}
              >
                <option value="">Select No. of Childs</option>
                {Array.isArray(fetchpersonData) &&
                  fetchpersonData.map((person, index) => (
                    <option key={index} value={person.value}>
                      {person.child}
                    </option>
                  ))}
              </select>
            </div>

            <div className="w-full   ">
              <label className="font-medium text-xs">
                Commission % <span className="text-red-500">*</span>
              </label>
              <input
                name="commissionPercentage"
                type="number"
                value={formData.commissionPercentage}
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (["e", "E", "+", "-"].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                className="text-black w-full border border-gray-300 rounded px-3 py-[6.5px] text-sm"
              />
            </div>

            <div className="w-full   ">
              <label className="font-medium text-xs">
                Commission GST % <span className="text-red-500">*</span>
              </label>
              <input
                name="commissionGST"
                type="number"
                value={formData.commissionGST}
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (["e", "E", "+", "-"].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                className="text-black w-full border border-gray-300 rounded px-3 py-[6.5px] text-sm"
              />
            </div>

            <div className="w-full   ">
              <label className="font-medium text-xs">
                TDS % <span className="text-red-500">*</span>
              </label>
              <input
                name="tds"
                type="number"
                value={formData.tds}
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (["e", "E", "+", "-"].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                className="text-black w-full border border-gray-300 rounded px-3 py-[6.5px] text-sm"
              />
            </div>

            <div className="w-full   ">
              <label className="font-medium text-xs">
                TCS % <span className="text-red-500">*</span>
              </label>
              <input
                name="tcs"
                type="number"
                value={formData.tcs}
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (["e", "E", "+", "-"].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
                className="text-black w-full border border-gray-300 rounded px-3 py-[6.5px] text-sm"
              />
            </div>
            {/* <div className   ="w-full   ">
              <label className   ="font-medium text-xs">
                Total Commission % <span   className="text-red-500">*</span   >
              </label >
              <input
            name="totalCommission"
            // type="number"
            value={formData.totalCommission}
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-[6.5px] text-sm"
          />
            </div > */}
          </div>
        </div>
        <div className="gap-3 flex  flex-col   w-full  lg:w-[50%] pl-4  pr-4   ">
          <div className="w-full   ">
            <label className="font-medium text-xs">
              Id Guest Photo <span className="text-red-500">* </span>
            </label>
            <select
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[11px]"
              name="guestPhotoUrl"
              value={formData.guestPhotoUrl}
              onChange={handleChange}
            >
              <option value="Select Guest Photo">Select Guest Photo</option>
              <option value="MANDATORY">MANDATORY </option>
              <option value="OPTIONAL">OPTIONAL </option>
              <option value="HIDDEN">HIDDEN </option>
            </select>
          </div>

          <div className="w-full   ">
            <label className="font-medium text-xs">
              Id Card A side <span className="text-red-500">* </span>
            </label>
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-2 text-[11px]   "
              name="idCardPhotoUrlA"
              value={formData.idCardPhotoUrlA}
              onChange={handleChange}
            >
              <option value="Select Id Card Side">Select Id Card A Side</option>
              <option value="Yes">Yes </option>
              <option value="No">No </option>
            </select>
          </div>

          <div className="w-full   ">
            <label className="font-medium text-xs">
              Id Card B Side <span className="text-red-500">*</span>
            </label>
            <select
              className="w-full border text-black border-gray-300 rounded px-3 py-2 text-[11px]   "
              name="idCardPhotoUrlB"
              value={formData.idCardPhotoUrlB}
              onChange={handleChange}
            >
              <option value="Select Id Card Side">Select Id Card B Side</option>
              <option value="Yes">Yes </option>
              <option value="No">No </option>
            </select>
          </div>

          <div className="w-full   ">
            <div className="flex justify-between mt-1 gap-1 ">
              <div className="">
                <p className="font-medium   text-xs   ">
                  Check Out Blinking time
                </p>
                <div className="flex justify-evenly">
                  <input
                    name="blinkingTime"
                    value={formData.blinkingTime}
                    type="time"
                    className="text-black m-auto mt-2 px-2 py-0.5"
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="w-full   ">
            <label className="font-medium   text-[11px]  text-yellow-200   ">
              BOOKING timings
            </label>
            <div className="flex flex-col items-center sm:flex-row sm:justify-evenly gap-3">
              <div className="w-[49%] sm:w-[48%] lg:w-[38%]">
                <p className="font-medium   text-xs   ">START time</p>
                <input
                  name="bookingStartTime"
                  value={
                    formData.bookingStartTime
                      ? formData.bookingStartTime.slice(11, 16)
                      : ""
                  }
                  type="time"
                  className="text-black px-2 py-0.5"
                  onChange={handleChange}
                />
              </div>
              <div className="w-[49%] sm:w-[48%] lg:w-[38%]">
                <p className="font-medium   text-xs   ">END time</p>
                <input
                  name="bookingEndTime"
                  value={
                    formData.bookingEndTime
                      ? formData.bookingEndTime.slice(11, 16)
                      : ""
                  }
                  type="time"
                  className="text-black px-2 py-0.5"
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="w-full   ">
            <label className="font-medium   text-[11px]  text-yellow-200   ">
              Early Check In timings & Rate
            </label>
            <div className="flex flex-col items-center sm:flex-row sm:justify-evenly gap-3 ">
              <div className="w-full sm:w-[30%] lg:w-[28%] flex flex-col items-center sm:items-start">
                <label className="font-medium text-xs mb-1">START</label>
                <input
                  name="earlyCheckInStartTime"
                  value={formData.earlyCheckInStartTime}
                  type="time"
                  className="text-black w-[70%] sm:w-full py-0.5"
                  onChange={handleChange}
                />
              </div>

              {/* END */}
              <div className="w-full sm:w-[30%] lg:w-[28%] flex flex-col items-center sm:items-start">
                <label className="font-medium text-xs mb-1">END</label>
                <input
                  name="earlyCheckInEndTime"
                  value={formData.earlyCheckInEndTime}
                  type="time"
                  className="text-black w-[70%] sm:w-full py-0.5"
                  onChange={handleChange}
                />
              </div>

              <div className="w-full sm:w-[30%] lg:w-[28%] flex flex-col items-center sm:items-start">
                <p className="font-medium text-xs mb-1">Fixed</p>
                <input
                  name="earlyCheckInAmount"
                  value={formData.earlyCheckInAmount}
                  type="number"
                  className="w-[70%] sm:w-full pb-1.5 text-black border border-gray-300 rounded focus:outline-none"
                  onKeyDown={(e) => {
                    if (["e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="w-full mt-3  ">
            <label className="font-medium   text-[11px]  text-yellow-200 ">
              Room Charges
            </label>
            <div className="flex  justify-between ">
              <div className="">
                <label className="font-medium   text-[9px]   ">
                  Single Rate
                </label>
                <input
                  name="singlePersonRate"
                  value={formData.singlePersonRate}
                  type="number"
                  className="w-[90%] text-black border border-gray-300 rounded px-2 focus:outline-none "
                  onKeyDown={(e) => {
                    if (["e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-medium   text-[9px]   ">
                  Double Rate
                </label>
                <input
                  name="doublePersonRate"
                  value={formData.doublePersonRate}
                  type="number"
                  className="w-[90%] text-black border border-gray-300 rounded px-2 focus:outline-none"
                  onKeyDown={(e) => {
                    if (["e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label className="font-medium   text-[9px]   ">
                  Triple Rate
                </label>
                <input
                  name="triplePersonRate"
                  value={formData.triplePersonRate}
                  type="number"
                  className="w-[90%] text-black border border-gray-300 rounded px-2 focus:outline-none"
                  onKeyDown={(e) => {
                    if (["e", "E", "+", "-"].includes(e.key)) {
                      e.preventDefault();
                    }
                  }}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="flex  flex-col m-auto  w-[45%]  pb-3  justify-center items-center mt-3   ">
              <label className="font-medium   text-xs text-center ">
                Four Rate
              </label>
              <input
                name="fourPersonRate"
                value={formData.fourPersonRate}
                type="number"
                className="w-[75%] h-[29px] text-black bg-white border border-gray-300 rounded px-2 focus:outline-none"
                onChange={handleChange}
                onKeyDown={(e) => {
                  if (["e", "E", "+", "-"].includes(e.key)) {
                    e.preventDefault();
                  }
                }}
              />
            </div>
          </div>

          <div className="flex  justify-evenly  gap-1 ">
            <button
              // className="bg-gray-700 effect-btn   px-2 py-2 rounded-sm text-[13px]  "
              className={`${
                iseditSaveDisabled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-700 effect-btn"
              } px-2 rounded-sm text-[13px] py-2`}
              type="button"
              onClick={handleDeleted}
              hidden={iseditSaveDisabled}
            >
              DELETE{" "}
            </button>
            {/* <button
              className="bg-green-600 effect-btn px-2 rounded-sm text-[13px]    "
              type="submit"
              disabled={isSaveDisabled}
            >
              Save{" "}
            </button> */}
            <button
              className={`${
                isSaveDisabled
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-green-600 effect-btn"
              } px-2 rounded-sm text-[13px] py-2`}
              type="submit"
              hidden={isSaveDisabled}
            >
              Save
            </button>
            <button className="bg-red-600 effect-btn px-2 rounded-sm text-[13px] py-2    ">
              Close
            </button>
          </div>

          <button
            // className="w-full effect-btn  bg-sky-600 py-2 rounded-lg "
            className={`${
              iseditSaveDisabled
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-sky-600 effect-btn"
            } px-2 rounded-sm text-[13px] py-2`}
            onClick={handleUpdate}
            hidden={iseditSaveDisabled}
          >
            Edit Save{" "}
          </button>

          {/* </div >  */}
        </div>
      </div>

      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="w-full sm:w-[79%] lg:w-[95.3%] overflow-x-auto">
          <div className="min-w-[5700px]">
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
                Guest Name
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Booking ID Code
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Phone Number
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Refrence
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Remark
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
                EP/CP <br /> Plan
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Payment Mode
              </div>
              {/* <div className="w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Invoice Number
              </div > */}
              {/* <div className="w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Walking   Booking ID Code  
              </div > */}
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Invoice Generator
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Invoice Number
              </div>
              {/* <div className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Visiting Purpose
              </div > */}

              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                No. of Children
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                No. of Persons
              </div>
              <div
                className="w-[150px] shrink-0
  text-center text-[11px]  sm:text-[13.9px] lg:text-[13.7px]"
              >
                Commission <br />%
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Commission% GST
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                TDS%
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                TCS%
              </div>
              {/* <div className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Total Commission%
              </div > */}
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Guest Id Card Photo
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Id Card A Side
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Id Card B Side
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Walking Booking ID
              </div>
              {/* <div className="w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Id Card  B Side  
              </div > */}

              {/* <div className   ="w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Booking Id Select
              </div > */}
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Check Out Blikning time
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Booking Start Time
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Booking End Time
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Check In Start Time
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Check In End Time
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Fixed Amount
              </div>

              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Single Rate
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Double Rate
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Triple Rate
              </div>
              <div
                className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Four Rate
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
                Action
              </div>
            </div>

            <div className="bg-white border-2 border-gray-300 center rounded-xl shadow-md mt-4 h-[430px] overflow-y-auto text-black">
              {fetchLatestnewcompanyTypeData &&
                Array.isArray(fetchLatestnewcompanyTypeData.data) &&
                fetchLatestnewcompanyTypeData.data.map((company, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between px-1 py-5 border-b last:border-b-0 hover:bg-gray-100 transition"
                  >
                    <div
                      className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px] "
                    >
                      <input type="checkbox" />
                      <span className="lg:text-[13.7px]">{index + 1}</span>
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.companyName}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.guestName?.join(", ")}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.bookingIdCode}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.phoneNumber?.join(", ")}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.reference?.join(", ")}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.remarks?.join(", ")}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.bookingType?.join(", ")}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.epcpPlan?.join(", ")}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.paymentMode?.join(", ")}
                    </div>
                    {/* <div className="w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                
              </div > */}
                    {/* <div className="w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                
              </div > */}
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.invoiceGenerate}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.invoiceNumber}
                    </div>
                    {/* <div className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                {company .visitPurpose }
              </div > */}

                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.noOfChild}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.noOfPersons}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.commissionPercentage}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.commissionGST}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.tds}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.tcs}
                    </div>
                    {/* <div className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                {company .totalCommission }
              </div > */}
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.guestPhotoUrl}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.idCardPhotoUrlA}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.idCardPhotoUrlB}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.walkingIdFormat}
                    </div>
                    {/* <div className="w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
 
              </div > */}
                    {/* <div className="w-[150px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                {company .bookingIdSelect }
              </div > */}
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.blinkingTime}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.bookingStartTime}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.bookingEndTime}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.earlyCheckInStartTime}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.earlyCheckInEndTime}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.earlyCheckInAmount}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.singlePersonRate}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.doublePersonRate}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.triplePersonRate}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.fourPersonRate}
                    </div>
                    <div
                      className="w-[150px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.roomType?.join(", ")}
                    </div>

                    <div
                      className="w-[150px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                    >
                      <MdEdit
                        onClick={() => {
                          setFormData({
                            companyName: company.companyName,
                            paymentMode: company.paymentMode,
                            guestPhotoUrl: company.guestPhotoUrl,
                            invoiceGenerate: company.invoiceGenerate,
                            guestName: company.guestName,
                            idCardPhotoUrlA: company.idCardPhotoUrlA,
                            idCardPhotoUrlB: company.idCardPhotoUrlB,
                            bookingIdCode: company.bookingIdCode,
                            phoneNumber: company.phoneNumber,
                            blinkingTime: company.blinkingTime,
                            epcpPlan: company.epcpPlan,
                            invoiceNumber: company.invoiceNumber,
                            walkingIdFormat: company.walkingIdFormat,
                            // visitPurpose: company.visitPurpose,
                            bookingStartTime: company.bookingStartTime,
                            bookingEndTime: company.bookingEndTime,
                            bookingType: company.bookingType,
                            earlyCheckInStartTime:
                              company.earlyCheckInStartTime,
                            earlyCheckInEndTime: company.earlyCheckInEndTime,
                            earlyCheckInAmount: company.earlyCheckInAmount,
                            reference: company.reference,
                            remarks: company.remarks,
                            singlePersonRate: company.singlePersonRate,
                            doublePersonRate: company.doublePersonRate,
                            triplePersonRate: company.triplePersonRate,
                            fourPersonRate: company.fourPersonRate,
                            commissionPercentage: company.commissionPercentage,
                            commissionGST: company.commissionGST,
                            tds: company.tds,
                            tcs: company.tcs,
                            roomType: company.roomType,
                            paymentStatus: company.paymentStatus,
                            grossAmount: company.grossAmount,
                            noOfPersons: company.noOfPersons,
                            noOfChild: company.noOfChild,

                            // bookingType: company .bookingType,
                            // earlyCheckInStartTime: company .earlyCheckInStartTime,
                            // earlyCheckInEndTime: company .earlyCheckInEndTime,
                            // earlyCheckInAmount: company .earlyCheckInAmount,
                            // checkInTime: company .checkInTime,
                            // checkoutTime: company .checkoutTime,
                            // roomType: company .roomType,
                            // singlePersonRate: company .singlePersonRate,
                            // doublePersonRate: company .doublePersonRate,
                            // triplePersonRate: company .triplePersonRate,
                            // // grossAmount: company .grossAmount,
                            // grossAmount: String(company .grossAmount),
                            // // taxPercentage: company .taxPercentage,
                          });

                          setUpdatingMode({
                            isUpdatingModeOn: true,
                            latestnewcompanyTypeData: company,
                          });
                          setIsSaveDisabled(true);
                          setIsEditSaveDisabled(false);
                          setIsDeleteSaveDisabled(false);
                          // setTimeout(() => {
                          //   setIsSaveDisabled(true);
                          // }, 0);
                        }}
                        className="text-[#1E2D2B] cursor-pointer"
                        size={16}
                      />
                      <MdDelete
                        onClick={() => onDelete(company)}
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
    </form>
  );
};
export default Latestnewcompany;
