// import Aadhar from "../../assets/Aadhar.jpg";
import React, { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCheckinType } from "../../redux/reducers/checkinTypeSlice";
import { useNavigate } from "react-router-dom";
import { fetchCheckindateType } from "../../redux/reducers/checkindateTypeSlice";
import { fetchVisitingType } from "../../redux/reducers/RoomFacilitiesReducers/visitingpurposeTypeSlice";

import { useLocation } from "react-router-dom";
import { fetchCustomervisithistoryType } from "../../redux/reducers/customervisithistory";
import { updateExtendcheckindateType } from "../../redux/reducers/extendcheckindateTypeSlice";
import {
  updateCheckinType,
  resetCheckinReducers,
} from "../../redux/reducers/checkinTypeSlice";
import statusCodes from "../../utils/statusCodes";
import { fetchState } from "../../redux/reducers/RoomFacilitiesReducers/stateSlice";
import { fetchCity } from "../../redux/reducers/RoomFacilitiesReducers/citySlice";

const Checkinupdate = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const [showUpdateConfirmModal, setShowUpdateConfirmModal] = useState(false);
  const [showSearchPanel3, setShowSearchPanel3] = useState(false);
  const [showSearchPanel4, setShowSearchPanel4] = useState(false);
  const [dataToUpdate, setDataToUpdate] = useState(null);
  const [isSaveTriggered, setIsSaveTriggered] = useState(false);
  const alertShownRef = useRef(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const rawSearch = location.state?.searchTerm ?? "";

  const finding = location.state;

  //filtered the phone number data based on the date start
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const [searchDate, setSearchDate] = useState("");
  const [filteredData, setFilteredData] = useState([]);
  const [isFilterApplied, setIsFilterApplied] = useState(false);
  // const handleDateFilter = () => {
  //   if (!searchDate) {
  //     setIsFilterApplied(false);
  //     setFilteredData([]);
  //     return;
  //   }
  //   const formattedSearchDate = searchDate.split("T")[0];
  //   const filtered = fetchcheckinTypeData.data.filter((entry) => {
  //     const entryDate = entry.checkInDate?.split("T")[0];
  //     return entryDate === formattedSearchDate;
  //   });
  //   setFilteredData(filtered);
  //   setIsFilterApplied(true);
  // };
  //filtered the phone number data based on the date end

  //filtered the phone number data based on the date start
  const [showSearchPanel1, setShowSearchPanel1] = useState(false);
  const [searchDate1, setSearchDate1] = useState("");
  const [filteredData1, setFilteredData1] = useState([]);
  const [isFilterApplied1, setIsFilterApplied1] = useState(false);
  // const handleDateFilter1 = () => {
  //   if (!searchDate1) {
  //     setIsFilterApplied1(false);
  //     setFilteredData1([]);
  //     return;
  //   }
  //   const formattedSearchDate1 = searchDate1.split("T")[0];
  //   const filtered1 = fetchcheckinTypeData.data.filter((entry) => {
  //     const entryDate1 = entry.checkInDate?.split("T")[0];
  //     return entryDate1 === formattedSearchDate1;
  //   });
  //   setFilteredData1(filtered1);
  //   setIsFilterApplied1(true);
  // };
  //filtered the phone number data based on the date end

  //checkin start
  const { fetchData: fetchData2, putData: putData2 } = useSelector(
    (state) => state.rootReducer.checkinTypeReducer
  );
  const { fetchcheckinTypeData, checkinTypeDataFetchStatus } = fetchData2;
  const { putcheckinTypeData, checkinTypeDataPutStatus } = putData2;
  useEffect(() => {
    getData1();
  }, [dispatch]);

  const getData1 = () => {
    dispatch(fetchCheckinType());
  };
  //checkin end

  const navigate = useNavigate();
  // useEffect(() => {
  //   const editData = localStorage.getItem("editData");
  //   if (editData) {
  //     const itemData = JSON.parse(editData);
  //     setForm((prevForm) => ({
  //       ...prevForm,
  //       ...itemData,
  //     }));
  //   }
  // }, []);
  // useEffect(() => {
  //   const editData = localStorage.getItem("editData");

  //   if (editData) {
  //     const parsedData = JSON.parse(editData);
  //     const now = new Date();
  //     const defaultDate = now.toISOString().slice(0, 10);
  //     const defaultTime = now.toTimeString().slice(0, 5);

  //     setForm((prevForm) => ({
  //       ...prevForm,
  //       ...parsedData,
  //       checkInDate: parsedData.checkInDate || defaultDate,
  //       checkInTime: parsedData.checkInTime || defaultTime,
  //     }));
  //   } else {
  //     const now = new Date();
  //     const defaultDate = now.toISOString().slice(0, 10);
  //     const defaultTime = now.toTimeString().slice(0, 5);

  //     setForm((prevForm) => ({
  //       ...prevForm,
  //       checkInDate: prevForm.checkInDate || defaultDate,
  //       checkInTime: prevForm.checkInTime || defaultTime,
  //     }));
  //   }
  // }, []);
  useEffect(() => {
    dispatch(fetchVisitingType());
  }, [dispatch]);
  const { fetchData: fetchData9 } = useSelector(
    (state) => state.rootReducer.visitingpurposeTypeReducer
  );
  const { fetchVistingTypeData } = fetchData9;
  useEffect(() => {
    const checkInUpdateData = localStorage.getItem("checkInUpdateData");

    if (checkInUpdateData) {
      const parsedData = JSON.parse(checkInUpdateData);

      // const [checkInDatePart, checkInTimePart] = parsedData.checkInDate?.split("T") || [];
      // const [checkOutDatePart, checkOutTimePart] = parsedData.checkOutDate?.split("T") || [];

      // setForm((prevForm) => ({
      //   ...prevForm,
      //   ...parsedData,
      //   checkInDate: checkInDatePart || "",
      //   checkInTime: checkInTimePart || "",
      //   checkOutDate: checkOutDatePart || "",
      //   checkOutTime: checkOutTimePart || "",
      // }));
      const [checkInDatePart, checkInTimePartRaw] =
        parsedData.checkInDate?.split("T") || [];
      const [checkOutDatePart, checkOutTimePartRaw] =
        parsedData.checkOutDate?.split("T") || [];

      const checkInTimePart = checkInTimePartRaw?.slice(0, 5) || "";
      const checkOutTimePart = checkOutTimePartRaw?.slice(0, 5) || "";

      setForm((prevForm) => ({
        ...prevForm,
        ...parsedData,
        checkInDate: checkInDatePart || "",
        // checkInTime: checkInTimePart,
        checkOutDate: checkOutDatePart || "",
        // checkOutTime: checkOutTimePart,
      }));
    }
  }, []);

  const [form, setForm] = useState({
    roomNumber: "",
    guestName: "",
    phoneNumber: "",
    idProofNumber: "",
    idProofType: "",
    state: "",
    cityName: "",
    address: "",
    checkInDate: "",
    checkInTime: "",
    checkOutDate: "",
    checkOutTime: "",
    noOfNights: "",
    epcpPlan: "",
    noOfPersons: "",
    child: "",
    visitingPurpose: "",
    bookingType: "",
    roomType: "",
    companyName: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const calculateNights = (start, end) => {
    const checkIn = new Date(start);
    const checkOut = new Date(end);
    const diffTime = Math.abs(checkOut - checkIn);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  useEffect(() => {
    const storedCompanyData = localStorage.getItem("checkInUpdateData");

    if (storedCompanyData) {
      try {
        const companyData = JSON.parse(storedCompanyData);

        setForm((prev) => ({
          ...prev,
          guestName: companyData.guestName || "",
          phoneNumber: companyData.phoneNumber || "",
          idProofType: companyData.idProofType || "",
          state: companyData.state || "",
          cityName: companyData.cityName || "",
          address: companyData.address || "",
          checkInDate: companyData.checkInDate?.split("T")[0] || "",
          checkInTime:
            companyData.checkInDate?.split("T")[1]?.slice(0, 5) || "",
          checkOutDate: companyData.checkOutDate?.split("T")[0] || "",
          checkOutTime:
            companyData.checkOutDate?.split("T")[1]?.slice(0, 5) || "",
          epcpPlan: companyData.epcpPlan || "",
          noOfPersons: companyData.noOfPersons?.toString() || "",
          noOfNights: companyData.noOfNights?.toString() || "",
          child: companyData.child?.toString() || "",
          visitingPurpose: companyData.visitingPurpose || "",
          bookingType: companyData.bookingType || "",
          roomType: companyData.roomType || "",
          companyName: companyData.companyName || "",
          roomNumber: companyData.roomNumber || "",
          idProofNumber: companyData.idProofNumber || "",
        }));

        // Optional: Clear the localStorage item after setting
        // localStorage.removeItem("checkInUpdateData");
      } catch (error) {
        // console.error("Error parsing check-in update data:", error);
      }
    }
  }, []);

  const handlenext = () => {
    const requiredFields = [
      "roomNumber",
      "state",
      "cityName",
      "address",
      "checkInDate",
      "checkInTime",
      "checkOutDate",
      "checkOutTime",
      "noOfNights",
      "epcpPlan",
      "noOfPersons",
      "child",
      "visitingPurpose",
      "bookingType",
      "roomType",
      "companyName",
    ];

    const isIdProofTypeRequired =
      typeof finding?.idCardPhotoUrlA === "string" &&
      finding.idCardPhotoUrlA.toLowerCase() !== "no";

    const isIdProofNumberRequired =
      typeof finding?.idCardPhotoUrlA === "string" &&
      finding.idCardPhotoUrlA.toLowerCase() !== "no";

    if (isIdProofTypeRequired) requiredFields.push("idProofType");
    if (isIdProofNumberRequired) requiredFields.push("idProofNumber");

    const isPhoneHidden =
      Array.isArray(finding?.phoneNumber) &&
      finding.phoneNumber[0]?.trim().toLowerCase() === "hidden";
    if (!isPhoneHidden) requiredFields.push("phoneNumber");

    const isGuestHidden =
      Array.isArray(finding?.guestName) &&
      finding.remarks[0]?.trim().toLowerCase() === "hidden";
    if (!isGuestHidden) requiredFields.push("guestName");

    const emptyFields = requiredFields.filter((field) => {
      const val = form[field];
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

    const isoCheckIn =
      form.checkInDate && form.checkInTime
        ? `${form.checkInDate}T${form.checkInTime}`
        : "";
    const isoCheckOut =
      form.checkOutDate && form.checkOutTime
        ? `${form.checkOutDate}T${form.checkOutTime}`
        : "";

    const dataToSubmit = {
      ...form,
      checkInDate: isoCheckIn,
      checkOutDate: isoCheckOut,
    };

    const checkInUpdateData = localStorage.getItem("checkInUpdateData");

    if (checkInUpdateData) {
      try {
        const parsedData = JSON.parse(checkInUpdateData);

        const updatedData = {
          ...parsedData,
          ...dataToSubmit,
        };

        // console.log("✅ Merging localStorage data:", parsedData);
        // console.log("✅ Data to submit:", dataToSubmit);
        // console.log("🔁 Final data to store:", updatedData);

        localStorage.setItem("checkInUpdateData", JSON.stringify(updatedData));

        // ✅ Navigate only after updating localStorage
        setTimeout(() => {
          navigate("/checkinupdate1", {
            state: { ...finding, reloadAt: Date.now() },
          });
        }, 0);
      } catch (error) {
        // console.error(" Failed to update checkInUpdateData:", error);
      }
    } else {
      // console.warn(" No localStorage data found. Navigating anyway.");
      navigate("/checkinupdate1", {
        state: { ...finding, reloadAt: Date.now() },
      });
    }
  };

  const handlesaved = () => {
    // const confirmUpdate = window.confirm("Do you want to update the details?");
    // if (!confirmUpdate) {
    //   return;
    // }
    alertShownRef.current = false;
    // setIsSaveTriggered(true);
    // const isoCheckInDate = `${form.checkInDate}T${form.checkInTime}:00`;

    const requiredFields = [
      "roomNumber",
      // "guestName",
      // "phoneNumber",
      // "idProofNumber",
      // "idProofType",
      "state",
      "cityName",
      "address",
      "checkInDate",
      "checkInTime",
      "checkOutDate",
      "checkOutTime",
      "noOfNights",
      "epcpPlan",
      "noOfPersons",
      "child",
      // "visitingPurpose",
      "bookingType",
      "roomType",
      "companyName",
    ];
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

    if (emptyFields.length > 0) {
      alert(`Please fill in all required fields: ${emptyFields.join(", ")}`);
      return;
    }
    const isoCheckIn =
      form.checkInDate && form.checkInTime
        ? `${form.checkInDate}T${form.checkInTime}`
        : "";

    // Combine checkOutDate + checkOutTime
    const isoCheckOut =
      form.checkOutDate && form.checkOutTime
        ? `${form.checkOutDate}T${form.checkOutTime}`
        : "";

    // const dataToSubmit = {
    //   ...form,
    //   checkInDate: isoCheckIn,
    //   checkOutDate: isoCheckOut,
    // };
    // const dataToSubmit = {
    //   ...form,
    //   checkInDate: form.checkInDate,
    //   checkInTime: form.checkInTime,
    //   checkOutDate: form.checkOutDate,
    //   checkOutTime: form.checkOutTime,
    //   isoCheckIn,                        // optional — only if needed
    //   isoCheckOut,                       // optional — only if needed
    // };
    const dataToSubmit = {
      ...form,
      checkInDate: isoCheckIn,
      checkOutDate: isoCheckOut,
      // Optionally, remove checkInTime and checkOutTime if not needed
    };

    // Update `editData` in localStorage
    const checkInUpdateData = localStorage.getItem("checkInUpdateData");
    if (checkInUpdateData) {
      const parsedData = JSON.parse(checkInUpdateData);
      const updatedEditData = {
        ...parsedData,
        // ...form // overwrite with updated values from this page
        ...dataToSubmit,
      };
      localStorage.setItem(
        "checkInUpdateData",
        JSON.stringify(updatedEditData)
      );
    }

    const finalFormData = new FormData();
    finalFormData.append("checkIn", JSON.stringify(dataToSubmit));

    const finalJSON = {
      bookingId: dataToSubmit.bookingId,
      theFormData: finalFormData,
      checkInId: dataToSubmit.checkInId,
    };

    // console.log("Form Submitted:", dataToSubmit);
    // dispatch(updateCheckinType(finalJSON));
    // setIsSaveTriggered(true);
    // localStorage.removeItem("checkInUpdateData");
    setDataToUpdate(dataToSubmit);
    setShowUpdateConfirmModal(true);
    // navigate("/checkinupdate1", { state: finding });
    // setForm({
    //   roomNumber: "",
    //   guestName: "",
    //   phoneNumber: "",
    //   idProofNumber: "",
    //   idProofType: "",
    //   state: "",
    //   cityName: "",
    //   address: "",
    //   checkInDate: "",
    //   checkInTime: "",
    //   checkOutDate: "",
    //   checkOutTime: "",
    //   noOfNights: "",
    //   epcpPlan: "",
    //   noOfPersons: "",
    //   child: "",
    //   visitingPurpose: "",
    //   bookingType: "",
    //   roomType: "",
    //   companyName: "",
    // });

    // localStorage.removeItem("editData");
    // localStorage.setItem("formdata",JSON.stringify(form));
  };
  const handleUpdateConfirm = () => {
    const checkInUpdateData = localStorage.getItem("checkInUpdateData");
    let updatedEditData = { ...dataToUpdate };

    if (checkInUpdateData) {
      const parsedData = JSON.parse(checkInUpdateData);
      updatedEditData = {
        ...parsedData,
        ...dataToUpdate,
      };
      localStorage.setItem(
        "checkInUpdateData",
        JSON.stringify(updatedEditData)
      );
    }

    const finalFormData = new FormData();
    finalFormData.append("checkIn", JSON.stringify(updatedEditData));

    const finalJSON = {
      bookingId: updatedEditData.bookingId,
      theFormData: finalFormData,
      checkInId: updatedEditData.checkInId,
    };

    dispatch(updateCheckinType(finalJSON));
    setIsSaveTriggered(true);
    localStorage.removeItem("checkInUpdateData");

    setForm({
      roomNumber: "",
      guestName: "",
      phoneNumber: "",
      idProofNumber: "",
      idProofType: "",
      state: "",
      cityName: "",
      address: "",
      checkInDate: "",
      checkInTime: "",
      checkOutDate: "",
      checkOutTime: "",
      noOfNights: "",
      epcpPlan: "",
      noOfPersons: "",
      child: "",
      visitingPurpose: "",
      bookingType: "",
      roomType: "",
      companyName: "",
    });

    setShowUpdateConfirmModal(false);
    setDataToUpdate(null);
  };

  // useEffect(() => {
  //   if (checkinTypeDataPutStatus === statusCodes.ERROR) {
  //     // alert(putcheckinTypeData);
  //   } else if (
  //     checkinTypeDataPutStatus === statusCodes.SUCCESS &&
  //     isSaveTriggered
  //   ) {
  //     alert("Data Updated Successfully!");
  //   }
  // }, [checkinTypeDataPutStatus, isSaveTriggered]);
  // useEffect(() => {
  //   if (isSaveTriggered && !alertShownRef.current) {
  //     if (checkinTypeDataPutStatus === statusCodes.SUCCESS) {
  //       alert("Data Updated Successfully!");
  //       alertShownRef.current = true;
  //       setIsSaveTriggered(false);
  //     } else if (checkinTypeDataPutStatus === statusCodes.ERROR) {
  //       alert(putcheckinTypeData || "Something went wrong while updating.");
  //       alertShownRef.current = true;
  //       setIsSaveTriggered(false);
  //     }
  //   }
  // }, [checkinTypeDataPutStatus, isSaveTriggered]);
  useEffect(() => {
    if (isSaveTriggered && !alertShownRef.current) {
      if (checkinTypeDataPutStatus === statusCodes.SUCCESS) {
        setShowSuccessModal(true);
        alertShownRef.current = true;
        setIsSaveTriggered(false);
      } else if (checkinTypeDataPutStatus === statusCodes.ERROR) {
        alert(putcheckinTypeData || "Something went wrong while updating.");
        alertShownRef.current = true;
        setIsSaveTriggered(false);
      }
    }
  }, [checkinTypeDataPutStatus, isSaveTriggered]);

  const handleclose = () => {
    navigate("/dashboardCalender");
  };

  useEffect(() => {
    return () => {
      // console.log('resetting all the reducers')
      dispatch(resetCheckinReducers());
    };
  }, []);

  //checkindate start
  const { fetchData: fetchData10 } = useSelector(
    (state) => state.rootReducer.checkindateTypeReducer
  );
  const { fetchcheckindateTypeData, checkinTypeDatadateFetchStatus } =
    fetchData10;
  useEffect(() => {
    getData10();
  }, [dispatch]);

  const getData10 = () => {
    dispatch(fetchCheckindateType());
  };

  const handleSearchClick = () => {
    // Get today’s date in YYYY-MM-DD format
    const today = new Date().toISOString().split("T")[0];

    // Create the JSON payload
    const finalJSON1 = {
      date: today,
      // add other required fields if needed
    };
    // console.log("..........", finalJSON1);

    // Dispatch the action
    dispatch(fetchCheckindateType(finalJSON1));

    // Open the search panel
    setShowSearchPanel(true);
  };

  const handleSearchClick1 = () => {
    // Get today’s date in YYYY-MM-DD format
    const today1 = new Date().toISOString().split("T")[0];

    // Create the JSON payload
    const finalJSON2 = {
      date: today1,
      // add other required fields if needed
    };
    // console.log("..........", finalJSON2);

    // Dispatch the action
    dispatch(fetchCheckindateType(finalJSON2));

    // Open the search panel
    setShowSearchPanel1(true);
  };

  //checkindate end

  //phone history data based on the customer visit history start
  const {
    phoneHistoryData,
    idProofHistoryData,
    customervisithistoryTypeDataFetchStatus,
  } = useSelector((state) => state.rootReducer.customervisithistoryTypeReducer);

  // Phone Number Debounce
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (form.phoneNumber.length === 10) {
        dispatch(
          fetchCustomervisithistoryType({ phoneNumber: form.phoneNumber })
        );
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [form.phoneNumber, dispatch]);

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

  //extendcheeckouttime start
  const [showExtendPopup, setShowExtendPopup] = useState(false);
  const [checkoutExtendDate, setCheckoutExtendDate] = useState("");
  const [checkoutExtendTime, setCheckoutExtendTime] = useState("");
  const [selectedBookingId, setSelectedBookingId] = useState("");
  // const [checkoutExtendTime, setCheckoutExtendTime] = useState("");
  //extendcheckindate end

  useEffect(() => {
    getData2();
    // getData7();
  }, [dispatch]);
  const getData2 = () => dispatch(fetchState());
  const { fetchData: fetchData5 } = useSelector(
    (state) => state.rootReducer.stateReducer
  );
  const { fetchStateData } = fetchData5;

  useEffect(() => {
    getData3();
  }, [dispatch]);
  const getData3 = () => dispatch(fetchCity());
  const { fetchData: fetchData6 } = useSelector(
    (state) => state.rootReducer.cityReducer
  );
  const { fetchCityData } = fetchData6;

  // const handleSearchClick3 = () => {
  //   setShowSearchPanel3(true);
  // };
  // const handleSearchClick4 = () => {
  //   setShowSearchPanel4(true);
  // };
  return (
    <div className="w-[80%] mx-auto p-2 sm:p-6 bg-[#252525] text-white">
      <h1 className="text-[15px] sm:text-xl lg:text-2xl font-bold text-center mb-6">
        Check-In Update <span className="text-red-500">Page 2 </span>
      </h1>
      {showUpdateConfirmModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-md w-full text-center">
            <h2 className="text-xl font-semibold mb-4">Confirm Update</h2>
            <p className="mb-6 text-black">
              Do you want to update the details?
            </p>
            <div className="flex justify-center gap-4">
              <button
                className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
                onClick={handleUpdateConfirm}
              >
                Yes
              </button>
              <button
                className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
                onClick={() => {
                  setShowUpdateConfirmModal(false);
                  setDataToUpdate(null);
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
          <div className="bg-white p-6 rounded-xl shadow-lg max-w-sm text-center">
            {/* <h2 className="text-lg font-semibold text-green-600 mb-4">Success</h2> */}
            <p className="mb-4 text-black"> Data Updated Successfully!</p>
            <button
              className="bg-gray-600 text-white px-4 py-2 rounded hover:bg-gray-700"
              onClick={() => setShowSuccessModal(false)}
            >
              OK
            </button>
          </div>
        </div>
      )}

      <div className="lg:flex w-full sm:w-[89%] lg:w-[80%] m-auto flex-wrap gap-4 sm:p-4 justify-between ">
        <div className="space-y-5 flex flex-col items-center w-full sm:w-full md:w-full lg:w-[47%]">
          <div className="w-full sm:w-full lg:w-[90%]">
            <div className="font-medium text-[11px] sm:text-[11px]">
              Room Number <span className="text-red-500">*</span>
            </div>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="roomNumber"
              value={form.roomNumber}
              onChange={handleChange}
              readOnly
            />
          </div>
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-[11px]">
              Guest Name <span className="text-red-500">*</span>
            </label>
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
          {/* <div className="w-full sm:w-full lg:w-[90%]">
            <div className="flex justify-between">
              <label className="font-medium text-[13px] sm:text-[11px]">
                Phone Number <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                // onClick={handleSearchClick}
                className="text-sm text-red-500"
              >
                History
              </button>

            </div>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
            />
          </div> */}
          {/* <div className="w-full sm:w-full lg:w-[90%]">
      <div className="flex justify-between">
        <label className="font-medium text-[13px] sm:text-[11px]">
          Phone Number <span className="text-red-500">*</span>
        </label>

        {fetchCustomervisithistoryTypeData && Array.isArray(fetchCustomervisithistoryTypeData) &&
          fetchCustomervisithistoryTypeData.length > 0 && (
            <button
              type="button"
              onClick={() => console.log("Open History")}
              className="text-sm text-red-500"
            >
              History
            </button>
          )}
      </div>

      <input
        className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
        name="phoneNumber"
        value={form.phoneNumber}
        onChange={handleChange}
        // placeholder="Enter phone number"
      />

      {customervisithistoryTypeDataFetchStatus === "LOADING" && (
        <p className="text-xs text-blue-500 mt-1">Checking history...</p>
      )}
    </div> */}
          {/* Phone Number Field */}
          <div className="w-full sm:w-full lg:w-[90%]">
            <div className="flex justify-between">
              <label className="font-medium text-[11px] sm:text-[11px]">
                Phone Number <span className="text-red-500">*</span>
              </label>
              {Array.isArray(phoneHistoryData) &&
                phoneHistoryData.length > 0 && (
                  <button
                    type="button"
                    // onClick={() => console.log("Open Phone History")}
                    // onClick={handleSearchClick3}
                    className="text-sm text-red-500"
                  >
                    {/* History */}
                  </button>
                )}
            </div>
            <input
              // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
                Array.isArray(finding?.phoneNumber) &&
                finding.phoneNumber[0]?.trim().toLowerCase() === "hidden"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-white"
              }`}
              name="phoneNumber"
              // value={form.phoneNumber}
              value={
                Array.isArray(finding?.phoneNumber) &&
                finding.phoneNumber[0]?.trim().toLowerCase() === "hidden"
                  ? ""
                  : form.phoneNumber
                  ? String(form.phoneNumber)
                  : ""
              }
              onChange={handleChange}
              disabled={
                Array.isArray(finding?.phoneNumber) &&
                finding.phoneNumber[0]?.trim().toLowerCase() === "hidden"
              }
            />
            {customervisithistoryTypeDataFetchStatus === "LOADING" && (
              <p className="text-xs text-blue-500 mt-1">Checking history...</p>
            )}
          </div>
          {showSearchPanel3 && (
            <div className="lg:w-[37%] sm:w-[90%] w-[84%] z-[1] top-[250px] absolute mt-4 border border-gray-300 rounded bg-white p-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-sm text-black">
                  GST Company Name History
                </span>
                <button
                  onClick={() => {
                    setShowSearchPanel3(false);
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
                      <th>Phone Number</th>
                      <th>Booking Type</th>
                      <th>Room Type</th>
                      <th>Room Tariff</th>
                      <th>Tax</th>
                      <th>Total Amount</th>
                      <th>Night</th>
                      <th>Gross Amount</th>
                      <th>Extra Adult</th>
                      <th>GST Company Name</th>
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
                          <td>{role.phoneNumber}</td>
                          <td>{role.bookingType}</td>
                          <td>{role.roomType}</td>
                          <td>{role.roomCharges}</td>
                          <td>{role.tax}</td>
                          <td>{role.totalCharges}</td>
                          <td>{role.noOfNights}</td>
                          <td>{role.grossAmount}</td>
                          <td>{role.extraAdults}</td>
                          <td>{role.gstCompanyName}</td>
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

          {/* ID Proof Number Field */}
          <div className="w-full sm:w-full lg:w-[90%] mt-4">
            <div className="flex justify-between">
              <label className="font-medium text-[11px] sm:text-[11px]">
                ID Proof Number <span className="text-red-500">*</span>
              </label>
              {Array.isArray(idProofHistoryData) &&
                idProofHistoryData.length > 0 && (
                  <button
                    type="button"
                    // onClick={() => console.log("Open ID Proof History")}
                    // onClick={handleSearchClick4}
                    className="text-sm text-red-500"
                  >
                    {/* History */}
                  </button>
                )}
            </div>
            <input
              // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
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
          {showSearchPanel4 && (
            <div className="lg:w-[37%] sm:w-[90%] w-[84%] z-[1] top-[250px] absolute mt-4 border border-gray-300 rounded bg-white p-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-sm text-black">
                  GST Company Name History
                </span>
                <button
                  onClick={() => {
                    setShowSearchPanel4(false);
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
                      <th>ID Proof Number</th>
                      <th>Booking Type</th>
                      <th>Room Type</th>
                      <th>Room Tariff</th>
                      <th>Tax</th>
                      <th>Total Amount</th>
                      <th>Night</th>
                      <th>Gross Amount</th>
                      <th>Extra Adult</th>
                      <th>GST Company Name</th>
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
                          <td>{role.idProofNumber}</td>
                          <td>{role.bookingType}</td>
                          <td>{role.roomType}</td>
                          <td>{role.roomCharges}</td>
                          <td>{role.tax}</td>
                          <td>{role.totalCharges}</td>
                          <td>{role.noOfNights}</td>
                          <td>{role.grossAmount}</td>
                          <td>{role.extraAdults}</td>
                          <td>{role.gstCompanyName}</td>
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

          {/* {showSearchPanel && (
            <div className=" m-auto bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white p-4 rounded-lg w-full max-w-2xl">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-black">
                    Search Phone Number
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
                {isFilterApplied && filteredData.length === 0 && (
                  <div className="text-center text-red-500 font-semibold mb-4">
                    No records found for the selected date.
                  </div>
                )}

                <div className="p-4 w-full flex flex-col gap-4 items-center">
                  <div className="w-full sm:w-[79%] lg:w-[99.3%] h-[353px] overflow-y-auto overflow-x-auto">
                    <table className="min-w-[3800px] border-separate border-spacing-y-2">
                      <thead className="border-2 border-red-500">
                        <tr className="bg-[#1E2D2B] h-[70px] text-white shrink-0
  text-center border-spacing-x-11 text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                        <th className="mr-5">
  <div className="flex items-center justify-center gap-3">
    <input type="checkbox" />
    SL
  </div>
</th>
                          <th className="mr-5">Room Number</th>
                          <th className="mr-5">Guest Name</th>
                          <th className="mr-5">Phone Number</th>
                          <th className="mr-5">
                            ID Proof <br />
                            Number
                          </th>
                          <th className="mr-5">ID Card Type</th>
                          <th className="mr-5">State</th>
                          <th className="mr-5">City</th>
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
                          <th className="mr-5">
                            Visiting <br />
                            Purpose
                          </th>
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
                          <th className="mr-5">Citizenship</th>
                          <th className="mr-5">
                            Country <br />
                            Name
                          </th>

                          <th className="mr-5">
                            GST Company <br />
                            Name
                          </th>
                          <th className="mr-5">
                            GST Company <br />
                            Number
                          </th>
                          <th className="mr-5">Credit Company</th>
                          <th className="mr-5">Reference</th>
                          <th className="mr-5">Remark</th>
                          <th className="mr-5">
                            Guest Photo <br />
                            Update
                          </th>
                          <th className="mr-5">
                            Guest Card <br />
                            Update1
                          </th>
                          <th className="mr-5">
                            Guest Card <br />
                            Update2
                          </th>
                          <th className="mr-5">
                            Next Invoice <br />
                            Number
                          </th>

                        </tr>
                      </thead>
                      <tbody className="bg-white text-center text-[13.7px]">
                        {fetchcheckindateTypeData &&
                          Array.isArray(fetchcheckindateTypeData.data) &&
                          fetchcheckindateTypeData.data.map((role, index) => (
                            <tr
                              key={index}
                              className="text-black shadow-md shrink-0
                              text-center border-spacing-x-11 h-[70px] hover:bg-gray-100"
                            >
                              <td className="text-center mr-5">
  <div className="flex items-center justify-center gap-3">
    <input type="checkbox" /> {index + 1}
  </div>
</td>
                              <td className="mr-5">
                                {role.roomNumber.join(",")}
                              </td>
                              <td className="mr-5">{role.guestName}</td>
                              <td className="mr-5">{role.phoneNumber}</td>
                              <td className="mr-5">{role.idProofNumber}</td>
                              <td className="mr-5">{role.idProofType}</td>
                              <td className="mr-5">{role.state}</td>
                              <td className="mr-5">{role.cityName}</td>
                              <td className="mr-5">{role.address}</td>
                              <td className="mr-5">{role.checkInDate}</td>
                              <td className="mr-5">{role.checkOutDate}</td>
                              <td className="mr-5">{role.noOfNights}</td>
                              <td className="mr-5">{role.epcpPlan}</td>
                              <td className="mr-5">{role.noOfPersons}</td>
                              <td className="mr-5">{role.child}</td>
                              <td className="mr-5">{role.visitingPurpose}</td>
                              <td className="mr-5">{role.bookingType}</td>
                              <td className="mr-5">{role.roomType}</td>
                              <td className="mr-5">{role.companyName}</td>
                              <td className="mr-5">{role.bookingId}</td>
                              <td className="mr-5">{role.citizenship}</td>
                              <td className="mr-5">{role.countryName}</td>

                              <td className="mr-5">{role.gstCompanyName}</td>
                              <td className="mr-5">{role.gstCompanyNumber}</td>
                              <td className="mr-5">{role.creditCompany}</td>
                              <td className="mr-5">{role.reference}</td>
                              <td className="mr-5">{role.remark}</td>
                              <td className="mr-5">
                                <img src={role.guestPhoto} alt="" />
                              </td>
                              <td className="mr-5">
                                <img src={role.idProofImage} alt="" />
                              </td>
                              <td className="mr-5">
                                <img src={role.images} alt="" />
                              </td>
                              <td className="mr-5">{role.nextInvoiceNumber}</td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>
          )} */}
          {/* <div className="w-full sm:w-full lg:w-[90%]">
            <div className="flex justify-between">
              <label className="font-medium text-[13px] sm:text-[11px]">
                ID Proof Number <span className="text-red-500">*</span>
              </label>
              {fetchCustomervisithistoryTypeData && Array.isArray(fetchCustomervisithistoryTypeData) &&
          fetchCustomervisithistoryTypeData.length > 0 && (
            <button
              type="button"
              onClick={() => console.log("Open History")}
              className="text-sm text-red-500"
            >
              History
            </button>
          )}
            </div>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="idProofNumber"
              value={form.idProofNumber}
              onChange={handleChange}
            />
            {customervisithistoryTypeDataFetchStatus === "LOADING" && (
        <p className="text-xs text-blue-500 mt-1">Checking history...</p>
      )}
            
          </div> */}

          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-[11px]">
              ID Card Type <span className="text-red-500">*</span>
            </label>
            <input
              // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
                typeof finding?.idCardPhotoUrlA === "string" &&
                finding.idCardPhotoUrlA.toLowerCase() === "no"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-white"
              }`}
              name="idProofType"
              value={form.idProofType}
              onChange={handleChange}
              disabled={finding?.idCardPhotoUrlA === "No"}
            />
          </div>
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-[11px]">
              State Name <span className="text-red-500">*</span>
            </label>
            {/* <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="state"
              value={form.state}
              onChange={handleChange}
            /> */}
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
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-[11px]">
              City Name <span className="text-red-500">*</span>
            </label>
            {/* <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="cityName"
              value={form.cityName}
              onChange={handleChange}
            /> */}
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
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-[11px]">
              Address <span className="text-red-500">*</span>
            </label>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="address"
              value={form.address}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="space-y-5 flex flex-col items-center w-full sm:w-full md:w-full lg:w-[47%]">
          <div className="w-full gap-y-4 flex flex-wrap justify-between sm:w-[90%] lg:w-[90%]">
            <div className="w-full sm:w-[43%] lg:w-[48%]">
              <div className="font-medium text-[11px] sm:text-[11px]">
                Check-In Date <span className="text-red-500">*</span>
              </div>
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[12px]"
                type="date"
                name="checkInDate"
                value={form.checkInDate}
                onChange={handleChange}
              />
            </div>

            <div className="w-full sm:w-[43%] lg:w-[48%]">
              <div className="font-medium text-[11px] sm:text-[11px]">
                Check-In Time <span className="text-red-500">*</span>
              </div>
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[12px]"
                type="time"
                name="checkInTime"
                value={form.checkInTime}
                onChange={handleChange}
              />
            </div>

            <div className="w-full sm:w-[43%] mt-1 lg:w-[48%]">
              <div className="font-medium text-[11px] sm:text-[11px]">
                Check-Out Date <span className="text-red-500">*</span>
              </div>
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[12px]"
                type="date"
                name="checkOutDate"
                value={form.checkOutDate}
                onChange={handleChange}
                onClick={() => setShowExtendPopup(true)}
              />
              {/* Popup Alert */}
              {showExtendPopup && (
                <div className="fixed top-5 left-1/2 transform -translate-x-1/2 bg-white shadow-lg border rounded-lg px-6 py-4 z-50 w-96">
                  <p className="text-sm text-black font-medium mb-4 text-center">
                    Do you want to extend the checkout date?
                  </p>

                  {showExtendPopup === true && (
                    <div className="flex justify-center space-x-4 mb-2">
                      <button
                        className="bg-blue-500 text-white px-3 py-1 rounded"
                        onClick={() => setShowExtendPopup("input")}
                      >
                        Yes
                      </button>
                      <button
                        className="bg-gray-300 text-black px-3 py-1 rounded"
                        onClick={() => setShowExtendPopup(false)}
                      >
                        No
                      </button>
                    </div>
                  )}

                  {showExtendPopup === "input" && (
                    <div className="flex flex-col items-center space-y-2">
                      <input
                        type="date"
                        value={checkoutExtendDate}
                        onChange={(e) => setCheckoutExtendDate(e.target.value)}
                        className="border text-black p-1 text-sm w-full"
                      />
                      {/* <input
          type="time"
          value={checkoutExtendTime}
          onChange={(e) => setCheckoutExtendTime(e.target.value)}
          className="border text-black p-1 text-sm w-full"
        /> */}
                      <div className="flex space-x-2 w-full">
                        <button
                          className="bg-green-500 text-white px-3 py-1 rounded w-full"
                          onClick={() => {
                            // Get bookingId from localStorage
                            const checkInUpdateData = JSON.parse(
                              localStorage.getItem("checkInUpdateData") || "{}"
                            );
                            const bookingIdFromStorage =
                              checkInUpdateData.bookingId || "";
                            const storedCheckOutDate =
                              checkInUpdateData.checkOutDate || "";
                            const checkoutExtendTime =
                              storedCheckOutDate.split("T")[1] || "00:00";

                            // Log the info (you can also make an API POST here)
                            // console.log("Extended Checkout Info:", {
                            //   bookingId: bookingIdFromStorage,
                            //   extendedCheckoutDate: checkoutExtendDate,
                            // });
                            const extendedCheckoutDateTime = `${checkoutExtendDate}T${checkoutExtendTime}`;
                            setForm((prev) => ({
                              ...prev,
                              checkOutDate: checkoutExtendDate,
                              checkOutTime: checkoutExtendTime,
                            }));
                            const payload = {
                              bookingId: bookingIdFromStorage,
                              // extendedCheckoutDate:
                              //   checkoutExtendDate,
                              //   extendedCheckoutTime: checkoutExtendTime,
                              extendedCheckoutDate: extendedCheckoutDateTime,
                            };
                            dispatch(updateExtendcheckindateType(payload));

                            setShowExtendPopup(false);
                            setCheckoutExtendDate("");
                            setCheckoutExtendTime("");
                          }}
                        >
                          Save
                        </button>
                        <button
                          className="bg-gray-300 text-black px-3 py-1 rounded w-full"
                          onClick={() => setShowExtendPopup(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="w-full sm:w-[43%] mt-1 lg:w-[48%]">
              <div className="font-medium text-[11px] sm:text-[11px]">
                Check-Out Time <span className="text-red-500">*</span>
              </div>
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-[12px]"
                type="time"
                name="checkOutTime"
                value={form.checkOutTime}
                onChange={handleChange}
              />
            </div>
            <div className="w-full sm:w-[43%] mt-1 lg:w-[48%]">
              <div className="font-medium text-[11px] sm:text-[11px]">
                No. of Nights <span className="text-red-500">*</span>
              </div>
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                name="noOfNights"
                value={form.noOfNights}
                onChange={handleChange}
              />
            </div>
            <div className="w-full sm:w-[43%] mt-1 lg:w-[48%]">
              <div className="font-medium text-[11px] sm:text-[11px]">
                EP/CP Plan <span className="text-red-500">*</span>
              </div>
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                name="epcpPlan"
                value={form.epcpPlan}
                onChange={handleChange}
              />
            </div>

            <div className="w-full sm:w-[43%] mt-1 lg:w-[48%]">
              <div className="font-medium text-[11px] sm:text-[11px]">
                No. of Persons <span className="text-red-500">*</span>
              </div>
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                name="noOfPersons"
                value={form.noOfPersons}
                onChange={handleChange}
              />
            </div>
            <div className="w-full sm:w-[43%] mt-1 lg:w-[48%]">
              <div className="font-medium text-[11px] sm:text-[11px]">
                No.of Childs <span className="text-red-500">*</span>
              </div>
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                name="child"
                value={form.child}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-[11px]">
              Visiting Purpose <span className="text-red-500">*</span>
            </label>
            {/* <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="visitingPurpose"
              value={form.visitingPurpose}
              onChange={handleChange}
            /> */}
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
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-[11px]">
              Booking Type <span className="text-red-500">*</span>
            </label>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="bookingType"
              value={form.bookingType}
              onChange={handleChange}
            />
          </div>
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-[11px]">
              Room Type <span className="text-red-500">*</span>
            </label>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="roomType"
              value={form.roomType}
              onChange={handleChange}
            />
          </div>
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-[11px]">
              Company Name <span className="text-red-500">*</span>
            </label>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="companyName"
              value={form.companyName}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-wrap justify-evenly sm:justify-center gap-4 mt-6">
        <button className="px-3 w-[119px] py-2 text-white bg-[#1FABB0] ">
          Id Photos
        </button>
        <button className="px-3 w-[119px] py-2 text-white bg-[#2990CF] ">
          ID Card
        </button>
        <button
          className="px-3 w-[119px] py-2 rounded text-white bg-[#DC0606] effect-btn "
          onClick={handleclose}
        >
          Close
        </button>
        {/* <button className="px-6 w-[119px] py-2 text-white bg-[#CF5D73] ">
          Save
        </button> */}
        <button
          className="text-slate-100 px-3 w-[119px] py-2 bg-[#66A19D] effect-btn "
          onClick={handlenext}
        >
          previous
        </button>
        <button
          className="text-slate-100 px-3 w-[119px] py-2 bg-[#CF5D73] effect-btn "
          onClick={handlesaved}
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default Checkinupdate;
