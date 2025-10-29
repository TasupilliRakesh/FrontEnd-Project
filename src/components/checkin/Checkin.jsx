import React, { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBookingType } from "../../redux/reducers/bookingIdTypeSlice";
import { fetchIdProof } from "../../redux/reducers/RoomFacilitiesReducers/idProofSlice";
import { fetchState } from "../../redux/reducers/RoomFacilitiesReducers/stateSlice";
import { fetchCity } from "../../redux/reducers/RoomFacilitiesReducers/citySlice";
import { fetchVisitingType } from "../../redux/reducers/RoomFacilitiesReducers/visitingpurposeTypeSlice";
import {
  postCheckinType,
  resetCheckinReducers,
} from "../../redux/reducers/checkinTypeSlice";
import statusCodes from "../../utils/statusCodes";
import { CiSearch } from "react-icons/ci";
import { fetchBlinkingTimeType } from "../../redux/reducers/RoomFacilitiesReducers/blinkingtimeTypeSlice";
import { useLocation } from "react-router-dom";
import "./Checkin.css";
import { fetchCheckinType } from "../../redux/reducers/checkinTypeSlice";
import { fetchCheckindateType } from "../../redux/reducers/checkindateTypeSlice";

// import { useLocation } from "react-router-dom";
import { fetchCustomervisithistoryType } from "../../redux/reducers/customervisithistory";

import { fetchLatestnewcompanyType } from "../../redux/reducers/latestnewcompanyTypeSlice";
import { PERSON_STATUS } from "../../utils/constants";
import { fetchNewCompanyType } from "../../redux/reducers/newcompanyTypeSlice";
import { useNavigate } from "react-router-dom";
import { getPermissions } from "../../utils/permissions";
import { fetchGetallavailabilityroomsType } from "../../redux/reducers/getallavailabilityroomsTypeSlice";

