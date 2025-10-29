import React, { useState, useRef, useEffect } from "react";
import { MdDelete, MdEdit } from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";
import occupied from "../../assets/occupied.png";
import statusCodes from "../../utils/statusCodes";
import {
  fetchNewCompanyType,
  deleteNewCompanyType,
  postNewCompanyType,
  updateNewCompanyType,
  resetCompanyReducers,
} from "../../redux/reducers/newcompanyTypeSlice";
import { fetchNewCompanyGetType } from "../../redux/reducers/newcompanygetTypeSlice";
import { fetchInvoiceType } from "../../redux/reducers/RoomFacilitiesReducers/invoiceTypeSlice";
import { fetchPersons } from "../../redux/reducers/RoomFacilitiesReducers/personsReducer";
import { fetchReference } from "../../redux/reducers/RoomFacilitiesReducers/referenceSlice";
import { IoIosArrowDown } from "react-icons/io";
import { SlArrowUp } from "react-icons/sl";
import { fetchBookingType } from "../../redux/reducers/RoomFacilitiesReducers/bookingTypeSlice";
import { fetchpaymentMode } from "../../redux/reducers/RoomFacilitiesReducers/paymentMode";
import { fetchpaymentStatus } from "../../redux/reducers/RoomFacilitiesReducers/paymentStatus";
import { fetchIdProof } from "../../redux/reducers/RoomFacilitiesReducers/idProofSlice";
import { fetchCompanyType } from "../../redux/reducers/RoomFacilitiesReducers/companyTypeSlice";
import { useNavigate } from "react-router-dom";
import { customScrollToTop } from "../../utils/topScroller";
export default function NewCompany({newCompanyContainerRef}) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isSaveDisabled, setIsSaveDisabled] = useState(false);
  const [iseditSaveDisabled, setIsEditSaveDisabled] = useState(true);
  const [isdeleteSaveDisabled, setIsDeleteSaveDisabled] = useState(true);
  const [alertMessage, setAlertMessage] = useState("");
  const [showAlertModal, setShowAlertModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [formPayload, setFormPayload] = useState(null);
  const [showAlert1, setShowAlert1] = useState(false);
  const [alertMessage1, setAlertMessage1] = useState("");
  const [showAlert2, setShowAlert2] = useState(false);
  const [alertMessage2, setAlertMessage2] = useState("");

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showConfirmModal1, setShowConfirmModal1] = useState(false);

  const [showDeleteModal1, setShowDeleteModal1] = useState(false);
  const [selectedRoleForDelete, setSelectedRoleForDelete] = useState(null);

  //
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const {
    fetchData: fetchData1,
    deleteData,
    putData,
    postData,
  } = useSelector((state) => state.rootReducer.newcompanyTypeReducer);
  const { fetchData: fetchData7 } = useSelector(
    (state) => state.rootReducer.newcompanygetTypeReducer
  );
  useEffect(() => {
    getData7();
  }, [dispatch]);

  const getData7 = () => {
    dispatch(fetchNewCompanyGetType());
  };
  const { fetchnewCompanyGetTypeData, newcompanygetTypeDataFetchStatus } =
    fetchData7;
  const { fetchData } = useSelector(
    (state) => state.rootReducer.invoiceTypeReducer
  );
  const { fetchInvoiceTypeData, invoiceTypeDataFetchStatus } = fetchData;
  useEffect(() => {
    dispatch(fetchPersons());
  }, []);
  const { fetchpersonData } = useSelector(
    (states) => states.rootReducer.personsReducer.fetchData
  );
  useEffect(() => {
    getData1();
  }, [dispatch]);

  const getData1 = () => {
    dispatch(fetchInvoiceType());
  };
  useEffect(() => {
    getData6();
  }, [dispatch]);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef();
  const [isReferenceOpen, setIsReferenceOpen] = useState(false);
  const referenceRef = useRef();

  const options = ["Numbers", "Alphanumeric", "Alphabets"];
  const [isNameOpen, setIsNameOpen] = useState(false);
  const [isGuestNameOpen, setIsGuestNameOpen] = useState(false);
  const nameDropdownRef = useRef();
  const guestnameDropdownRef = useRef();
  const [isIdOpen, setIsIdOpen] = useState(false);
  const idDropdownRef = useRef();
  const [isPhoneOpen, setIsPhoneOpen] = useState(false);
  const phoneDropdownRef = useRef();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const guestPhotoOptions = ["Mandatory", "Optional", "Hidden"];
  const [isRemarksOpen, setIsRemarksOpen] = useState(false);
  const remarksDropdownRef = useRef();
  const [isIduploadOpen, setIsIduploadOpen] = useState(false);
  const iduploadDropdownRef = useRef();
  const remarksOptions = [
    "Text",
    "Copy Paste",
    "Mandatory",
    "Optional",
    "Hidden",
  ];
  const toggleRemarksOption = (option) => {
    const updated = formData.remarks.includes(option)
      ? formData.remarks.filter((item) => item !== option)
      : [...formData.remarks, option];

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

  const toggleOption = (option) => {
    const updatedSelection = formData.bookingId.includes(option)
      ? formData.bookingId.filter((item) => item !== option)
      : [...formData.bookingId, option];

    setFormData((prev) => ({
      ...prev,
      bookingId: updatedSelection,
    }));
  };

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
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
  const nameOptions = ["Mandatory", "Optional", "Hide", "Copy Paste", "Text"];

  const toggleNameOption = (value) => {
    const updated = formData.name.includes(value)
      ? formData.name.filter((v) => v !== value)
      : [...formData.name, value];

    setFormData((prev) => ({
      ...prev,
      name: updated,
    }));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        nameDropdownRef.current &&
        !nameDropdownRef.current.contains(event.target)
      ) {
        setIsNameOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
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
  const toggleIdOption1 = (value) => {
    const updated = formData.idProofType.includes(value)
      ? formData.idProofType.filter((v) => v !== value)
      : [...formData.idProofType, value];

    setFormData((prev) => ({
      ...prev,
      idProofType: updated,
    }));
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        idDropdownRef.current &&
        !idDropdownRef.current.contains(event.target)
      ) {
        setIsIdOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);
  const phoneOptions = ["Mandatory", "Optional", "Hide", "Copy Paste", "Text"];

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
  const toggleGuestPhotoOption = (value) => {
    const updated = formData.guestPhotoUrl.includes(value)
      ? formData.guestPhotoUrl.filter((v) => v !== value)
      : [...formData.guestPhotoUrl, value];

    setFormData((prev) => ({
      ...prev,
      guestPhotoUrl: updated,
    }));
  };

  const getData6 = () => {
    dispatch(fetchpaymentMode());
  };
  const { fetchData: fetchData6 } = useSelector(
    (states) => states.rootReducer.paymentMode
  );
  const { fetchpaymentModeData, paymentModeDataFetchMode } = fetchData6;
  useEffect(() => {
    dispatch(fetchpaymentMode());
  }, []);
  useEffect(() => {
    getData2();
  }, [dispatch]);

  const getData2 = () => {
    // console.log("calling dispatch");
    dispatch(fetchReference());
  };
  const { fetchData: fetchData2 } = useSelector(
    (state) => state.rootReducer.referenceReducer
  );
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

  const getData4 = () => {
    dispatch(fetchpaymentStatus());
  };
  useEffect(() => {
    getData4();
  }, []);
  const { fetchData: fetchData5 } = useSelector(
    (state) => state.rootReducer.idProofReducer
  );
  const { fetchIdProofData, idProofDataFetchStatus } = fetchData5;
  useEffect(() => {
    getData5();
  }, [dispatch]);

  // console.log("fipd", fetchIdProofData);

  const getData5 = () => {
    dispatch(fetchIdProof());
  };

  const { fetchData: fetchData4 } = useSelector(
    (state) => state.rootReducer.paymentStatus
  );
  const { fetchpaymentStatusData, paymentStatusDataFetchStatus } = fetchData4;

  const { fetchReferenceData, referenceDataFetchStatus } = fetchData2;
  const { fetchnewCompanyTypeData, newcompanyTypeDataFetchStatus } = fetchData1;
  const { deletenewcompanyTypeData, newcompanyTypeDataDeleteStatus } =
    deleteData;
  const { putnewCompanyTypeData, newcompanyTypeDataPutStatus } = putData;
  const { postnewCompanyTypeData, newcompanyTypeDataPostStatus } = postData;
  useEffect(() => {
    if (newcompanyTypeDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [newcompanyTypeDataPutStatus]);
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchNewCompanyType());
  };
  useEffect(() => {
    if (newcompanyTypeDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [newcompanyTypeDataPostStatus]);
  useEffect(() => {
    if (newcompanyTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [newcompanyTypeDataDeleteStatus]);
  // const onDelete = (role) => {
  //   // console.log('came to delete', role)
  //   dispatch(deleteNewCompanyType(role.companyId));
  // };
  const onDelete = (role) => {
    setSelectedRoleForDelete(role); // Store the item to delete
    setShowDeleteModal1(true); // Show confirmation modal
  };

  // On confirmation
  const confirmDelete1 = () => {
    if (selectedRoleForDelete?.companyId) {
      dispatch(deleteNewCompanyType(selectedRoleForDelete.companyId));
    }
    setShowDeleteModal1(false);
    setSelectedRoleForDelete(null);
  };

  //   //guest Name start
  //   const [isGuestNameOpen, setIsGuestNameOpen] = useState(false);
  // const guestNameRef = useRef();

  // const guestNameOptions = ["Text", "Copy Paste", "Mandatory", "Optional", "Hidden"];

  // const toggleGuestNameOption = (option) => {
  //   const updated = formData.guestName.includes(option)
  //     ? formData.guestName.filter((item) => item !== option)
  //     : [...formData.guestName, option];

  //   setFormData((prev) => ({
  //     ...prev,
  //     guestName: updated,
  //   }));
  // };

  // useEffect(() => {
  //   const handleClickOutside = (event) => {
  //     if (guestNameRef.current && !guestNameRef.current.contains(event.target)) {
  //       setIsGuestNameOpen(false);
  //     }
  //   };
  //   document.addEventListener("mousedown", handleClickOutside);
  //   return () => document.removeEventListener("mousedown", handleClickOutside);
  // }, []);
  // //guest name end

  // booking type start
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

  //Payment Status Start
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

  //Payment Mode Start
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

  const [formData, setFormData] = useState({
    companyName: "",
    bookingId: [],
    blinkTime: "",
    type: [],
    bookingType: [],
    paymentStatus: "",
    paymentMode: "",
    reference: [],
    name: [],
    phoneNumber: [],
    commissionPercentage: "",
    commissionGST: "",
    tds: "",
    tcs: "",
    totalCommission: "",
    guestPhotoUrl: "",
    idProofType: [],
    invoiceNumber: "",
    adults: "",
    childs: "",
    remarks: [],
    guestName: [],
    bookingIdFormat: "",
    idCardPhotoUrlA: "",
    idCardPhotoUrlB: "",
    // bookingId:"",
  });

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setFormData(prev => ({ ...prev, [name]: value }));
  // };
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => {
      // 1) Update the changed field
      const updated = { ...prev, [name]: value };

      // 2) If it's one of the four numeric fields, recompute totalCommission
      if (
        ["tcs", "tds", "commissionGST", "commissionPercentage"].includes(name)
      ) {
        const tcs = parseFloat(updated.tcs) || 0;
        const tds = parseFloat(updated.tds) || 0;
        const gst = parseFloat(updated.commissionGST) || 0;
        const pct = parseFloat(updated.commissionPercentage) || 0;

        updated.totalCommission = (tcs + tds + gst + pct).toFixed(2);
      }

      return updated;
    });
  };

  // const handleDelete = () => {
  //   const selected = updatingMode.newcompanyTypeData;

  //   if (!selected?.companyId) {
  //     console.warn("No record selected for deletion.");
  //     return;
  //   }

  //   if (!window.confirm("Are you sure you want to delete this record?")) return;

  //   dispatch(deleteNewCompanyType(selected.companyId));

  //   setFormData({
  //     companyName: "",
  //     bookingId: "",
  //     blinkTime: "",
  //     type: [],
  //     bookingType: [],
  //     paymentStatus: [],
  //     paymentMode: [],
  //     reference: [],
  //     name: [],
  //     phoneNumber: [],
  //     commissionPercentage: "",
  //     commissionGST: "",
  //     tds: "",
  //     tcs: "",
  //     totalCommission: "",
  //     guestPhotoUrl: "",
  //     idProofType: [],
  //     invoiceNumber: "",
  //     adults: "",
  //     childs: "",
  //     remarks: [],
  //     guestName: [],
  //     bookingIdFormat: "",
  //     idCardPhotoUrlA: "",
  //     idCardPhotoUrlB: "",
  //   });

  //   setUpdatingMode({ isUpdatingModeOn: false });
  // };
  const handleDelete = () => {
    const selected = updatingMode.newcompanyTypeData;

    if (!selected?.companyId) {
      // console.warn("No record selected for deletion.");
      return;
    }

    setShowDeleteModal(true); // show modal
  };

  // Handle actual deletion on confirmation
  const confirmDelete = () => {
    const companyId = updatingMode.newcompanyTypeData.companyId;

    dispatch(deleteNewCompanyType(companyId));

    // Reset form after dispatch
    setFormData({
      companyName: "",
      bookingId: [],
      blinkTime: "",
      type: [],
      bookingType: [],
      paymentStatus: [],
      paymentMode: [],
      reference: [],
      name: [],
      phoneNumber: [],
      commissionPercentage: "",
      commissionGST: "",
      tds: "",
      tcs: "",
      totalCommission: "",
      guestPhotoUrl: "",
      idProofType: [],
      invoiceNumber: "",
      adults: "",
      childs: "",
      remarks: [],
      guestName: [],
      bookingIdFormat: "",
      idCardPhotoUrlA: "",
      idCardPhotoUrlB: "",
    });

    setUpdatingMode({ isUpdatingModeOn: false });
    setShowDeleteModal(false);
  };

  // const handleUpdate = (e) => {
  //   e.preventDefault();

  //   const updatedData = {
  //     ...formData,
  //     tcs: parseFloat(formData.tcs),
  //     tds: parseFloat(formData.tds),
  //     commissionPercentage: parseFloat(formData.commissionPercentage),
  //     commissionGST: parseFloat(formData.commissionGST),
  //     totalCommission: parseFloat(formData.totalCommission),
  //   };

  //   dispatch(
  //     updateNewCompanyType({
  //       newcompanyId: updatingMode.newcompanyTypeData.companyId,
  //       ...updatedData,
  //     })
  //   );

  //   // Reset form
  //   setFormData({
  //     companyName: "",
  //     bookingId: "",
  //     blinkTime: "",
  //     type: [],
  //     bookingType: [],
  //     paymentStatus: [],
  //     paymentMode: [],
  //     reference: [],
  //     name: [],
  //     phoneNumber: [],
  //     commissionPercentage: "",
  //     commissionGST: "",
  //     tds: "",
  //     tcs: "",
  //     totalCommission: "",
  //     guestPhotoUrl: "",
  //     idProofType: [],
  //     invoiceNumber: "",
  //     adults: "",
  //     childs: "",
  //     remarks: [],
  //     guestName: [],
  //     bookingIdFormat: "",
  //     idCardPhotoUrlA: "",
  //     idCardPhotoUrlB: "",
  //   });

  //   setUpdatingMode({ isUpdatingModeOn: false });
  // };
  const handleUpdateClick = (e) => {
    e.preventDefault();
    setShowConfirmModal1(true);
  };

  const handleUpdate = () => {
    const updatedData = {
      ...formData,
      tcs: parseFloat(formData.tcs),
      tds: parseFloat(formData.tds),
      commissionPercentage: parseFloat(formData.commissionPercentage),
      commissionGST: parseFloat(formData.commissionGST),
      totalCommission: parseFloat(formData.totalCommission),
    };

    dispatch(
      updateNewCompanyType({
        newcompanyId: updatingMode.newcompanyTypeData.companyId,
        ...updatedData,
      })
    );

    setFormData({
      companyName: "",
      bookingId: [],
      blinkTime: "",
      type: [],
      bookingType: [],
      paymentStatus: [],
      paymentMode: [],
      reference: [],
      name: [],
      phoneNumber: [],
      commissionPercentage: "",
      commissionGST: "",
      tds: "",
      tcs: "",
      totalCommission: "",
      guestPhotoUrl: "",
      idProofType: [],
      invoiceNumber: "",
      adults: "",
      childs: "",
      remarks: [],
      guestName: [],
      bookingIdFormat: "",
      idCardPhotoUrlA: "",
      idCardPhotoUrlB: "",
    });

    setUpdatingMode({ isUpdatingModeOn: false });
    setShowConfirmModal1(false);
  };

  const handleSave = (e) => {
    e.preventDefault();

    const requiredFields = [
      "companyName",
      "bookingId",
      "blinkTime",
      "type",
      "bookingType",
      "paymentStatus",
      "paymentMode",
      "reference",
      "name",
      "phoneNumber",
      "commissionPercentage",
      "commissionGST",
      "tds",
      "tcs",
      "guestPhotoUrl",
      "idProofType",
      "invoiceNumber",
      "adults",
      "childs",
      "remarks",
      // "guestName",
      "idCardPhotoUrlA",
      "idCardPhotoUrlB",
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

    const payload = {
      ...formData,
      tcs: parseFloat(formData.tcs),
      tds: parseFloat(formData.tds),
      commissionPercentage: parseFloat(formData.commissionPercentage),
      commissionGST: parseFloat(formData.commissionGST),
      totalCommission: parseFloat(formData.totalCommission),
    };
    // dispatch(postNewCompanyType(payload));
    setFormPayload(payload);
    setShowConfirmModal(true);
    // setFormData({
    //   companyName: "",
    //   bookingId: "",
    //   blinkTime: "",
    //   type: [],
    //   bookingType: [],
    //   paymentStatus: "",
    //   paymentMode: "",
    //   reference: [],
    //   name: [],
    //   phoneNumber: [],
    //   commissionPercentage: "",
    //   commissionGST: "",
    //   tds: "",
    //   tcs: "",
    //   totalCommission: "",
    //   guestPhotoUrl: "",
    //   idProofType: [],
    //   invoiceNumber: "",
    //   adults: "",
    //   childs: "",
    //   remarks: [],
    //   guestName: [],
    //   bookingIdFormat: "",
    //   idCardPhotoUrlA: "",
    //   idCardPhotoUrlB: "",
    // });

    // setUpdatingMode({ isUpdatingModeOn: false });
  };

  // useEffect(() => {
  //   if (newcompanyTypeDataPostStatus === statusCodes.ERROR) {
  //     alert(postnewCompanyTypeData);
  //   } else if (newcompanyTypeDataPostStatus === statusCodes.SUCCESS) {
  //     alert("Data posted Successfully!");
  //   }
  // }, [newcompanyTypeDataPostStatus]);
  useEffect(() => {
    if (newcompanyTypeDataPostStatus === statusCodes.ERROR) {
      setAlertMessage(postnewCompanyTypeData);
      setShowAlertModal(true);
    } else if (newcompanyTypeDataPostStatus === statusCodes.SUCCESS) {
      setAlertMessage("Data posted Successfully!");
      setShowAlertModal(true);
    }
  }, [newcompanyTypeDataPostStatus]);
  const handleClose2 = () => {
    setShowAlert1(false);
  };
  const handleClose3 = () => {
    setShowAlert2(false);
  };
  useEffect(() => {
    if (newcompanyTypeDataPutStatus === statusCodes.ERROR) {
      // alert(putnewCompanyTypeData);
      setAlertMessage1(putnewCompanyTypeData);
      setShowAlert1(true);
    } else if (newcompanyTypeDataPutStatus === statusCodes.SUCCESS) {
      setAlertMessage1("Data Updated Successfully!");
      setShowAlert1(true);
    }
  }, [newcompanyTypeDataPutStatus]);
  useEffect(() => {
    if (newcompanyTypeDataDeleteStatus === statusCodes.ERROR) {
      // alert(deletenewcompanyTypeData);
      setAlertMessage2(deletenewcompanyTypeData);
      setShowAlert2(true);
    } else if (newcompanyTypeDataDeleteStatus === statusCodes.SUCCESS) {
      setAlertMessage2("Data Deleted Successfully!");
      setShowAlert2(true);
    }
  }, [newcompanyTypeDataDeleteStatus]);
  useEffect(() => {
    return () => {
      // console.log('resetting all the reducers')
      dispatch(resetCompanyReducers());
    };
  }, []);

  // EP/CP dropdown state and ref
  const [isEpcpTypeOpen, setIsEpcpTypeOpen] = useState(false);
  const epcpTypeRef = useRef();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (epcpTypeRef.current && !epcpTypeRef.current.contains(event.target)) {
        setIsEpcpTypeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Toggle EP/CP selection
  const toggleEpcpType = (type) => {
    setFormData((prev) => ({
      ...prev,
      type: prev.type.includes(type)
        ? prev.type.filter((item) => item !== type)
        : [...prev.type, type],
    }));
  };

  // booking id code dropdown state and ref
  const [isBookingcodeTypeOpen, setIsBookingcodeTypeOpen] = useState(false);
  const bookingcodeTypeRef = useRef();

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        bookingcodeTypeRef.current &&
        !bookingcodeTypeRef.current.contains(event.target)
      ) {
        setIsBookingcodeTypeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Toggle booking code selection
  // const toggleBookingcodeType = (type) => {
  //   setFormData((prev) => ({
  //     ...prev,
  //     bookingId: prev.bookingId.includes(bookingId)
  //       ? prev.bookingId.filter((item) => item !== bookingId)
  //       : [...prev.bookingId, bookingId],
  //   }));
  // };
  const toggleBookingcodeType = (type) => {
    setFormData((prev) => ({
      ...prev,
      bookingId: prev.bookingId.includes(type)
        ? prev.bookingId.filter((item) => item !== type)
        : [...prev.bookingId, type],
    }));
  };

  const handleclose = () => {
    setFormData({
      companyName: "",
      bookingId: [],
      blinkTime: "",
      type: [],
      bookingType: [],
      paymentStatus: "",
      paymentMode: "",
      reference: [],
      name: [],
      phoneNumber: [],
      commissionPercentage: "",
      commissionGST: "",
      tds: "",
      tcs: "",
      totalCommission: "",
      guestPhotoUrl: "",
      idProofType: [],
      invoiceNumber: "",
      adults: "",
      childs: "",
      remarks: [],
      guestName: [],
      bookingIdFormat: "",
      idCardPhotoUrlA: "",
      idCardPhotoUrlB: "",
    });
    navigate("/dashboardCalender");
  };

  return (
    <div className="bg-[#252525] w-[80%] 3xl:w-[37%] mx-auto p-6 shadow-2xl text-white">
      <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-6">
        New Company <span className="text-red-500">Name Page </span>
      </h1>
      {showAlertModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-md w-[90%] max-w-sm text-center">
            <p className="mb-4 text-black">{alertMessage}</p>
            <button
              onClick={() => setShowAlertModal(false)}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              OK
            </button>
          </div>
        </div>
      )}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-md w-[90%] max-w-sm text-center">
            <h2 className="text-lg font-semibold mb-4">Confirm Save</h2>
            <p className="mb-6 text-black">Do you want to save the data?</p>
            <div className="flex justify-center gap-4">
              <button
                onClick={() => {
                  dispatch(postNewCompanyType(formPayload));
                  setShowConfirmModal(false);
                  setFormData({
                    companyName: "",
                    bookingId: "",
                    blinkTime: "",
                    type: [],
                    bookingType: [],
                    paymentStatus: "",
                    paymentMode: "",
                    reference: [],
                    name: [],
                    phoneNumber: [],
                    commissionPercentage: "",
                    commissionGST: "",
                    tds: "",
                    tcs: "",
                    totalCommission: "",
                    guestPhotoUrl: "",
                    idProofType: [],
                    invoiceNumber: "",
                    adults: "",
                    childs: "",
                    remarks: [],
                    guestName: [],
                    bookingIdFormat: "",
                    idCardPhotoUrlA: "",
                    idCardPhotoUrlB: "",
                  });
                  setUpdatingMode({ isUpdatingModeOn: false });
                }}
                className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600"
              >
                Yes, Save
              </button>
              <button
                onClick={() => setShowConfirmModal(false)}
                className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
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

      {showDeleteModal && (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white p-6 rounded shadow-md w-[90%] max-w-sm text-center">
            <h2 className="text-lg font-semibold mb-4">Confirm Delete</h2>
            <p className="mb-6 text-black">
              Are you sure you want to delete this record?
            </p>
            <div className="flex justify-center gap-4">
              <button
                onClick={confirmDelete}
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
              >
                Yes, Delete
              </button>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
      {showConfirmModal1 && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg text-center max-w-sm w-full">
            <h2 className="text-lg font-semibold mb-4">Confirm Update</h2>
            <p className="mb-6 text-black">Do you want to update the data?</p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded"
                onClick={handleUpdate}
              >
                Yes
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-2 rounded"
                onClick={() => setShowConfirmModal1(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showDeleteModal1 && selectedRoleForDelete && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded shadow-lg text-center max-w-sm w-full">
            <h2 className="text-lg font-semibold mb-4">Confirm Delete</h2>
            <p className="mb-6 text-black">
              Are you sure you want to delete the data
              {/* <span className="font-bold">{selectedRoleForDelete.companyName}</span>? */}
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                onClick={confirmDelete1}
              >
                Yes, Delete
              </button>
              <button
                className="bg-gray-300 text-black px-4 py-2 rounded hover:bg-gray-400"
                onClick={() => setShowDeleteModal1(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap m-auto w-full sm:w-[87%] lg:w-[75%] gap-4 p-4 rounded justify-start text-xs md:text-sm">
        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
            Company Name <span className="text-red-500">*</span>
          </label>

          <select
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-black"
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

        {/* <div className="w-full sm:w-[48%] lg:w-[47%] ">
          <label className="font-medium   ">
            Booking ID Code <span className="text-red-500">*</span>
          </label>
          <select
            className="w-full border border-gray-300 rounded px-3 py-2 text-sm  text-black"
            name="bookingId"
            value={formData.bookingId}
            onChange={handleChange}
          >
            <option value="Select Booking ID Code">
              Select Booking ID Code
            </option>
            <option value="ALPHANUMERIC">ALPHANUMERIC </option>
            <option value="NUMERIC">NUMERIC </option>
            <option value="ALPHABETIC">ALPHABETIC </option>
            <option value="COPYPASTE">COPYPASTE </option>
            <option value="TEXT">TEXT </option>
          </select>
        </div> */}
        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={bookingcodeTypeRef}
        >
          <label className="font-medium">
            Booking ID Code <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsBookingcodeTypeOpen(!isBookingcodeTypeOpen)}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.bookingId.length > 0
                ? formData.bookingId.join(", ")
                : "Select Booking ID Code"}
            </span>
            <span className="text-gray-500 text-xs">
              {isBookingcodeTypeOpen ? <SlArrowUp /> : <IoIosArrowDown />}
            </span>
          </div>

          {isBookingcodeTypeOpen && (
            <div className="text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-y-auto">
              {[
                "ALPHANUMERIC",
                "NUMERIC",
                "ALPHABETIC",
                "COPYPASTE",
                "TEXT",
              ].map((bookingId) => (
                <label
                  key={bookingId}
                  className="flex items-center p-2 text-sm hover:bg-gray-100"
                >
                  <input
                    type="checkbox"
                    className="mr-2"
                    checked={formData.bookingId.includes(bookingId)}
                    onChange={() => toggleBookingcodeType(bookingId)}
                  />
                  {bookingId}
                </label>
              ))}
            </div>
          )}
        </div>

        <div className="w-full sm:w-[48%] lg:w-[47%]   ">
          <label className="font-medium   ">
            Blinking Time In Mins <span className="text-red-500">*</span>
          </label>
          <input
            className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            type="time"
            name="blinkTime"
            value={formData.blinkTime}
            onChange={handleChange}
          />
        </div>

        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={epcpTypeRef}
        >
          <label className="font-medium">
            EP/CP <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsEpcpTypeOpen(!isEpcpTypeOpen)}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.type.length > 0
                ? formData.type.join(", ")
                : "Select EP/CP Plan"}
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
                    checked={formData.type.includes(type)}
                    onChange={() => toggleEpcpType(type)}
                  />
                  {type}
                </label>
              ))}
            </div>
          )}
        </div>
        {/* <div className="w-full sm:w-[48%] lg:w-[47%]">
  <label className="font-medium">
    Booking Type <span className="text-red-500">*</span>
  </label>
  <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-left" name="bookingType" value={formData.bookingType}
  onChange={handleChange}>
    <option value="">Select Booking Type</option>
    {Array.isArray(fetchBookingTypeData) &&
      fetchBookingTypeData.map((bookingTypeItem, index) => (
        <option key={index} value={bookingTypeItem.bookingType}>
          {bookingTypeItem.bookingType}
        </option>
      ))}
  </select>
</div> */}
        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={bookingTypeRef}
        >
          <label className="font-medium">
            Booking Type <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsBookingTypeOpen(!isBookingTypeOpen)}
            className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.bookingType.length > 0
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
                    checked={formData.bookingType.includes(item.bookingType)}
                    onChange={() => toggleBookingType(item.bookingType)}
                  />
                  {item.bookingType}
                </label>
              ))}
            </div>
          )}
        </div>

        {/* <div className="w-full sm:w-[48%] lg:w-[47%]">
  <label className="font-medium">
    Payment Status <span className="text-red-500">*</span>
  </label>
  <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-left" name="paymentStatus" value={formData.paymentStatus}
  onChange={handleChange}>
    <option value="">Select</option>
    {Array.isArray(fetchpaymentStatusData) &&
      fetchpaymentStatusData.map((payment, index) => (
        <option key={index} value={payment.name}>
          {payment.name}
        </option>
      ))}
  </select>
</div> */}
        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={paymentstatusDropdownRef}
        >
          <label className="font-medium">
            Payment Status <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsPaymentstatusOpen(!isPaymentstatusOpen)}
            className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.paymentStatus.length > 0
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
                        checked={formData.paymentStatus.includes(value)}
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

        {/* <div className="w-full sm:w-[48%] lg:w-[47%]">
  <label className="font-medium">
    Payment Mode <span className="text-red-500">*</span>
  </label>
  <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-left" name="paymentMode" value={formData.paymentMode}
  onChange={handleChange}>
    <option value="">Select Payment Mode</option>
    {Array.isArray(fetchpaymentModeData) &&
      fetchpaymentModeData.map((payment, index) => (
        <option key={index} value={payment.name}>
          {payment.name}
        </option>
      ))}
  </select>
</div> */}
        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={paymentmodeDropdownRef}
        >
          <label className="font-medium">
            Payment Mode <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsPaymentmodeOpen(!isPaymentmodeOpen)}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.paymentMode.length > 0
                ? formData.paymentMode.join(", ")
                : "Select Payment Mode"}
            </span>
            <span className="text-gray-500 text-xs">
              {isPaymentmodeOpen ? <SlArrowUp /> : <IoIosArrowDown />}
            </span>
          </div>

          {isPaymentmodeOpen && (
            <div className=" text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-auto">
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
                        checked={formData.paymentMode.includes(value)}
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

        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={referenceRef}
        >
          <label className="font-medium">
            Reference <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsReferenceOpen(!isReferenceOpen)}
            className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.reference.length > 0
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
                fetchnewCompanyGetTypeData.data.map((referenceItem, index) => {
                  const value = referenceItem.optional;
                  return (
                    <label
                      key={index}
                      className="flex items-center p-2 text-sm hover:bg-gray-100"
                    >
                      <input
                        type="checkbox"
                        checked={formData.reference.includes(value)}
                        onChange={() => toggleReference(value)}
                        className="mr-2"
                      />
                      {value}
                    </label>
                  );
                })}
            </div>
          )}
        </div>

        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={nameDropdownRef}
        >
          <label className="font-medium">
            Name <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsNameOpen(!isNameOpen)}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.name.length > 0
                ? formData.name.join(", ")
                : "Select Name"}
            </span>
            <span className="text-gray-500 text-xs">
              {isNameOpen ? <SlArrowUp /> : <IoIosArrowDown />}
            </span>
          </div>

          {isNameOpen && (
            <div className="text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-64 overflow-y-auto">
              {Array.isArray(fetchnewCompanyGetTypeData?.data) &&
                fetchnewCompanyGetTypeData.data.map((option, index) => {
                  const value = option.optional;
                  return (
                    <label
                      key={index}
                      className="flex items-center p-2 text-sm hover:bg-gray-100"
                    >
                      <input
                        type="checkbox"
                        checked={formData.name.includes(value)}
                        onChange={() => toggleNameOption(value)}
                        className="mr-2"
                      />
                      {value}
                    </label>
                  );
                })}
            </div>
          )}
        </div>

        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={phoneDropdownRef}
        >
          <label className="font-medium">
            Phone Number <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsPhoneOpen(!isPhoneOpen)}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.phoneNumber.length > 0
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
                        checked={formData.phoneNumber.includes(value)}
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

        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
            Commission % <span className="text-red-500">*</span>
          </label>
          <input
            name="commissionPercentage"
            value={formData.commissionPercentage}
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
            Commission GST %<span className="text-red-500">*</span>
          </label>
          <input
            name="commissionGST"
            value={formData.commissionGST}
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
            TDS % <span className="text-red-500">*</span>
          </label>
          <input
            name="tds"
            value={formData.tds}
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
            TCS % <span className="text-red-500">*</span>
          </label>
          <input
            name="tcs"
            value={formData.tcs}
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
            Total Commission % <span className="text-red-500">*</span>
          </label>
          <input
            name="totalCommission"
            value={formData.totalCommission}
            readOnly
            className="text-black w-full bg-gray-100 border border-gray-300 rounded px-3 py-2 text-sm"
          />
        </div>
        <div className="w-full sm:w-[48%] lg:w-[47%] relative">
          <label className="font-medium">
            Guest Photo <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="guestPhotoUrl"
            value={formData.guestPhotoUrl}
            onChange={handleChange}
          >
            <option value="Select Guest Photo">Select Guest Photo</option>
            <option value="MANDATORY">MANDATORY </option>
            <option value="OPTIONAL">OPTIONAL </option>
            <option value="HIDDEN">HIDDEN </option>
          </select>

          {/* Dropdown Container */}
          {/* <div
      onClick={() => setIsDropdownOpen(!isDropdownOpen)} // Toggle dropdown visibility
      className="w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
    >
      <span>
        {formData.guestPhotoUrl.length > 0
          ? formData.guestPhotoUrl.join(", ")
          : "Select Guest Photo"}
      </span>
      <span className="text-gray-500 text-xs">{isDropdownOpen ? <SlArrowUp /> : <IoIosArrowDown />}</span>
    </div> */}

          {/* Dropdown with checkboxes */}
          {isDropdownOpen && (
            <div className="absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-60 overflow-auto">
              {guestPhotoOptions.map((option, index) => (
                <label
                  key={index}
                  className="flex items-center p-2 text-sm hover:bg-gray-100"
                >
                  <input
                    type="checkbox"
                    checked={formData.guestPhotoUrl.includes(option)}
                    onChange={() => toggleGuestPhotoOption(option)}
                    className="mr-2"
                  />
                  {option}
                </label>
              ))}
            </div>
          )}
        </div>
        <div className="w-full sm:w-[48%] lg:w-[47%]   ">
          <label className="font-medium   ">
            Id Card A side <span className="text-red-500">*</span>
          </label>
          <select
            className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="idCardPhotoUrlA"
            value={formData.idCardPhotoUrlA}
            onChange={handleChange}
          >
            <option value="Select Id Card Side">Select Id Card A Side</option>
            <option value="Yes">Yes </option>
            <option value="No">No </option>
          </select>
        </div>
        <div className="w-full sm:w-[48%] lg:w-[47%]   ">
          <label className="font-medium   ">
            Id Card B side <span className="text-red-500">*</span>
          </label>
          <select
            className=" text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="idCardPhotoUrlB"
            value={formData.idCardPhotoUrlB}
            onChange={handleChange}
          >
            <option value="Select Id Card Side">Select Id Card B Side</option>
            <option value="Yes">Yes </option>
            <option value="No">No </option>
          </select>
        </div>
        {/* <div className   ="w-full sm:w-[48%] lg:w-[47%]   ">  
            <label className   ="font-medium   ">  
             ID Proof <span className="text-red-500">*</span>
            </label >
            <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm text-left" name="idProofType" value={formData.idProofType}
  onChange={handleChange}>
    <option value="">Select ID Proof</option>
    {Array.isArray(fetchIdProofData) &&
      fetchIdProofData.length > 0 &&
      fetchIdProofData.map((idProofItem, index) => (
        <option key={index} value={idProofItem.formfield}>
          {idProofItem.idProofType}
        </option>
      ))}
  </select>
          </div > */}

        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={idDropdownRef}
        >
          <label className="font-medium">
            ID Proof <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsIdOpen(!isIdOpen)}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.idProofType.length > 0
                ? formData.idProofType.join(", ")
                : "Select Id proof Name"}
            </span>
            <span className="text-gray-500 text-xs">
              {isIdOpen ? <SlArrowUp /> : <IoIosArrowDown />}
            </span>
          </div>

          {isIdOpen && (
            <div className="text-black absolute z-10 mt-1 w-full border border-gray-300 bg-white rounded shadow max-h-64 overflow-y-auto">
              {Array.isArray(fetchIdProofData) &&
                fetchIdProofData.map((optio, index) => {
                  const value = optio.idProofType;
                  return (
                    <label
                      key={index}
                      className="flex items-center p-2 text-sm hover:bg-gray-100"
                    >
                      <input
                        type="checkbox"
                        checked={formData.idProofType.includes(value)}
                        onChange={() => toggleIdOption1(value)}
                        className="mr-2"
                      />
                      {value}
                    </label>
                  );
                })}
            </div>
          )}
        </div>

        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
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

        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
            No. of Adults <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
            name="adults"
            value={formData.adults}
            onChange={handleChange}
          >
            <option value="">Select Adults</option>
            {Array.isArray(fetchpersonData) &&
              fetchpersonData.map((person, index) => (
                <option key={index} value={person.value}>
                  {person.audults}
                </option>
              ))}
          </select>
        </div>
        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
            No. of Childs <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
            name="childs"
            value={formData.childs}
            onChange={handleChange}
          >
            <option value="">Select Childs</option>
            {Array.isArray(fetchpersonData) &&
              fetchpersonData.map((person, index) => (
                <option key={index} value={person.value}>
                  {person.child}
                </option>
              ))}
          </select>
        </div>

        {/* new one */}
        <div className="w-full sm:w-[48%] lg:w-[47%]">
          <label className="font-medium">
            Booking ID Format
            <span className="text-sm text-gray-500">(optional)</span>
          </label>
          <input
            name="bookingIdFormat"
            value={formData.bookingIdFormat}
            onChange={handleChange}
            placeholder="Eg: Walkin"
            className="w-full text-black border border-gray-300 rounded px-3 py-2 text-sm"
          />
        </div>
        {/* <div className   ="w-full sm:w-[48%] lg:w-[47%]   ">
            <label className="font-medium   ">
            Guest Name   <span   className="text-red-500">*</span   >
            </label >
            <input className="w-full border border-gray-300 rounded px-3 py-2 text-sm" placeholder="Eg: Treebo" name="companyName" value={formData.companyName}
  onChange={handleChange}
 />
          </div > */}
        {/* <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={iduploadDropdownRef}
        >
          <label className="font-medium text-sm">
            Guest Name <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsIduploadOpen(!isIduploadOpen)}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.guestName.length > 0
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
                        checked={formData.guestName.includes(value)}
                        onChange={() => toggleIdNameOption1(value)}
                        className="mr-2"
                      />
                      {value}
                    </label>
                  );
                })}
            </div>
          )}
        </div> */}

        {/* <div className   ="w-full sm:w-[48%] lg:w-[47%]   ">
            <label className="font-medium   ">
            Remarks   <span   className="text-red-500">*</span   >
            </label >
            <input className="w-full border border-gray-300 rounded px-3 py-2 text-sm" placeholder="Eg: Treebo" name="companyName" value={formData.companyName}
  onChange={handleChange}
 />
          </div > */}
        <div
          className="w-full sm:w-[48%] lg:w-[47%] relative"
          ref={remarksDropdownRef}
        >
          <label className="font-medium">
            Remarks <span className="text-red-500">*</span>
          </label>

          <div
            onClick={() => setIsRemarksOpen(!isRemarksOpen)}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm bg-white cursor-pointer flex justify-between items-center"
          >
            <span>
              {formData.remarks?.length > 0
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
                        checked={formData.remarks.includes(value)}
                        onChange={() => toggleRemarksOption(value)}
                      />
                      {value}
                    </label>
                  );
                })}
            </div>
          )}
        </div>
        <div className="flex flex-wrap justify-evenly sm:justify-center gap-4 mt-6 w-full text-sm">
          <button
            onClick={handleDelete}
            // className="px-6 py-2 text-white rounded bg-[#D60077] effect-btn "
            className={`${
              iseditSaveDisabled
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#D60077] effect-btn"
            } px-6 py-2 rounded text-white`}
            hidden={iseditSaveDisabled}
          >
            Trash{" "}
          </button>          
          <button
            className="text-white bg-[#FF0000] px-6 py-2 rounded effect-btn "
            onClick={handleclose}
          >
            Close{" "}
          </button>
          <button
            // onClick={handleUpdate}
            onClick={handleUpdateClick}
            // className="px-6 py-2 rounded text-white bg-[#00C4DC] effect-btn "
            className={`${
              iseditSaveDisabled
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#00C4DC] effect-btn"
            } px-6 py-2 rounded text-white`}
            hidden={iseditSaveDisabled}
          >
            Update{" "}
          </button>
          <button
            // className="px-6 py-2 rounded text-white bg-[#F28096] effect-btn "
            className={`${
              isSaveDisabled
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#F28096] effect-btn"
            } px-2 rounded-sm text-[13px] py-2`}
            type="button"
            onClick={handleSave}
            hidden={isSaveDisabled}
          >
            Save{" "}
          </button>
        </div>
      </div>

      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="w-full sm:w-[79%] lg:w-[89.3%] h-[353px] overflow-x-auto overflow-y-auto">
          <table className="min-w-[4100px] border-separate border-spacing-y-2">
            <thead className="bg-[#1E2D2B] text-white text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
              <tr>
                <th className="w-[150px] text-center">
                  <input type="checkbox" className="mr-2" />
                  SL
                </th>
                <th className="w-[150px] text-center">Company Name</th>
                <th className="w-[150px] text-center">Booking ID Code</th>
                <th className="w-[150px] text-center">
                  Blinking <br /> Time
                </th>
                <th className="w-[150px] text-center">EP/CP</th>
                <th className="w-[150px] text-center">Booking Type</th>
                <th className="w-[150px] text-center">Payment Status</th>
                <th className="w-[150px] text-center">Payment Mode</th>
                <th className="w-[150px] text-center">Reference</th>
                <th className="w-[150px] text-center">Name</th>
                <th className="w-[150px] text-center">Phone No</th>
                <th className="w-[150px] text-center">Commission %</th>
                <th className="w-[150px] text-center">Commission GST</th>
                <th className="w-[150px] text-center">TDS</th>
                <th className="w-[150px] text-center">TCS</th>
                <th className="w-[150px] text-center">Total Commission</th>
                <th className="w-[150px] text-center">Guest Photo</th>
                <th className="w-[150px] text-center">Id Card A Side</th>
                <th className="w-[150px] text-center">Id Card B Side</th>
                <th className="w-[150px] text-center">ID Proof</th>
                <th className="w-[150px] text-center">Invoice NO</th>
                <th className="w-[150px] text-center">No of Adults</th>
                <th className="w-[150px] text-center">No of Childs</th>
                {/* <th className="w-[150px] text-center">ID Upload</th> */}
                <th className="w-[150px] text-center">Remarks</th>
                <th className="w-[150px] text-center">
                  Booking Id <br /> Formate
                </th>
                <th className="w-[150px] text-center">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white text-center text-[13.7px]">
              {Array.isArray(fetchnewCompanyTypeData) &&
                fetchnewCompanyTypeData.map((role, index) => (
                  <tr
                    key={index}
                    className="text-black shadow-md hover:bg-gray-100"
                  >
                    <td className="w-[150px] text-center">
                      <input type="checkbox" className="mr-2" /> {index + 1}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.companyName}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.bookingId?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">{role.blinkTime}</td>
                    <td className="w-[150px] text-center">
                      {role.type?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.bookingType?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.paymentStatus?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.paymentMode?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.reference?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.name?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.phoneNumber?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.commissionPercentage}%
                    </td>
                    <td className="w-[150px] text-center">
                      {role.commissionGST}
                    </td>
                    <td className="w-[150px] text-center">{role.tds}</td>
                    <td className="w-[150px] text-center">{role.tcs}</td>
                    <td className="w-[150px] text-center">
                      {(
                        Number(role.tcs || 0) +
                        Number(role.tds || 0) +
                        Number(role.commissionGST || 0) +
                        Number(role.commissionPercentage || 0)
                      ).toFixed(2)}
                      %
                    </td>
                    <td className="w-[150px] text-center">
                      {role.guestPhotoUrl}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.idCardPhotoUrlA}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.idCardPhotoUrlB}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.idProofType?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.invoiceNumber}
                    </td>
                    <td className="w-[150px] text-center">{role.adults}</td>
                    <td className="w-[150px] text-center">{role.childs}</td>
                    {/* <td className="w-[150px] text-center">{role.guestName}</td> */}
                    <td className="w-[150px] text-center">
                      {role.remarks?.join(", ")}
                    </td>
                    <td className="w-[150px] text-center">
                      {role.bookingIdFormat}
                    </td>
                    <td className="w-[150px] text-center">
                      <div className="flex justify-center gap-4 items-center">
                        <MdEdit
                          onClick={() => {
                            setFormData({
                              companyName: role.companyName,
                              bookingId: role.bookingId,
                              blinkTime: role.blinkTime,
                              type: role.type,
                              idCardPhotoUrlA: role.idCardPhotoUrlA,
                              idCardPhotoUrlB: role.idCardPhotoUrlB,
                              bookingType: role.bookingType,
                              paymentStatus: role.paymentStatus,
                              paymentMode: role.paymentMode,
                              reference: role.reference,
                              name: role.name,
                              phoneNumber: role.phoneNumber,
                              commissionPercentage: role.commissionPercentage,
                              commissionGST: role.commissionGST,
                              tds: role.tds,
                              tcs: role.tcs,
                              totalCommission: role.totalCommission,
                              guestPhotoUrl: role.guestPhotoUrl,
                              idProofType: role.idProofType,
                              invoiceNumber: role.invoiceNumber,
                              adults: role.adults,
                              childs: role.childs,
                              remarks: role.remarks,
                              guestName: role.guestName,
                              bookingIdFormat: role.bookingIdFormat,
                            });
                            setUpdatingMode({
                              isUpdatingModeOn: true,
                              newcompanyTypeData: role,
                            });
                            setIsEditSaveDisabled(false);
                            setIsSaveDisabled(true);
                            customScrollToTop(newCompanyContainerRef);                            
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
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