const Checkin = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const [finding, setFinding] = useState(null);
  const roomNumberValue = location.state;
  const [noOfRoomsRequired, setNoOfRoomsRequired] = useState(1);
  const [finalFormDataToSubmit, setFinalFormDataToSubmit] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const { checkinPermissions } = getPermissions();
  const { fetchData } = useSelector(
    (state) => state.rootReducer.bookingIdTypeReducer
  );
  const { fetchBookingTypeData, bookingTypeDataFetchStatus } = fetchData;
  const {
    fetchGetallavailabiolityroomsTypeData,
    getallavailabiolityroomsTypeDataFetchStatus,
  } = useSelector(
    (states) =>
      states.rootReducer.getallavailabilityroomsgetTypeReducer.fetchData
  );

  // Fetch initial data
  useEffect(() => {
    getData7();
    getData2();
    getData3();
    getData4();
    getData5();
    getData6();
    // getData7();
  }, [dispatch]);

  // Data fetching functions
  const getData7 = () => dispatch(fetchGetallavailabilityroomsType());
  const getData2 = () => dispatch(fetchState());
  const getData3 = () => dispatch(fetchCity());
  const getData4 = () => dispatch(fetchIdProof());
  const getData5 = () => dispatch(fetchVisitingType());
  const getData6 = () => dispatch(fetchBlinkingTimeType());

  useEffect(() => {
    dispatch(fetchLatestnewcompanyType());
  }, [dispatch]);

  const { fetchData: fetchData7 } = useSelector(
    (states) => states.rootReducer.latestnewcompanyTypeReducer
  );

  const { fetchLatestnewcompanyTypeData: newCompanyData } = fetchData7;

  useEffect(() => {
    dispatch(fetchNewCompanyType());
  }, [dispatch]);
  const { fetchData: fetchData8 } = useSelector(
    (state) => state.rootReducer.newcompanyTypeReducer
  );
  const { fetchnewCompanyTypeData: newCompanyData1 } = fetchData8;

  const { postData: postData8 } = useSelector(
    (state) => state.rootReducer.checkinTypeReducer
  );
  const { postcheckinTypeData, checkinTypeDataPostStatus } = postData8;

  // Form state
  const [form, setForm] = useState({
    roomNumber: [roomNumberValue],
    bookingID: "",
    guestName: "",
    idProofType: "",
    companyName: "",
    idProofNumber: "",
    phoneNumber: "",
    state: "",
    roomType: "",
    cityName: "",
    noOfPersons: "",
    address: "",
    child: "",
    visitingPurpose: "",
    reference: "",
    remark: "",
    citizenship: "Indian",
    countryName: "Indian",
    scannerAFile: null,
    scannerBFile: null,
    idPhotoFile: null,
  });
  const handleRowClick = (roleData) => {
    let guestPhotoUrl = null;
    let scannerAUrl = null;
    let scannerBUrl = null;

    const roomNo = Array.isArray(roleData.roomNumber)
      ? roleData.roomNumber[0]
      : null;

    // ✅ Guest Photo
    try {
      const guestJson = JSON.parse(roleData.guestPhotsJson || "{}");
      if (
        roomNo &&
        Array.isArray(guestJson[roomNo]) &&
        guestJson[roomNo].length > 0
      ) {
        guestPhotoUrl = guestJson[roomNo][0];
      }
    } catch (err) {
      // console.error("Error parsing guestPhotsJson:", err);
    }

    // ✅ Scanner A
    try {
      const scannerAJson = JSON.parse(roleData.idProofImagesJson || "{}");
      if (
        roomNo &&
        Array.isArray(scannerAJson[roomNo]) &&
        scannerAJson[roomNo].length > 0
      ) {
        scannerAUrl = scannerAJson[roomNo][0];
      }
    } catch (err) {
      // console.error("Error parsing idProofImagesJson:", err);
    }

    // ✅ Scanner B
    try {
      const scannerBJson = JSON.parse(roleData.imagesJson || "{}");
      if (
        roomNo &&
        Array.isArray(scannerBJson[roomNo]) &&
        scannerBJson[roomNo].length > 0
      ) {
        scannerBUrl = scannerBJson[roomNo][0];
      }
    } catch (err) {
      // console.error("Error parsing imagesJson:", err);
    }
    setForm((prev) => ({
      // roomNumber: roleData.reservationRoomNos || []
      ...prev,
      bookingID: roleData.bookingId || "",
      guestName: roleData.guestName || "",
      idProofType: roleData.idProofType || "",
      companyName: roleData.companyName || "",
      idProofNumber: roleData.idProofNumber || "",
      phoneNumber: roleData.phone || "",
      state: roleData.state || "",
      roomType: roleData.roomType || "",
      cityName: roleData.cityName || "",
      noOfPersons: roleData.noOfPersons || "0",
      address: roleData.address || "",
      child: roleData.child || "0",
      visitingPurpose: roleData.visitingPurpose || "",
      reference: roleData.reference || "",
      remark: roleData.remark || "",
      // remark: roleData.remarks || "",
      // phoneNumber: roleData.phoneNumber || "",
      // scannerAFile: roleData.idProofImagesJson || "",
      scannerAFile: scannerAUrl || null,
      // scannerBFile: roleData.imagesJson || "",
      scannerBFile: scannerBUrl || null,
      // idPhotoFile: roleData.guestPhotsJson || "",
      idPhotoFile: guestPhotoUrl || null,
    }));
    setNoOfRoomsRequired(roleData.noOfRooms);
    setNoOfPendingRooms(roleData.noOfRooms - 1);
    setCapturedPhoto(guestPhotoUrl);
    setCapturedPhoto1(scannerAUrl);
    setCapturedPhoto2(scannerBUrl);

    if (Array.isArray(newCompanyData1)) {
      const match = newCompanyData1.find(
        (item) => item.companyName === roleData.companyName
        // &&
        // item.bookingType.includes(roleData.bookingType)
      );
      setFinding(match || null);
    }
  };
  const handleAddRoomNumber = (roomNumber) => {
    if (form.roomNumber.includes(roomNumber)) {
      setForm((prev) => ({
        ...prev,
        roomNumber: prev.roomNumber.filter((item) => item !== roomNumber),
      }));
      setNoOfPendingRooms((prev) => prev + 1);
    } else if (noOfPendingRooms !== 0) {
      setNoOfPendingRooms((prev) => prev - 1);
      setForm((prev) => ({
        ...prev,
        roomNumber: [...prev.roomNumber, roomNumber],
      }));
    }
  };

  // useEffect(() => {
  //   console.log("fcm", fetchBookingTypeData, bookingTypeDataFetchStatus);
  //   if (bookingTypeDataFetchStatus === statusCodes.SUCCESS) {
  //     setForm((prev) => ({
  //       ...prev,
  //       companyName: fetchBookingTypeData.companyName,
  //       roomNumber: (fetchBookingTypeData.reservationRoomNos || []).map(Number),
  //       guestName: fetchBookingTypeData.guestName,
  //       phoneNumber: fetchBookingTypeData.phone,
  //       remark: fetchBookingTypeData.remark,
  //       reference: fetchBookingTypeData.reference,
  //       roomType: fetchBookingTypeData.roomType,
  //     }));
  //   }
  // }, [bookingTypeDataFetchStatus]);

  // Handle form changes
  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setForm((prev) => ({ ...prev, [name]: value }));

  //   if (name === "bookingID" && value !== "") {
  //     dispatch(fetchBookingType(value));
  //   }
  // };
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "roomNumber") {
      const roomArray = value.split(",").map((room) => room.trim());
      setForm((prev) => ({ ...prev, [name]: roomArray }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));

      if (name === "bookingID" && value !== "") {
        dispatch(fetchBookingType(value));
      }
    }
  };

  // Camera and photo handling for ID Photo
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const [capturedPhoto, setCapturedPhoto] = useState(null);
  const [showVideo, setShowVideo] = useState(false);
  const [idPhotoFile, setIdPhotoFile] = useState(null);

  const startCamera = async () => {
    setShowVideo(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      // console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
    }
  };

  const takePhoto = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext("2d").drawImage(video, 0, 0);

      // Convert canvas to Blob
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], "id-photo.png", { type: "image/png" });
          setIdPhotoFile(file);

          // Also set the data URL for preview
          const imageData = canvas.toDataURL("image/png");
          setCapturedPhoto(imageData);
        }
      }, "image/png");
    }

    // Stop camera
    if (video && video.srcObject) {
      video.srcObject.getTracks().forEach((track) => track.stop());
    }
    setShowVideo(false);
  };
  const deleteCapturedPhoto = () => {
    setCapturedPhoto(null);
    setIdPhotoFile(null);
  };

  // Camera and photo handling for Scanner A
  const videoRef1 = useRef(null);
  const canvasRef1 = useRef(null);
  const [capturedPhoto1, setCapturedPhoto1] = useState(null);
  const [showVideo1, setShowVideo1] = useState(false);
  const [scannerAFile, setScannerAFile] = useState(null);

  const startCamera1 = async () => {
    setShowVideo1(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef1.current) {
        videoRef1.current.srcObject = stream;
      }
    } catch (err) {
      // console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
    }
  };

  const takePhoto1 = () => {
    const video = videoRef1.current;
    const canvas = canvasRef1.current;

    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext("2d").drawImage(video, 0, 0);

      // Convert canvas to Blob
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], "scanner-a.png", { type: "image/png" });
          setScannerAFile(file);

          // Also set the data URL for preview
          const imageData = canvas.toDataURL("image/png");
          setCapturedPhoto1(imageData);
        }
      }, "image/png");
    }

    // Stop camera
    if (video && video.srcObject) {
      video.srcObject.getTracks().forEach((track) => track.stop());
    }
    setShowVideo1(false);
  };
  const deleteCapturedPhoto1 = () => {
    setCapturedPhoto1(null);
    setScannerAFile(null);
  };

  // Camera and photo handling for Scanner B
  const videoRef2 = useRef(null);
  const canvasRef2 = useRef(null);
  const [capturedPhoto2, setCapturedPhoto2] = useState(null);
  const [showVideo2, setShowVideo2] = useState(false);
  const [scannerBFile, setScannerBFile] = useState(null);

  const startCamera2 = async () => {
    setShowVideo2(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (videoRef2.current) {
        videoRef2.current.srcObject = stream;
      }
    } catch (err) {
      // console.error("Error accessing camera:", err);
      alert("Could not access camera. Please check permissions.");
    }
  };

  const takePhoto2 = () => {
    const video = videoRef2.current;
    const canvas = canvasRef2.current;

    if (video && canvas) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      canvas.getContext("2d").drawImage(video, 0, 0);

      // Convert canvas to Blob
      canvas.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], "scanner-b.png", { type: "image/png" });
          setScannerBFile(file);

          // Also set the data URL for preview
          const imageData = canvas.toDataURL("image/png");
          setCapturedPhoto2(imageData);
        }
      }, "image/png");
    }

    // Stop camera
    if (video && video.srcObject) {
      video.srcObject.getTracks().forEach((track) => track.stop());
    }
    setShowVideo2(false);
  };
  const deleteCapturedPhoto2 = () => {
    setCapturedPhoto2(null);
    setScannerBFile(null);
  };

  // Handle file upload from input
  const handleFileUpload = (e, setImage, setFile) => {
    const file = e.target.files[0];
    if (file) {
      setFile(file);

      // Create preview
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  // Search panel state
  const [showAddRoom, setShowAddRoom] = useState(false);
  const [noOfPendingRooms, setNoOfPendingRooms] = useState(4);
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const [showSearchPanel1, setShowSearchPanel1] = useState(false);
  const { fetchData: fetchData6 } = useSelector(
    (state) => state.rootReducer.blinkingtimeTypeReducer
  );
  const { fetchBlinkingTimeTypeData } = fetchData6;

  const handleclose = () => {
    navigate("/dashboardCalender");
  };

  // Handle check-in submission
  const handleCheckIn = () => {
    if (noOfPendingRooms > 0) {
      alert(
        `${noOfPendingRooms} ${
          noOfPendingRooms > 1 ? "rooms" : "room"
        } needs to be selected to checkin!`
      );
      return;
    }
    const requiredFields = [
      "roomNumber",
      "bookingID",
      // "guestName",
      // "idProofType",
      "companyName",
      // "idProofNumber",
      // "phoneNumber",
      "state",
      "roomType",
      "cityName",
      "noOfPersons",
      "address",
      "child",
      // "visitingPurpose",
      "citizenship",
      "countryName",
      // "reference",
      // "remark",
    ];
    //   const isIdProofRequired =
    //   typeof finding?.idCardPhotoUrlA === "string" &&
    //   finding.idCardPhotoUrlA.toLowerCase() !== "no";

    // if (isIdProofRequired) {
    //   requiredFields.push("idProofType", "idProofNumber");
    // }
    const isIdProofTypeRequired =
      typeof finding?.idCardPhotoUrlA === "string" &&
      finding.idCardPhotoUrlA.toLowerCase() !== "no";

    const isIdProofNumberRequired =
      typeof finding?.idCardPhotoUrlA === "string" &&
      finding.idCardPhotoUrlA.toLowerCase() !== "no";

    if (isIdProofTypeRequired) {
      requiredFields.push("idProofType");
    }

    if (isIdProofNumberRequired) {
      requiredFields.push("idProofNumber");
    }
    const isPhoneHidden =
      Array.isArray(finding?.phoneNumber) &&
      finding.phoneNumber[0]?.trim().toLowerCase() === "hidden";

    if (!isPhoneHidden) {
      requiredFields.push("phoneNumber");
    }

    const isReferenceHidden =
      Array.isArray(finding?.reference) &&
      finding.reference[0]?.trim().toLowerCase() === "hidden";

    if (!isReferenceHidden) {
      requiredFields.push("reference");
    }
    const isRemarkHidden =
      Array.isArray(finding?.remarks) &&
      finding.remarks[0]?.trim().toLowerCase() === "hidden";
    if (!isRemarkHidden) {
      requiredFields.push("remark");
    }
    const isGuestHidden =
      Array.isArray(finding?.guestName) &&
      finding.remarks[0]?.trim().toLowerCase() === "hidden";
    if (!isGuestHidden) {
      requiredFields.push("guestName");
    }

    const emptyFields = requiredFields.filter((field) => {
      const val = form[field];
      return (
        val == null ||
        (typeof val === "string" && val.trim() === "") ||
        (Array.isArray(val) && val.length === 0)
      );
    });

    // Image checks
    const missingPhotos = [];
    if (finding?.idCardPhotoUrlA?.toLowerCase() === "yes" && !scannerAFile) {
      missingPhotos.push("Scanner A");
    }
    if (finding?.idCardPhotoUrlB?.toLowerCase() === "yes" && !scannerBFile) {
      missingPhotos.push("Scanner B");
    }
    if (finding?.guestPhotoUrl?.toLowerCase() === "mandatory" && !idPhotoFile) {
      missingPhotos.push("Id Photo");
    }
    // if (!idPhotoFile) missingPhotos.push("Id Photo");
    // if (!scannerAFile) missingPhotos.push("Scanner A");
    // if (!scannerBFile) missingPhotos.push("Scanner B");

    // Final validation
    if (emptyFields.length > 0 || missingPhotos.length > 0) {
      const missingMessage =
        (emptyFields.length > 0 ? `Fields: ${emptyFields.join(", ")}` : "") +
        (emptyFields.length > 0 && missingPhotos.length > 0 ? " & " : "") +
        (missingPhotos.length > 0 ? `Photos: ${missingPhotos.join(", ")}` : "");
      alert(`Please fill in all required inputs:\n${missingMessage}`);
      return;
    }

    // Prepare form data
    const alteredForm = {
      ...form,
      phoneNumber: form.phoneNumber === "" ? "" : Number(form.phoneNumber),
      noOfPersons: Number(form.noOfPersons),
      child: Number(form.child),
      roomNumber: form.roomNumber.map(Number),
    };

    const finalFormData = new FormData();
    finalFormData.append("checkIn", JSON.stringify(alteredForm));

    // Append files if they exist
    if (scannerAFile) finalFormData.append("images", scannerAFile);
    if (idPhotoFile) finalFormData.append("guestPhotos", idPhotoFile);
    if (scannerBFile) finalFormData.append("idProofImages", scannerBFile);

    const finalJSON = {
      bookingID: alteredForm.bookingID,
      formData: finalFormData,
    };

    // if (!window.confirm("Are you sure you want to save this record?")) return;
    // dispatch(postCheckinType(finalJSON));
    setFinalFormDataToSubmit(finalJSON);
    setShowConfirmModal(true);

    // Reset form after submission
    // setForm({
    //   roomNumber: [],
    //   bookingID: "",
    //   guestName: "",
    //   idProofType: "",
    //   companyName: "",
    //   idProofNumber: "",
    //   phoneNumber: "",
    //   state: "",
    //   roomType: "",
    //   cityName: "",
    //   noOfPersons: "",
    //   address: "",
    //   child: "",
    //   visitingPurpose: "",
    //   reference: "",
    //   remark: "",
    //   citizenship: "",
    //   countryName: "",
    // });

    // Reset photos
    // setCapturedPhoto(null);
    // setCapturedPhoto1(null);
    // setCapturedPhoto2(null);
    // setIdPhotoFile(null);
    // setScannerAFile(null);
    // setScannerBFile(null);
  };

  const handleConfirmSubmit = () => {
    if (finalFormDataToSubmit) {
      // console.log('cin', finalFormDataToSubmit);
      dispatch(postCheckinType(finalFormDataToSubmit));
      setShowConfirmModal(false);
      setFinalFormDataToSubmit(null);
      setForm({
        roomNumber: [],
        bookingID: "",
        guestName: "",
        idProofType: "",
        companyName: "",
        idProofNumber: "",
        phoneNumber: "",
        state: "",
        roomType: "",
        cityName: "",
        noOfPersons: "",
        address: "",
        child: "",
        visitingPurpose: "",
        reference: "",
        remark: "",
        citizenship: "",
        countryName: "",
      });
      setCapturedPhoto(null);
      setCapturedPhoto1(null);
      setCapturedPhoto2(null);
      setIdPhotoFile(null);
      setScannerAFile(null);
      setScannerBFile(null);
    }
  };

  useEffect(() => {
    if (checkinTypeDataPostStatus === statusCodes.ERROR) {
      alert(postcheckinTypeData);
    } else if (checkinTypeDataPostStatus === statusCodes.SUCCESS) {
      // alert("Data posted Successfully!");
      setShowSuccessModal(true);
    }
  }, [checkinTypeDataPostStatus]);
  useEffect(() => {
    return () => {
      // console.log('resetting all the reducers')
      dispatch(resetCheckinReducers());
    };
  }, []);

  // Data from redux
  const { fetchData: fetchData4 } = useSelector(
    (state) => state.rootReducer.idProofReducer
  );
  const { fetchIdProofData } = fetchData4;

  const { fetchData: fetchData2 } = useSelector(
    (state) => state.rootReducer.stateReducer
  );
  const { fetchStateData } = fetchData2;

  const { fetchData: fetchData3 } = useSelector(
    (state) => state.rootReducer.cityReducer
  );
  const { fetchCityData } = fetchData3;

  const { fetchData: fetchData5 } = useSelector(
    (state) => state.rootReducer.visitingpurposeTypeReducer
  );
  const { fetchVistingTypeData } = fetchData5;

  //checkin start
  const { fetchData: fetchData9 } = useSelector(
    (state) => state.rootReducer.checkinTypeReducer
  );
  const { fetchcheckinTypeData, checkinTypeDataFetchStatus } = fetchData9;
  useEffect(() => {
    getData1();
  }, [dispatch]);

  const getData1 = () => {
    dispatch(fetchCheckinType());
  };

  //checkin end
  //filtered the guest name data based on the date start
  const [searchDate, setSearchDate] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [isFilterApplied, setIsFilterApplied] = useState(false);
  // const handleDateFilter = () => {
  //   const formattedSearchDate = searchDate.split("T")[0];
  //   const filtered = fetchcheckinTypeData.data.filter((entry) => {
  //     const entryDate = entry.checkInDate?.split("T")[0];
  //     return entryDate === formattedSearchDate;
  //   });
  //   setFilteredData(filtered);
  //   setIsFilterApplied(true);
  // };
  //filtered the guest name data based on the date end

  //checkindate start
  const { fetchData: fetchData10 } = useSelector(
    (state) => state.rootReducer.checkindateTypeReducer
  );
  const { fetchcheckindateTypeData, checkindateTypeDatadateFetchStatus } =
    fetchData10;
  useEffect(() => {
    getData10();
  }, [dispatch]);

  const getData10 = () => {
    dispatch(fetchCheckindateType());
  };
  const handleSearchClick1 = () => {
    setShowSearchPanel1(true);
  };
  const handleSearchClick = () => {
    // Get today’s date in YYYY-MM-DD format
    const today = new Date().toISOString().split("T")[0];

    // Create the JSON payload
    const finalJSON1 = {
      date: today,
      // add other required fields if needed
    };

    // Dispatch the action
    dispatch(fetchCheckindateType(finalJSON1));

    // Open the search panel
    setShowSearchPanel(true);
  };

  //checkindate end

  //phone history data based on the customer visit history start
  // Selector
  const {
    // phoneHistoryData,
    idProofHistoryData,
    countryHistoryData,
    customervisithistoryTypeDataFetchStatus,
  } = useSelector((state) => state.rootReducer.customervisithistoryTypeReducer);
  // ID Proof Number Debounce
  useEffect(() => {
    const delayDebounce1 = setTimeout(() => {
      if (form.idProofNumber) {
        dispatch(
          fetchCustomervisithistoryType({ idProofNumber: form.idProofNumber })
        );
      }
    }, 400);

    return () => clearTimeout(delayDebounce1);
  }, [form.idProofNumber, dispatch]);

  //phone history data based on the customer visit history end
  return (
    <div
      id="checkIn"
      className="w-[80%] 2xl:w-[50%] 3xl:w-[37%] mx-auto p-2 md:p-6 bg-[#252525] text-white"
    >
      <h1 className="text-[15px] sm:text-xl lg:text-2xl font-bold text-center mb-6">
        Check-In <span className="text-red-500">Page </span>
      </h1>
      {showConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full text-center">
            <h2 className="text-xl font-semibold mb-4">Confirm Submission</h2>
            <p className="mb-6 text-black">
              Are you sure you want to save this record?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                onClick={handleConfirmSubmit}
              >
                Yes
              </button>
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                onClick={() => {
                  setShowConfirmModal(false);
                  setFinalFormDataToSubmit(null);
                }}
              >
                No
              </button>
            </div>
          </div>
        </div>
      )}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full text-center">
            <h2 className="text-xl font-semibold mb-4 text-black-600">
              Success
            </h2>
            <p className="mb-6 text-black">Data posted Successfully!</p>
            <button
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
              onClick={() => setShowSuccessModal(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}

      <div className="flex w-full lg:w-[80%] m-auto flex-wrap gap-4 p-2 md:p-4 justify-evenly md:justify-between">
        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            Room Number <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center justify-between">
            <input
              type="text"
              className="text-white border bg-[#252525] rounded h-[23px] sm:h-[25px] w-[57px] ml-2 px-1 py-2 text-sm"
              name="roomNumber"
              value={
                Array.isArray(form.roomNumber) ? form.roomNumber.join(", ") : ""
              }
              onChange={handleChange}
            />
            {noOfRoomsRequired > 1 && (
              <button
                className="text-white bg-red-500 text-xs p-1 rounded-sm"
                onClick={() => setShowAddRoom(true)}
              >
                {noOfPendingRooms !== 0 ? "Add Room" : "Edit Room"}
              </button>
            )}
          </div>
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px] ">
          <label className="font-medium text-[11px] sm:text-sm">
            Booking ID <span className="text-red-500">*</span>
          </label>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="bookingID"
            value={form.bookingID}
            onChange={handleChange}
            readOnly
          >
            {/* <option value="">Select Booking ID</option>
            {reservedBookingItem && (
              <option value={reservedBookingItem.bookingId}>
                {reservedBookingItem.bookingId}
              </option>
            )}
            {form.bookingID && (
      <option value={form.bookingID}>{form.bookingID}</option>
    )}
            <option value="HINL00106">HINL00106</option>
            <option value="HMG101">HMG101</option> */}
          </input>
        </div>
        {showAddRoom && (
          <div className="p-4 bg-white w-full flex flex-col gap-4 items-center">
            <div className="flex justify-between w-full mb-4">
              <h2 className="text-xl font-bold text-black">Add Room Number</h2>
              <button
                onClick={() => {
                  setShowAddRoom(false);
                }}
                className="text-white bg-red-500 px-3 py-1 rounded text-sm"
              >
                Close
              </button>
            </div>
            <div className="p-4 w-full flex flex-col gap-4 items-center">
              <div className="w-full sm:w-[79%] lg:w-[95.3%] h-[353px] overflow-y-auto overflow-x-auto">
                <table className="w-full border-separate border-spacing-y-2">
                  <thead className="border-2 border-red-500">
                    <tr
                      className="bg-[#1E2D2B] h-[70px] text-white shrink-0
  text-center border-spacing-x-11 text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      <th className="mr-5">
                        <div className="flex items-center justify-center gap-3">
                          <input type="checkbox" />
                          SL
                        </div>
                      </th>
                      <th className="mr-5">Room Number</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white text-center text-[13.7px]">
                    {fetchGetallavailabiolityroomsTypeData &&
                      Array.isArray(fetchGetallavailabiolityroomsTypeData) &&
                      fetchGetallavailabiolityroomsTypeData.map(
                        (item, index) => (
                          <tr
                            key={index}
                            onClick={() => handleAddRoomNumber(item.roomNumber)}
                            className={`text-black shadow-md shrink-0
                          text-center border-spacing-x-11 h-[70px] cursor-pointer  ${
                            form.roomNumber.includes(item.roomNumber)
                              ? "bg-gray-400"
                              : "hover:bg-gray-100"
                          }`}
                          >
                            <td className="text-center mr-5">
                              <div className="flex items-center justify-center gap-3">
                                <input type="checkbox" /> {index + 1}
                              </div>
                            </td>
                            <td className={`mr-5 `}>{item.roomNumber}</td>
                          </tr>
                        )
                      )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <div className="flex justify-between">
            <label className="font-medium text-[11px] sm:text-sm">
              Guest Name <span className="text-red-500">*</span>
            </label>
            <button
              type="button"
              onClick={handleSearchClick}
              className="text-[11px] sm:text-sm text-red-500"
            >
              Search
            </button>
          </div>
          <input
            // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
              Array.isArray(finding?.guestName) &&
              finding.guestName[0]?.trim().toLowerCase() === "hidden"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-white"
            }`}
            name="guestName"
            value={form.guestName}
            onChange={handleChange}
            disabled={
              Array.isArray(finding?.guestName) &&
              finding.guestName[0]?.trim().toLowerCase() === "hidden"
            }
          />
        </div>

        {showSearchPanel && (
          <div className="p-4 bg-white w-full flex flex-col gap-4 items-center">
            <div className="flex justify-between w-full mb-4">
              <h2 className="text-xl font-bold text-black">
                Select Guest Name
              </h2>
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
            <div className="p-4 w-full flex flex-col gap-4 items-center">
              <div className="w-full sm:w-[79%] lg:w-[95.3%] h-[353px] overflow-y-auto overflow-x-auto">
                <table className="min-w-[3800px] border-separate border-spacing-y-2">
                  <thead className="border-2 border-red-500">
                    <tr
                      className="bg-[#1E2D2B] h-[70px] text-white shrink-0
  text-center border-spacing-x-11 text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      <th className="mr-5">
                        <div className="flex items-center justify-center gap-3">
                          <input type="checkbox" />
                          SL
                        </div>
                      </th>
                      <th className="mr-5">Guest Name</th>
                      {/* <th className="mr-5">Room Number</th> */}
                      <th className="mr-5">Phone Number</th>
                      <th className="mr-5">Gross Amount</th>
                      <th className="mr-5">Advance Amount</th>
                      <th className="mr-5">Payment Status</th>
                      <th className="mr-5">No. Of Rooms</th>
                      <th className="mr-5">Address</th>
                      <th className="mr-5">
                        Check In <br />
                        Date & Time
                      </th>
                      <th className="mr-5">
                        Check Out <br />
                        Date
                      </th>
                      <th className="mr-5">
                        No. Of <br />
                        Nights
                      </th>
                      <th className="mr-5">EP/CP Plan</th>
                      <th className="mr-5">
                        No. Of <br />
                        Persons
                      </th>
                      <th className="mr-5">No. Of Childs</th>
                      <th className="mr-5">Balance</th>
                      <th className="mr-5">
                        Booking <br />
                        Type
                      </th>
                      <th className="mr-5">
                        Room <br />
                        Type
                      </th>
                      <th className="mr-5">
                        Company <br />
                        Name
                      </th>
                      <th className="mr-5">Booking ID</th>
                      <th className="mr-5">Payment Mode</th>
                      <th className="mr-5">
                        Reservation <br />
                        Status
                      </th>

                      <th className="mr-5">Paid Status</th>
                      <th className="mr-5">
                        Logged <br />
                        User Name
                      </th>
                      <th className="mr-5">Reference</th>
                      <th className="mr-5">Remark</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white text-center text-[13.7px]">
                    {fetchcheckindateTypeData &&
                      Array.isArray(fetchcheckindateTypeData) &&
                      fetchcheckindateTypeData
                        .filter(
                          (role) =>
                            (role.reservationStatus === PERSON_STATUS.RESERVED ||
                            role.reservationStatus ===
                              PERSON_STATUS.RESERVED_ROOMS) && (new Date(role.checkOut) > new Date())
                        )
                        .map((role, index) => (
                          <tr
                            key={index}
                            onClick={() => handleRowClick(role)}
                            className="text-black shadow-md shrink-0
                          text-center border-spacing-x-11 h-[70px] hover:bg-gray-100"
                          >
                            <td className="text-center mr-5">
                              <div className="flex items-center justify-center gap-3">
                                <input type="checkbox" /> {index + 1}
                              </div>
                            </td>
                            <td className="mr-5">{role.guestName}</td>
                            {/* <td className="mr-5">
                              {Array.isArray(role.reservationRoomNos)
                                ? role.reservationRoomNos.join(",")
                                : ""}
                            </td> */}
                            <td className="mr-5">{role.phone}</td>
                            <td className="mr-5">{role.grossAmount}</td>
                            <td className="mr-5">{role.advanceAmount}</td>
                            <td className="mr-5">{role.paymentStatus}</td>
                            <td className="mr-5">{role.noOfRooms}</td>
                            <td className="mr-5">{role.address}</td>
                            <td className="mr-5">{role.checkIn}</td>
                            <td className="mr-5">{role.checkOut}</td>
                            <td className="mr-5">{role.noOfNights}</td>
                            <td className="mr-5">{role.complementary}</td>
                            <td className="mr-5">{role.noOfPersons}</td>
                            <td className="mr-5">{role.child}</td>
                            <td className="mr-5">{role.balance}</td>
                            <td className="mr-5">{role.bookingType}</td>
                            <td className="mr-5">{role.roomType}</td>
                            <td className="mr-5">{role.companyName}</td>
                            <td className="mr-5">{role.bookingId}</td>
                            <td className="mr-5">{role.paymentModes}</td>
                            <td className="mr-5">{role.reservationStatus}</td>

                            <td className="mr-5">{role.paidStatus}</td>
                            <td className="mr-5">{role.loggedUserName}</td>
                            <td className="mr-5">{role.reference}</td>
                            <td className="mr-5">{role.remark}</td>
                          </tr>
                        ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            ID Card Proof <span className="text-red-500">*</span>
          </label>
          <select
            // className="text-black w-full border border-gray-300
            //  rounded px-3 py-2 text-sm"
            //  className={`text-black w-full border border-gray-300
            //  rounded px-3 py-2 text-sm ${
            //   finding?.idCardPhotoUrlA.toLowerCase() === "no" ? "bg-gray-400 cursor-not-allowed" : "bg-white"
            // }`}
            className={`text-black w-full border border-gray-300 rounded px-0.5 py-2 text-[8.9px] sm:text-[11.9px] ${
              typeof finding?.idCardPhotoUrlA === "string" &&
              finding.idCardPhotoUrlA.toLowerCase() === "no"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-white"
            }`}
            name="idProofType"
            value={form.idProofType}
            onChange={handleChange}
            disabled={finding?.idCardPhotoUrlA === "No"}
          >
            <option value="">Select ID Card Proof</option>
            {Array.isArray(fetchIdProofData) &&
              fetchIdProofData.map((item, index) => (
                <option key={index} value={item.idProofType}>
                  {item.idProofType}
                </option>
              ))}
          </select>
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            Company Name <span className="text-red-500">*</span>
          </label>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="companyName"
            value={form.companyName}
            onChange={handleChange}
            readOnly
          />
        </div>

        {/* <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
        <div className="flex justify-between items-center">
          <label className="font-medium text-sm">
            ID Proof Number <span className="text-red-500">*</span>
          </label>
          <button className="text-sm text-red-500">History</button>
          </div>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="idProofNumber"
            value={form.idProofNumber}
            onChange={handleChange}
          />
        </div> */}

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <div className="flex justify-between items-center">
            <label className="font-medium text-[11px] sm:text-sm">
              ID Proof Number <span className="text-red-500">*</span>
            </label>
            {Array.isArray(idProofHistoryData) &&
              idProofHistoryData.length > 0 && (
                <button
                  type="button"
                  // onClick={() => console.log("Open ID Proof History")}
                  onClick={handleSearchClick1}
                  className="text-[11px] sm:text-sm text-red-500"
                >
                  History
                </button>
              )}
          </div>
          <input
            // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            // className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
            //           finding?.idCardPhotoUrlA.toLowerCase() === "no" ? "bg-gray-400 cursor-not-allowed" : "bg-white"
            //         }`}
            className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
              typeof finding?.idCardPhotoUrlA === "string" &&
              finding.idCardPhotoUrlA.toLowerCase() === "no"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-white"
            }`}
            name="idProofNumber"
            value={form.idProofNumber}
            onChange={handleChange}
            disabled={finding?.idCardPhotoUrlA === "No"}
          />
          {customervisithistoryTypeDataFetchStatus === "LOADING" && (
            <p className="text-xs text-blue-500 mt-1">Checking history...</p>
          )}
        </div>
        {showSearchPanel1 && (
          <div className="lg:w-[37%] sm:w-[90%] w-[84%] z-[1] top-[250px] absolute mt-4 border border-gray-300 rounded bg-white p-4">
            <div className="flex justify-between items-center mb-4">
              <span className="font-semibold text-sm text-black">
                ID Proof Number History
              </span>
              <button
                onClick={() => {
                  setShowSearchPanel1(false);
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
                  {Array.isArray(idProofHistoryData) &&
                  idProofHistoryData.length > 0 ? (
                    idProofHistoryData.map((role, index) => (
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

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
              Array.isArray(finding?.phoneNumber) &&
              finding.phoneNumber[0]?.trim().toLowerCase() === "hidden"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-white"
            }`}
            name="phoneNumber"
            value={form.phoneNumber}
            onChange={handleChange}
            readOnly
            disabled={
              Array.isArray(finding?.phoneNumber) &&
              finding.phoneNumber[0]?.trim().toLowerCase() === "hidden"
            }
          />
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            State <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-0.5 py-2 text-[8.9px] sm:text-[11.9px]"
            name="state"
            value={form.state}
            onChange={handleChange}
          >
            <option value="">Select State Name</option>
            {Array.isArray(fetchStateData) &&
              fetchStateData.map((item, index) => (
                <option key={index} value={item.stateName}>
                  {item.stateName}
                </option>
              ))}
          </select>
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            Room Type <span className="text-red-500">*</span>
          </label>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="roomType"
            value={form.roomType}
            onChange={handleChange}
            readOnly
          />
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            City <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-0.5 py-2 text-[8.9px] sm:text-[11.9px]"
            name="cityName"
            value={form.cityName}
            onChange={handleChange}
          >
            <option value="">Select City Name</option>
            {Array.isArray(fetchCityData) &&
              fetchCityData.map((item, index) => (
                <option key={index} value={item.cityName}>
                  {item.cityName}
                </option>
              ))}
          </select>
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            No. of Adults <span className="text-red-500">*</span>
          </label>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="noOfPersons"
            value={form.noOfPersons}
            onChange={handleChange}
          />
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            Address <span className="text-red-500">*</span>
          </label>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="address"
            value={form.address}
            onChange={handleChange}
          />
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            No. of Childs <span className="text-red-500">*</span>
          </label>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="child"
            value={form.child}
            onChange={handleChange}
          />
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            Visiting Purpose <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-0.5 py-2 text-[8.9px] sm:text-[11.9px]"
            name="visitingPurpose"
            value={form.visitingPurpose}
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
        </div>
        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            Citizenship <span className="text-red-500">*</span>
          </label>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="citizenship"
            value={form.citizenship}
            onChange={handleChange}
          />
        </div>
        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <div className="flex justify-between">
            <label className="font-medium text-[11px] sm:text-sm">
              Country Name <span className="text-red-500">*</span>
            </label>
            {/* {Array.isArray(countryHistoryData) &&
                countryHistoryData.length > 0 && (
                  <button
                    type="button"
                    onClick={() => console.log("Open Country History")}
                    className="text-[11px] sm:text-sm text-red-500"
                  >
                    History
                  </button>
                )} */}
          </div>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="countryName"
            value={form.countryName}
            onChange={handleChange}
          />
          {/* {customervisithistoryTypeDataFetchStatus === "LOADING" && (
              <p className="text-xs text-blue-500 mt-1">Checking history...</p>
            )} */}
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            Reference <span className="text-red-500">*</span>
          </label>
          <input
            // // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            // className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
            //   finding?.reference?.toLowerCase() === "hidden" ? "bg-gray-400 cursor-not-allowed" : "bg-white"
            // }`}
            // className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
            //   typeof finding?.reference === "string" && finding.reference.toLowerCase() === "hidden"
            //     ? "bg-gray-400 cursor-not-allowed"
            //     : "bg-white"
            // }`}
            className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
              Array.isArray(finding?.reference) &&
              finding.reference[0]?.trim().toLowerCase() === "hidden"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-white"
            }`}
            name="reference"
            value={form.reference}
            onChange={handleChange}
            // readOnly
            // disabled={typeof finding?.reference === "string" && finding.reference.toLowerCase() === "hidden"}
            disabled={
              Array.isArray(finding?.reference) &&
              finding.reference[0]?.trim().toLowerCase() === "hidden"
            }
            // disabled={finding?.reference?.toLowerCase() === "hidden"}
          />
        </div>

        <div className="w-full sm:w-full md:w-[43%] max-w-[210px]">
          <label className="font-medium text-[11px] sm:text-sm">
            Remarks <span className="text-red-500">*</span>
          </label>
          <input
            // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            // className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
            //   finding?.remark?.toLowerCase() === "hidden" ? "bg-gray-400 cursor-not-allowed" : "bg-white"
            // }`}
            // className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
            //   Array.isArray(finding?.remark) && finding.remark[0]?.trim().toLowerCase() === "hidden"
            //     ? "bg-gray-400 cursor-not-allowed"
            //     : "bg-white"
            // }`}
            className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
              Array.isArray(finding?.remarks) &&
              finding.remarks[0]?.trim().toLowerCase() === "hidden"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-white"
            }`}
            name="remark"
            value={form.remark}
            onChange={handleChange}
            // readOnly
            // disabled={
            //   Array.isArray(finding?.remark) &&
            //   finding.remark[0]?.trim().toLowerCase() === "hidden"
            // }
            disabled={
              Array.isArray(finding?.remarks) &&
              finding.remarks[0]?.trim().toLowerCase() === "hidden"
            }

            // disabled={finding?.remark?.toLowerCase() === "hidden"}
          />
        </div>
      </div>

      {/* Photo Capture Section */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs">
        {/* <button className="px-6 py-1 w-[110px] h-[49px] text-white bg-[#CE6A2B] rounded">
          Booking History
        </button> */}

        {/* ID Photo Section */}
        <div className="flex w-[110px] h-[49px] flex-col items-center">
          <button
            // className="px-6 py-2 text-white bg-[#1FABB0] rounded"
            // onClick={startCamera}
            className={`px-6 py-2 text-white rounded ${
              finding?.guestPhotoUrl?.toLowerCase() === "hidden"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#1FABB0]"
            }`}
            onClick={startCamera}
            disabled={finding?.guestPhotoUrl?.toLowerCase() === "hidden"}
          >
            Id Photos
          </button>
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleFileUpload(e, setCapturedPhoto, setIdPhotoFile)
            }
            className="hidden"
            id="idPhotoUpload"
            required={finding?.guestPhotoUrl.toLowerCase() === "mandatory"}
          />

          {showVideo && (
            <div className="mt-4 flex flex-col items-center">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                className="w-full max-w-md rounded border"
              />
              <div className="flex gap-4 mt-2">
                <button
                  className="px-4 py-2 bg-green-600 text-white rounded"
                  onClick={takePhoto}
                >
                  Capture Photo
                </button>
                <button
                  className="px-4 py-2 bg-red-600 text-white rounded"
                  onClick={() => {
                    setShowVideo(false);
                    if (videoRef.current && videoRef.current.srcObject) {
                      const stream = videoRef.current.srcObject;
                      const tracks = stream.getTracks();
                      tracks.forEach((track) => track.stop());
                      videoRef.current.srcObject = null;
                    }
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {capturedPhoto && (
            <div className="mt-4 flex flex-col items-center">
              <h3 className="mb-2 font-semibold">ID Photo:</h3>
              <img
                src={capturedPhoto}
                alt="Captured Scanner A"
                className="w-32 h-32 object-cover rounded border"
              />
              <button
                className="mt-2 px-4 py-1 bg-red-500 text-white rounded"
                onClick={deleteCapturedPhoto}
              >
                Delete Photo
              </button>
            </div>
          )}
        </div>

        {/* Scanner A Section */}
        <div className="flex w-[110px] h-[49px] flex-col items-center">
          <button
            className={`px-6 py-2 text-white rounded ${
              finding?.idCardPhotoUrlA?.toLowerCase() === "no"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#6A1C60]"
            }`}
            onClick={startCamera1}
            disabled={finding?.idCardPhotoUrlA?.toLowerCase() === "no"}
            // required={finding?.idCardPhotoUrlA === "Yes"}
          >
            Scanner A
          </button>
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleFileUpload(e, setCapturedPhoto1, setScannerAFile)
            }
            className="hidden"
            id="scannerAUpload"
            required={finding?.idCardPhotoUrlA === "Yes"}
          />
          {showVideo1 && (
            <div className="mt-4 flex flex-col items-center">
              <video
                ref={videoRef1}
                autoPlay
                playsInline
                className="w-full max-w-md rounded border"
              />
              <div className="flex gap-4 mt-2">
                <button
                  className="px-4 py-2 bg-green-600 text-white rounded"
                  onClick={takePhoto1}
                >
                  Capture Photo
                </button>
                <button
                  className="px-4 py-2 bg-red-600 text-white rounded"
                  onClick={() => {
                    setShowVideo1(false);
                    if (videoRef.current && videoRef.current.srcObject) {
                      const stream = videoRef.current.srcObject;
                      const tracks = stream.getTracks();
                      tracks.forEach((track) => track.stop());
                      videoRef.current.srcObject = null;
                    }
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          )}

          {/* {capturedPhoto1 && (
            <div className="mt-4 flex flex-col items-center">
              <h3 className="mb-2 font-semibold">Scanner A:</h3>
              <img 
                src={capturedPhoto1} 
                alt="Captured Scanner A" 
                className="w-32 h-32 object-cover rounded border"
              />
            </div>
          )} */}
          {capturedPhoto1 && (
            <div className="mt-4 flex flex-col items-center">
              <h3 className="mb-2 font-semibold">Scanner A:</h3>
              <img
                src={capturedPhoto1}
                alt="Captured Scanner A"
                className="w-32 h-32 object-cover rounded border"
              />
              <button
                className="mt-2 px-4 py-1 bg-red-500 text-white rounded"
                onClick={deleteCapturedPhoto1}
              >
                Delete Photo
              </button>
            </div>
          )}
        </div>

        {/* Scanner B Section */}
        <div className="flex w-[110px] h-[49px] flex-col items-center">
          <button
            className={`px-6 py-2 text-white rounded ${
              finding?.idCardPhotoUrlB?.toLowerCase() === "no"
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-[#6A1C60]"
            }`}
            onClick={startCamera2}
            disabled={finding?.idCardPhotoUrlB?.toLowerCase() === "no"}
            // required={finding?.idCardPhotoUrlB === "Yes"}
          >
            Scanner B
          </button>
          <input
            type="file"
            accept="image/*"
            onChange={(e) =>
              handleFileUpload(e, setCapturedPhoto2, setScannerBFile)
            }
            className="hidden"
            id="scannerBUpload"
            required={finding?.idCardPhotoUrlB === "Yes"}
          />

          {showVideo2 && (
            <div className="mt-4 flex flex-col items-center">
              <video
                ref={videoRef2}
                autoPlay
                playsInline
                className="w-full max-w-md rounded border"
              />
              <div className="flex gap-4 mt-2">
                <button
                  className="px-4 py-2 bg-green-600 text-white rounded"
                  onClick={takePhoto2}
                >
                  Capture Photo
                </button>
                <button
                  className="px-4 py-2 bg-red-600 text-white rounded"
                  onClick={() => {
                    setShowVideo2(false);
                    if (videoRef.current && videoRef.current.srcObject) {
                      const stream = videoRef.current.srcObject;
                      const tracks = stream.getTracks();
                      tracks.forEach((track) => track.stop());
                      videoRef.current.srcObject = null;
                    }
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          )}
          {capturedPhoto2 && (
            <div className="mt-4 flex flex-col items-center">
              <h3 className="mb-2 font-semibold">Scanner B:</h3>
              <img
                src={capturedPhoto2}
                alt="Captured Scanner A"
                className="w-32 h-32 object-cover rounded border"
              />
              <button
                className="mt-2 px-4 py-1 bg-red-500 text-white rounded"
                onClick={deleteCapturedPhoto2}
              >
                Delete Photo
              </button>
            </div>
          )}
        </div>

        <button
          className="px-6 w-[110px] h-[49px] effect-btn py-2 rounded text-white bg-[#DC0606]"
          onClick={handleclose}
        >
          Close
        </button>
        <button
          className="text-slate-100 w-[110px] h-[49px] effect-btn px-6 py-2 bg-[#06ABBF] rounded"
          onClick={() => {
            if (checkinPermissions.addPermission) {
              handleCheckIn();
            } else {
              alert("Your role doesn't have permission to do checkin");
            }
          }}
        >
          Check-In
        </button>
      </div>

      {/* Hidden canvases */}
      <canvas ref={canvasRef} className="hidden" />
      <canvas ref={canvasRef1} className="hidden" />
      <canvas ref={canvasRef2} className="hidden" />
    </div>
  );
};

export default Checkin;
