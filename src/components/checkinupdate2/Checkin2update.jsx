import Aadhar from "../../assets/Aadhar.jpg";
import {
  fetchCheckinType,
  deleteCheckinType,
  updateCheckinType,
} from "../../redux/reducers/checkinTypeSlice";
import statusCodes from "../../utils/statusCodes";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import React, { useState, useEffect } from "react";
import { MdDelete, MdEdit } from "react-icons/md";

import { fetchBlinkingTimeType } from "../../redux/reducers/RoomFacilitiesReducers/blinkingtimeTypeSlice";
import { fetchCheckindateType } from "../../redux/reducers/checkindateTypeSlice";
import { CiSearch } from "react-icons/ci";
import { updateExtendcheckindateType } from "../../redux/reducers/extendcheckindateTypeSlice";

import { useLocation } from "react-router-dom";
import { fetchCustomervisithistoryType } from "../../redux/reducers/customervisithistory";
import { fetchLatestnewcompanyType } from "../../redux/reducers/latestnewcompanyTypeSlice";
import { fetchCheckinupdatebybookingidType } from "../../redux/reducers/checkinupdatebybookingidTypeSlice";
import { fetchNewCompanyType } from "../../redux/reducers/newcompanyTypeSlice";
const Checkin2update = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isSaveTriggered, setIsSaveTriggered] = useState(false);

  const location = useLocation();
  let snoCounter = 0;
  const [finding, setFinding] = useState(location.state || null);
  // console.log("page 2 ", finding);

  const rawSearch = location.state?.searchTerm ?? "";

  //latestnewcompany page start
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
  //latestnewcompany page end

  // useEffect(()=>{
  //   dispatch(fetchCheckinupdatebybookingidType())
  // },[dispatch]);

  //filtered the country name data based on the date start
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
  //filtered the country name data based on the date end

  //filtered the gst company name data based on the date start
  const [searchDate1, setSearchDate1] = useState("");
  const [filteredData1, setFilteredData1] = useState([]);
  const [isFilterApplied1, setIsFilterApplied1] = useState(false);
  // const handleDateFilter1 = () => {
  //   const formattedSearchDate1 = searchDate1.split("T")[0];
  //   const filtered1 = fetchcheckinTypeData.data.filter((entry) => {
  //     const entryDate1 = entry.checkInDate?.split("T")[0];
  //     return entryDate1 === formattedSearchDate1;
  //   });
  //   setFilteredData1(filtered1);
  //   setIsFilterApplied1(true);
  // };
  //filtered the gst company name data based on the date end

  //filtered the gst company number data based on the date start
  const [searchDate2, setSearchDate2] = useState("");
  const [filteredData2, setFilteredData2] = useState([]);
  const [isFilterApplied2, setIsFilterApplied2] = useState(false);
  // const handleDateFilter2 = () => {
  //   const formattedSearchDate2 = searchDate2.split("T")[0];
  //   const filtered2 = fetchcheckinTypeData.data.filter((entry) => {
  //     const entryDate2 = entry.checkInDate?.split("T")[0];
  //     return entryDate2 === formattedSearchDate2;
  //   });
  //   setFilteredData2(filtered2);
  //   setIsFilterApplied2(true);
  // };
  //filtered the gst company number data based on the date end

  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });

  // useEffect(() => {
  //   const localData = localStorage.getItem("editData");
  //   if (localData) {
  //     const parsedData = JSON.parse(localData);
  //     setFormData((prev) => ({
  //       ...prev,
  //       ...parsedData,
  //     }));
  //   }
  // }, []);
  // useEffect(() => {
  //   const localData = localStorage.getItem("checkInUpdateData");
  //   if (localData) {
  //     const parsedData = JSON.parse(localData);
  //     // setFinding(parsedData);

  //     // Update form fields
  //     setFormData((prev) => ({
  //       ...prev,
  //       ...parsedData,
  //     }));

  //     // Update image previews if they exist
  //     if (parsedData.guestPhoto) {
  //       setGuestPhoto(parsedData.guestPhoto);
  //     }

  //     if (parsedData.idProofImage) {
  //       setGuestCard(parsedData.idProofImage);
  //     }
  //   }
  // }, []);
  // useEffect(() => {
  //   const localData = localStorage.getItem("checkInUpdateData");
  //   if (localData) {
  //     const parsedData = JSON.parse(localData);

  //     setFormData((prev) => ({
  //       ...prev,
  //       ...parsedData,
  //     }));

  //     if (parsedData.guestPhoto) {
  //       setGuestPhoto(parsedData.guestPhoto);
  //     }

  //     if (parsedData.idProofImage) {
  //       setGuestCard(parsedData.idProofImage);
  //     }
  //   }
  // }, [location]);
  // useEffect(() => {
  //   const localData = localStorage.getItem("checkInUpdateData");
  //   if (localData) {
  //     const parsedData = JSON.parse(localData);

  //     setFormData((prev) => ({
  //       ...prev,
  //       ...parsedData,
  //     }));

  //     if (parsedData.guestPhoto) {
  //       setGuestPhoto(parsedData.guestPhoto);
  //     }

  //     if (parsedData.idProofImage) {
  //       setGuestCard(parsedData.idProofImage);
  //     }
  //   }
  // }, [location]);
  // useEffect(() => {
  //   const localData = localStorage.getItem("checkInUpdateData");
  //   if (localData) {
  //     const parsedData = JSON.parse(localData);
  //     setFormData((prev) => ({
  //       ...prev,
  //       ...parsedData,
  //     }));
  //     if (parsedData.guestPhoto) setGuestPhoto(parsedData.guestPhoto);
  //     if (parsedData.idProofImage) setGuestCard(parsedData.idProofImage);
  //   }
  // }, [location.key]);

  const bookingIdFromDashboard = location?.state;
  // console.log("bookingidfromdashboard", bookingIdFromDashboard);

  useEffect(() => {
    const localData = localStorage.getItem("checkInUpdateData");
    if (localData) {
      const parsedData = JSON.parse(localData);
      setFormData((prev) => ({
        ...prev,
        ...parsedData,
      }));
      if (parsedData.guestPhoto) setGuestPhoto(parsedData.guestPhoto);
      if (parsedData.idProofImage) setGuestCard(parsedData.idProofImage);
    }
  }, [location.key]);

  //checkin start
  const {
    fetchData: fetchData2,
    deleteData: deleteData2,
    putData: putData2,
  } = useSelector((state) => state.rootReducer.checkinTypeReducer);
  const { fetchcheckinTypeData1, checkinTypeDataFetchStatus } = fetchData2;
  const { deletecheckinTypeData, checkinTypeDataDeleteStatus } = deleteData2;
  const { putcheckinTypeData, checkinTypeDataPutStatus } = putData2;
  useEffect(() => {
    getData1();
  }, [dispatch]);

  const getData1 = () => {
    dispatch(fetchCheckinType());
  };
  useEffect(() => {
    if (checkinTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData1();
    }
  }, [checkinTypeDataDeleteStatus]);
  useEffect(() => {
    // console.log("updating put status", checkinTypeDataPutStatus);
    if (checkinTypeDataPutStatus === statusCodes.SUCCESS) {
      getData1();
    }
  }, [checkinTypeDataPutStatus]);
  //checkin end

  const onDelete = (role) => {
    // console.log("came to delete", role.bookingId);
    dispatch(deleteCheckinType(role.bookingId));
  };
  // const handlesave = () => {
  //   console.log('came to update')
  // }

  const [formData, setFormData] = useState({
    bookingId: bookingIdFromDashboard || "",
    citizenship: "",
    countryName: "",
    gstCompanyName: "",
    gstCompanyNumber: "",
    creditCompany: "",
    reference: "",
    remark: "",
    nextInvoiceNumber: "",
    printBill: false,
  });

  const { fetchData: fetchData3 } = useSelector(
    (state) => state.rootReducer.checkinupdatebybookingidTypeReducer
  );
  const {
    fetchcheckinupdatebybookingidTypeData,
    checkinupdtaebybookingidTypeDataFetchStatus,
  } = fetchData3;

  // useEffect(() => {
  //   if (formData.bookingId) {
  //     dispatch(fetchCheckinupdatebybookingidType(formData.bookingId));
  //   }
  // }, [formData.bookingId, dispatch]);
  // 1️⃣ Run on first page load (initial mount)
  useEffect(() => {
    if (formData.bookingId) {
      dispatch(fetchCheckinupdatebybookingidType(formData.bookingId));
    }
  }, []);

  // 2️⃣ Run only when coming back from CheckInUpdate2 (has reloadAt)
  useEffect(() => {
    if (formData.bookingId && location.state?.reloadAt) {
      dispatch(fetchCheckinupdatebybookingidType(formData.bookingId));
    }
  }, [formData.bookingId, dispatch, location.state?.reloadAt]);

  // useEffect(() => {
  //   // ✅ Only fetch fresh data when coming fresh (not from CheckInUpdate2)
  //   if (!location.state?.reloadAt && formData.bookingId) {
  //     dispatch(fetchCheckinupdatebybookingidType(formData.bookingId));
  //   }
  // }, [formData.bookingId, dispatch, location.state?.reloadAt]);

  useEffect(() => {
    // Skip this if returning from CheckInUpdate2 (reloadAt present)
    if (location.state?.reloadAt) return;

    if (
      fetchcheckinupdatebybookingidTypeData &&
      typeof fetchcheckinupdatebybookingidTypeData === "object"
    ) {
      const bookingDetails = fetchcheckinupdatebybookingidTypeData?.data || {};

      const guestPhotosJson = bookingDetails.guestPhotosJson
        ? JSON.parse(bookingDetails.guestPhotosJson)
        : {};
      const idProofImagesJson = bookingDetails.idProofImagesJson
        ? JSON.parse(bookingDetails.idProofImagesJson)
        : {};

      const guestPhoto = guestPhotosJson[bookingDetails.roomNumber]?.[0] || "";
      const idProofImage =
        idProofImagesJson[bookingDetails.roomNumber]?.[0] || "";

      // ✅ Only update localStorage if it's a fresh load
      localStorage.setItem("checkInUpdateData", JSON.stringify(bookingDetails));

      setFormData((prev) => ({
        ...prev,
        bookingId: bookingDetails.bookingId || prev.bookingId,
        citizenship: bookingDetails.citizenship || "",
        countryName: bookingDetails.countryName || "",
        gstCompanyName: bookingDetails.gstCompanyName || "",
        gstCompanyNumber: bookingDetails.gstCompanyNumber || "",
        creditCompany: bookingDetails.creditCompany || "",
        reference: bookingDetails.reference || "",
        remark: bookingDetails.remark || "",
        nextInvoiceNumber: bookingDetails.nextInvoiceNumber || "",
        guestPhoto,
        idProofImage,
        images: bookingDetails.images || [],
      }));

      setGuestPhoto(guestPhoto);
      setGuestCard(idProofImage);
    }
  }, [fetchcheckinupdatebybookingidTypeData, location.state?.reloadAt]);

  useEffect(() => {
    const bookingDetails = fetchcheckinupdatebybookingidTypeData?.data;
    // console.log("booking details", bookingDetails);
    if (
      bookingDetails &&
      bookingDetails.companyName &&
      bookingDetails.bookingType &&
      Array.isArray(newCompanyData1)
    ) {
      const company = bookingDetails.companyName.trim().toLowerCase();
      const bookingType = bookingDetails.bookingType
        .toString()
        .trim()
        .toLowerCase();

      const match = newCompanyData1.find((item) => {
        const companyMatch = item.companyName?.trim().toLowerCase() === company;

        const bookingTypeMatch = Array.isArray(item.bookingType)
          ? item.bookingType.some(
              (bt) => bt?.toString().trim().toLowerCase() === bookingType
            )
          : item.bookingType?.toString().trim().toLowerCase() === bookingType;

        return companyMatch && bookingTypeMatch;
      });

      if (match) {
        // console.log(" Match found:", match);
        setFinding(match);
        // localStorage.setItem("matchedCompanyData", JSON.stringify(match));
      } else {
        setFinding(null);
      }
    }
  }, [fetchcheckinupdatebybookingidTypeData, newCompanyData1]);

  const [guestPhoto, setGuestPhoto] = useState("");
  const [guestCard, setGuestCard] = useState("");

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (
      name === "reference" &&
      Array.isArray(finding?.reference) &&
      finding.reference[0]?.toString().trim().toLowerCase() === "hidden"
    ) {
      // console.warn(" Reference is hidden. Input blocked.");
      return;
    }
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // const handleImageUpload = (e, type) => {
  //   const file = e.target.files[0];
  //   if (!file) return;

  //   const reader = new FileReader();
  //   reader.onloadend = () => {
  //     if (type === "photo") {
  //       setGuestPhoto(reader.result);
  //     } else if (type === "card") {
  //       setGuestCard(reader.result);
  //     }
  //   };
  //   reader.readAsDataURL(file);
  // };

  // function dataURLtoBlob(dataurl) {
  //   const [header, base64] = dataurl.split(",");
  //   const mime = header.match(/:(.*?);/)[1];
  //   const binary = atob(base64);
  //   const array = new Uint8Array(binary.length);
  //   for (let i = 0; i < binary.length; i++) {
  //     array[i] = binary.charCodeAt(i);
  //   }
  //   return new Blob([array], { type: mime });
  // }
  function dataURLtoBlob(dataurl) {
    const [header, base64] = dataurl.split(",");
    const mimeMatch = header.match(/:(.*?);/);
    if (!mimeMatch) {
      // console.error("Invalid data URL:", dataurl);
      return null;
    }

    const mime = mimeMatch[1];
    const binary = atob(base64);
    const array = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      array[i] = binary.charCodeAt(i);
    }
    return new Blob([array], { type: mime });
  }
  const handleImageUpload = (e, type) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const img = new Image();
      img.src = reader.result;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const maxWidth = 150;
        const scaleSize = maxWidth / img.width;
        canvas.width = maxWidth;
        canvas.height = img.height * scaleSize;

        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.4); // 40% quality

        if (type === "photo") setGuestPhoto(compressedDataUrl);
        else if (type === "card") setGuestCard(compressedDataUrl);
      };
    };

    reader.readAsDataURL(file);
  };

  // const handleSave = () => {
  //   const requiredFields = [
  //     "bookingId",
  //     "citizenship",
  //     "countryName",
  //     "gstCompanyName",
  //     "gstCompanyNumber",
  //     "creditCompany",
  //     "reference",
  //     "remark",
  //     //  "nextInvoiceNumber"
  //   ];

  //   const emptyFields = requiredFields.filter((field) => !formData[field]);

  //   if (emptyFields.length > 0 || !guestPhoto || !guestCard) {
  //     alert("Please fill all required fields and upload both images.");
  //     return;
  //   }

  //   const finalData = {
  //     ...formData,
  //     guestPhoto,
  //     guestCard,
  //   };
  //   const finalFormData = new FormData();
  //   finalFormData.append("checkIn", JSON.stringify(formData));
  //   finalFormData.append("guestPhotos", guestPhoto);
  //   finalFormData.append("idProofImages", guestCard);
  //   const finalJSON = {
  //     bookingId: formData.bookingId,
  //     theFormData: finalFormData,
  //   };
  //   console.log("Collected Form Data:", finalJSON);
  //   // alert("Data collected successfully. Check console for output.");
  //   console.log("...",guestPhoto)
  //   // localStorage.setItem("formData1",formData);
  //   dispatch(updateCheckinType(finalJSON));
  //   localStorage.removeItem("editData");
  //   setFormData({
  //     bookingId: "",
  //     citizenship: "",
  //     countryName: "",
  //     gstCompanyName: "",
  //     gstCompanyNumber: "",
  //     creditCompany: "",
  //     reference: "",
  //     remark: "",
  //     nextInvoiceNumber: "",
  //     printBill: false,
  //   });
  //   setGuestPhoto("");
  //   setGuestCard("");
  //   // localStorage.removeItem("formdata");
  // };
  const handleSave = () => {
    const requiredFields = [
      "bookingId",
      "citizenship",
      "countryName",
      "gstCompanyName",
      "gstCompanyNumber",
      "creditCompany",
      // "reference",
      // "remark",
      // "nextInvoiceNumber"
    ];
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

    // const emptyFields = requiredFields.filter((field) => !formData[field]);

    // if (emptyFields.length > 0 || !guestPhoto || !guestCard) {
    //   alert("Please fill all required fields and upload both images.");
    //   return;
    // }
    const emptyFields = requiredFields.filter((field) => !formData[field]);

    const missingPhotos = [];
    // if (!guestPhoto) missingPhotos.push("Guest Photo");
    const isGuestPhotoHidden =
      typeof finding?.guestPhotoUrl === "string" &&
      finding.guestPhotoUrl.trim().toLowerCase() === "hidden";

    // const missingPhotos = [];

    if (!isGuestPhotoHidden && !guestPhoto) {
      missingPhotos.push("Guest Photo");
    }
    const isGuestCardHidden =
      typeof finding?.idCardPhotoUrlA === "string" &&
      finding.idCardPhotoUrlA.trim().toLowerCase() === "no";

    if (!isGuestCardHidden && !guestCard) {
      missingPhotos.push("ID Card");
    }

    // if (!guestCard) missingPhotos.push("ID Card");

    if (emptyFields.length > 0 || missingPhotos.length > 0) {
      const missingMessage =
        (emptyFields.length > 0 ? `Fields: ${emptyFields.join(", ")}` : "") +
        (emptyFields.length > 0 && missingPhotos.length > 0 ? " & " : "") +
        (missingPhotos.length > 0 ? `Photos: ${missingPhotos.join(", ")}` : "");
      alert(`Please fill in all required inputs:\n${missingMessage}`);
      return;
    }

    // Convert base64 images to blobs
    // const photoBlob = dataURLtoBlob(guestPhoto);
    // const cardBlob = dataURLtoBlob(guestCard);

    // const finalFormData = new FormData();
    // finalFormData.append("checkIn", JSON.stringify(formData));
    // finalFormData.append("guestPhotos", photoBlob, "guestPhoto.jpg");
    // finalFormData.append("idProofImages", cardBlob, "guestCard.jpg");
    //
    const isDataURL = (str) => str.startsWith("data:image");

    const finalFormData = new FormData();
    finalFormData.append("checkIn", JSON.stringify(formData));

    if (isDataURL(guestPhoto)) {
      const photoBlob = dataURLtoBlob(guestPhoto);
      finalFormData.append("guestPhotos", photoBlob, "guestPhoto.jpg");
    } else {
      // console.warn("Guest photo is not base64, skipping append.");
    }

    if (isDataURL(guestCard)) {
      const cardBlob = dataURLtoBlob(guestCard);
      finalFormData.append("idProofImages", cardBlob, "guestCard.jpg");
    } else {
      // console.warn("Guest card is not base64, skipping append.");
    }
    // ✅ END CHANGES HERE

    const finalJSON = {
      bookingId: formData.bookingId,
      theFormData: finalFormData,
    };

    // console.log("Collected Form Data:", finalJSON);
    // console.log("...final  one", formData);
    if (!window.confirm("Are you sure you want to update this record?")) return;
    dispatch(updateCheckinType(finalJSON));
    localStorage.removeItem("checkInUpdateData");

    setFormData({
      bookingId: "",
      citizenship: "",
      countryName: "",
      gstCompanyName: "",
      gstCompanyNumber: "",
      creditCompany: "",
      reference: "",
      remark: "",
      nextInvoiceNumber: "",
      printBill: false,
    });

    setGuestPhoto("");
    setGuestCard("");
  };

  // const handleback = () => {
  //   const existingData = localStorage.getItem("editData");

  //   if (existingData) {
  //     const parsedData = JSON.parse(existingData);

  //     const updatedData = {
  //       ...parsedData,
  //       ...formData, // from useState
  //       guestPhoto, // from useState
  //       idProofImage: guestCard, // align with your storage key
  //     };

  //     // localStorage.setItem("editData", JSON.stringify(updatedData));

  //   }
  //   navigate("/checkinupdate2",{state: finding});
  // };
  // const handleback = () => {
  //   // Get the original booking data from localStorage
  //   const existingData = localStorage.getItem("checkInUpdateData");

  //   if (existingData) {
  //     try {
  //       const parsedData = JSON.parse(existingData);

  //       // Create an updated version by merging formData, guestPhoto, guestCard
  //       const updatedData = {
  //         ...parsedData,
  //         ...formData, // updated form fields
  //         guestPhotosJson: JSON.stringify({
  //           ...JSON.parse(parsedData.guestPhotosJson || "{}"),
  //           [formData.roomNumber || parsedData.roomNumber]: [guestPhoto],
  //         }),
  //         idProofImagesJson: JSON.stringify({
  //           ...JSON.parse(parsedData.idProofImagesJson || "{}"),
  //           [formData.roomNumber || parsedData.roomNumber]: [guestCard],
  //         }),
  //       };

  //       // Save the updated data back to localStorage
  //       localStorage.setItem("checkInUpdateData", JSON.stringify(updatedData));

  //       // Navigate to CheckInUpdate2 with matching company data
  //       navigate("/checkinupdate2", { state: finding });
  //     } catch (error) {
  //       console.error("Error updating checkInUpdateData:", error);
  //     }
  //   } else {
  //     // fallback: just navigate
  //     navigate("/checkinupdate2", { state: finding });
  //   }
  // };

  // const handleback = () => {
  //   const existingData = localStorage.getItem("checkInUpdateData");

  //   // Step 1: Define Required Fields
  //   const requiredFields = [
  //     "bookingId",
  //     "citizenship",
  //     "countryName",
  //     "gstCompanyName",
  //     "gstCompanyNumber",
  //     "creditCompany",
  //   ];

  //   const isReferenceHidden =
  //     Array.isArray(finding?.reference) &&
  //     finding.reference[0]?.trim().toLowerCase() === "hidden";
  //   if (!isReferenceHidden) {
  //     requiredFields.push("reference");
  //   }

  //   const isRemarkHidden =
  //     Array.isArray(finding?.remarks) &&
  //     finding.remarks[0]?.trim().toLowerCase() === "hidden";
  //   if (!isRemarkHidden) {
  //     requiredFields.push("remark");
  //   }

  //   // Step 2: Check for Empty Required Fields
  //   const emptyFields = requiredFields.filter((field) => !formData[field]);

  //   // Step 3: Check for Missing Photos (unless hidden)
  //   const missingPhotos = [];
  //   const isGuestPhotoHidden =
  //     typeof finding?.guestPhotoUrl === "string" &&
  //     finding.guestPhotoUrl.trim().toLowerCase() === "hidden";

  //   const isGuestCardHidden =
  //     typeof finding?.idCardPhotoUrlA === "string" &&
  //     finding.idCardPhotoUrlA.trim().toLowerCase() === "no";

  //   if (!isGuestPhotoHidden && !guestPhoto) {
  //     missingPhotos.push("Guest Photo");
  //   }
  //   if (!isGuestCardHidden && !guestCard) {
  //     missingPhotos.push("ID Card");
  //   }

  //   // Step 4: Show alert if required fields/photos are missing
  //   if (emptyFields.length > 0 || missingPhotos.length > 0) {
  //     const missingMessage =
  //       (emptyFields.length > 0 ? `Fields: ${emptyFields.join(", ")}` : "") +
  //       (emptyFields.length > 0 && missingPhotos.length > 0 ? " & " : "") +
  //       (missingPhotos.length > 0 ? `Photos: ${missingPhotos.join(", ")}` : "");

  //     alert(`Please fill in all required inputs:\n${missingMessage}`);
  //     return;
  //   }

  //   // Step 5: Merge and update localStorage
  //   if (existingData) {
  //     try {
  //       const parsedData = JSON.parse(existingData);

  //       // Remove old guestPhoto/idProofImage if no longer used
  //       delete parsedData.guestPhoto;
  //       delete parsedData.idProofImage;

  //       const updatedData = {
  //         ...parsedData,
  //         ...formData,

  //         // Or explicitly overwrite them if needed
  //         guestPhoto: guestPhoto || "",
  //         idProofImage: guestCard || "",

  //         guestPhotosJson: JSON.stringify({
  //           ...(parsedData.guestPhotosJson
  //             ? JSON.parse(parsedData.guestPhotosJson)
  //             : {}),
  //           [formData.roomNumber || parsedData.roomNumber]: [guestPhoto],
  //         }),

  //         idProofImagesJson: JSON.stringify({
  //           ...(parsedData.idProofImagesJson
  //             ? JSON.parse(parsedData.idProofImagesJson)
  //             : {}),
  //           [formData.roomNumber || parsedData.roomNumber]: [guestCard],
  //         }),
  //       };

  //       localStorage.setItem("checkInUpdateData", JSON.stringify(updatedData));
  //     } catch (error) {
  //       console.error("Error updating checkInUpdateData:", error);
  //     }
  //   }

  //   // Step 6: Create FormData if needed for upload
  //   const isDataURL = (str) => str?.startsWith("data:image");
  //   const finalFormData = new FormData();
  //   finalFormData.append("checkIn", JSON.stringify(formData));

  //   if (isDataURL(guestPhoto)) {
  //     const photoBlob = dataURLtoBlob(guestPhoto);
  //     finalFormData.append("guestPhotos", photoBlob, "guestPhoto.jpg");
  //   }

  //   if (isDataURL(guestCard)) {
  //     const cardBlob = dataURLtoBlob(guestCard);
  //     finalFormData.append("idProofImages", cardBlob, "guestCard.jpg");
  //   }

  //   // Step 7: Navigate
  //   navigate("/checkinupdate2", { state: finding });
  // };
  const handleback = () => {
    const existingData = localStorage.getItem("checkInUpdateData");

    // Step 1: Required Fields
    const requiredFields = [
      "bookingId",
      "citizenship",
      "countryName",
      // "gstCompanyName",
      // "gstCompanyNumber",
      // "creditCompany",
    ];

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

    // Step 2: Check Empty Fields
    const emptyFields = requiredFields.filter((field) => !formData[field]);

    // Step 3: Missing Photo Checks
    const missingPhotos = [];
    const isGuestPhotoHidden =
      typeof finding?.guestPhotoUrl === "string" &&
      finding.guestPhotoUrl.trim().toLowerCase() === "hidden";

    const isGuestCardHidden =
      typeof finding?.idCardPhotoUrlA === "string" &&
      finding.idCardPhotoUrlA.trim().toLowerCase() === "no";

    if (!isGuestPhotoHidden && !guestPhoto) {
      missingPhotos.push("Guest Photo");
    }

    if (!isGuestCardHidden && !guestCard) {
      missingPhotos.push("ID Card");
    }

    // Step 4: Alert if anything missing
    if (emptyFields.length > 0 || missingPhotos.length > 0) {
      const missingMessage =
        (emptyFields.length > 0 ? `Fields: ${emptyFields.join(", ")}` : "") +
        (emptyFields.length > 0 && missingPhotos.length > 0 ? " & " : "") +
        (missingPhotos.length > 0 ? `Photos: ${missingPhotos.join(", ")}` : "");

      alert(`Please fill in all required inputs:\n${missingMessage}`);
      return;
    }

    // Step 5: Update localStorage
    if (existingData) {
      try {
        const parsedData = JSON.parse(existingData);

        delete parsedData.guestPhoto;
        delete parsedData.idProofImage;

        const updatedData = {
          ...parsedData,
          ...formData,
          guestPhoto: guestPhoto || "",
          idProofImage: guestCard || "",
          guestPhotosJson: JSON.stringify({
            ...(parsedData.guestPhotosJson
              ? JSON.parse(parsedData.guestPhotosJson)
              : {}),
            [formData.roomNumber || parsedData.roomNumber]: [guestPhoto],
          }),
          idProofImagesJson: JSON.stringify({
            ...(parsedData.idProofImagesJson
              ? JSON.parse(parsedData.idProofImagesJson)
              : {}),
            [formData.roomNumber || parsedData.roomNumber]: [guestCard],
          }),
        };

        localStorage.setItem("checkInUpdateData", JSON.stringify(updatedData));
      } catch (error) {
        // console.error("Error updating checkInUpdateData:", error);
      }
    }

    // Step 6: Prepare FormData
    const isDataURL = (str) => str?.startsWith("data:image");
    const finalFormData = new FormData();
    finalFormData.append("checkIn", JSON.stringify(formData));

    if (isDataURL(guestPhoto)) {
      const photoBlob = dataURLtoBlob(guestPhoto);
      finalFormData.append("guestPhotos", photoBlob, "guestPhoto.jpg");
    }

    if (isDataURL(guestCard)) {
      const cardBlob = dataURLtoBlob(guestCard);
      finalFormData.append("idProofImages", cardBlob, "guestCard.jpg");
    }

    // Step 7: Dispatch and Navigate
    const finalJSON = {
      bookingId: formData.bookingId,
      theFormData: finalFormData,
    };

    setIsSaveTriggered(false);
    dispatch(updateCheckinType(finalJSON));
    // localStorage.removeItem("checkInUpdateData");
    navigate("/checkinupdate2", { state: finding });
  };

  const handleclose = () => {
    navigate("/dashboardCalender");
  };

  // Search panel state
  // useEffect(() => {

  //   getData6();
  // }, [dispatch]);

  // Data fetching functions

  // const getData6 = () => dispatch(fetchBlinkingTimeType());
  const [showSearchPanel, setShowSearchPanel] = useState(false);
  const [showSearchPanel1, setShowSearchPanel1] = useState(false);
  const [showSearchPanel3, setShowSearchPanel3] = useState(false);
  const [showSearchPanel4, setShowSearchPanel4] = useState(false);
  const [showSearchPanel2, setShowSearchPanel2] = useState(false);
  // const { fetchData: fetchData6 } = useSelector(
  //   (state) => state.rootReducer.blinkingtimeTypeReducer
  // );
  // const { fetchBlinkingTimeTypeData } = fetchData6;

  //checkindate start
  const { fetchData: fetchData10 } = useSelector(
    (state) => state.rootReducer.checkindateTypeReducer
  );
  const { fetchcheckindateTypeData, checkinTypeDatadateFetchStatus } =
    fetchData10;
  // useEffect(() => {
  //   getData10();
  // }, [dispatch]);

  // const getData10 = () => {
  //   dispatch(fetchCheckindateType());
  // };
  const handleSearchClick = () => {
    // Get today’s date in YYYY-MM-DD format
    const today = new Date().toISOString().split("T")[0];

    // Create the JSON payload
    const finalJSON6 = {
      date: today,
      // add other required fields if needed
    };
    // console.log("..........", finalJSON6);

    // Dispatch the action
    dispatch(fetchCheckindateType(finalJSON6));

    // Open the search panel
    setShowSearchPanel(true);
  };
  const handleSearchClick1 = () => {
    // Get today’s date in YYYY-MM-DD format
    const today1 = new Date().toISOString().split("T")[0];

    // Create the JSON payload
    const finalJSON7 = {
      date: today1,
      // add other required fields if needed
    };
    // console.log("..........", finalJSON7);

    // Dispatch the action
    dispatch(fetchCheckindateType(finalJSON7));

    // Open the search panel
    setShowSearchPanel1(true);
  };
  const handleSearchClick2 = () => {
    // Get today’s date in YYYY-MM-DD format
    const today2 = new Date().toISOString().split("T")[0];

    // Create the JSON payload
    const finalJSON8 = {
      date: today2,
      // add other required fields if needed
    };
    // console.log("..........", finalJSON8);

    // Dispatch the action
    dispatch(fetchCheckindateType(finalJSON8));

    // Open the search panel
    setShowSearchPanel2(true);
  };

  //extendcheckindate start
  // const [showDateInput, setShowDateInput] = useState(false);
  // const [checkoutDate, setCheckoutDate] = useState("");

  // const handleExtendClick = () => {
  //   setShowDateInput(true);
  // };

  // const handlePostClick = () => {
  //   if (checkoutDate) {
  //     console.log("Selected Checkout Date:", checkoutDate);
  //   } else {
  //     console.log("Please select a date before posting.");
  //   }
  // };

  // const [showExtendPopup, setShowExtendPopup] = useState(false);
  // const [checkoutExtendDate, setCheckoutExtendDate] = useState("");

  const [showExtendPopup, setShowExtendPopup] = useState(false);
  const [checkoutExtendDate, setCheckoutExtendDate] = useState("");
  const [checkoutExtendTime, setCheckoutExtendTime] = useState("");
  const [selectedBookingId, setSelectedBookingId] = useState("");
  // const [checkoutExtendTime, setCheckoutExtendTime] = useState("");
  //extendcheckindate end

  //phone history data based on the customer visit history start
  const {
    countryHistoryData,
    gstcompanynameHistoryData,
    gstcompanynumberHistoryData,
    customervisithistoryTypeDataFetchStatus,
  } = useSelector((state) => state.rootReducer.customervisithistoryTypeReducer);

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (formData.countryName.length) {
        dispatch(
          fetchCustomervisithistoryType({ countryName: formData.countryName })
        );
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [formData.countryName, dispatch]);

  useEffect(() => {
    const delayDebounce1 = setTimeout(() => {
      if (formData.gstCompanyName.length) {
        dispatch(
          fetchCustomervisithistoryType({
            gstCompanyName: formData.gstCompanyName,
          })
        );
      }
    }, 400);

    return () => clearTimeout(delayDebounce1);
  }, [formData.gstCompanyName, dispatch]);

  useEffect(() => {
    const delayDebounce2 = setTimeout(() => {
      if (formData.gstCompanyNumber.length) {
        dispatch(
          fetchCustomervisithistoryType({
            gstCompanyNumber: formData.gstCompanyNumber,
          })
        );
      }
    }, 400);

    return () => clearTimeout(delayDebounce2);
  }, [formData.gstCompanyNumber, dispatch]);

  // const handleSearchClick3 = () => {
  //   setShowSearchPanel3(true);
  // };
  const handleSearchClick4 = () => {
    setShowSearchPanel4(true);
  };

  //phone history data based on the customer visit history end

  // useEffect(() => {
  //   if (finding) {
  //     console.log(" Match found in fetchLatestnewcompanyType:", finding);
  //   } else {
  //     console.log(" No match found.");
  //   }
  // }, [finding]);

  // const handleclose = () => {
  //   localStorage.removeItem("editData");
  //   setFormData({
  //     bookingId: "",
  //     citizenship: "",
  //     countryName: "",
  //     gstCompanyName: "",
  //     gstCompanyNumber: "",
  //     creditCompany: "",
  //     reference: "",
  //     remark: "",
  //     nextInvoiceNumber: "",
  //     printBill: false,
  //   });
  // }
  const handleRowClick = (role) => {
    if (
      !role.companyName ||
      !role.gstCompanyName ||
      !Array.isArray(newCompanyData1)
    ) {
      return;
    }

    const company = role.companyName.trim().toLowerCase();
    const bookingType = role.bookingType.toString().trim().toLowerCase();

    const match = newCompanyData1.find((item) => {
      const companyMatch = item.companyName?.trim().toLowerCase() === company;

      const bookingTypeMatch = Array.isArray(item.bookingType)
        ? item.bookingType.some(
            (bt) => bt?.toString().trim().toLowerCase() === bookingType
          )
        : item.bookingType?.toString().trim().toLowerCase() === bookingType;

      return companyMatch;
      // && bookingTypeMatch;
    });

    if (match) {
      // ✅ Autofill the form only if companyName + bookingType match
      setFormData((prev) => ({
        ...prev,
        bookingId: role.bookingId || prev.bookingId,
        gstCompanyName: role.gstCompanyName || "",
        creditCompany: role.companyName || "",
        reference: role.reference || "",
        remark: role.remarks || "", // Optional
        countryName: "", // Optional
        citizenship: "", // Optional
        nextInvoiceNumber: role.nextInvoiceNumber || "", // Optional
      }));

      setFinding(match);
    } else {
      setFinding(null);
    }

    // Optional UI reset
    setShowSearchPanel3(false);
    setSearchDate("");
    setIsFilterApplied(false);
  };

  return (
    <div className="w-[80%] mx-auto p-2 sm:p-6 bg-[#252525] text-white">
      <h1 className="text-[15px] sm:text-xl lg:text-2xl font-bold text-center mb-6">
        Check-In Update <span className="text-red-500">Page 1 </span>
      </h1>

      <div className="lg:flex w-full sm:w-[89%] lg:w-[80%] m-auto flex-wrap gap-4 sm:p-4 justify-between ">
        <div className="space-y-5 flex flex-col items-center w-full sm:w-full md:w-full lg:w-[47%]">
          <div className="w-full sm:w-full lg:w-[90%]">
            <div className="font-medium text-[11px] sm:text-sm">
              Booking ID <span className="text-red-500">*</span>
            </div>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="bookingId"
              value={formData.bookingId}
              onChange={handleChange}
            />
          </div>
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-sm">
              Citizenship <span className="text-red-500">*</span>
            </label>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="citizenship"
              value={formData.citizenship}
              onChange={handleChange}
            />
          </div>
          <div className="w-full sm:w-full lg:w-[90%]">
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
              value={formData.countryName}
              onChange={handleChange}
            />
            {/* {customervisithistoryTypeDataFetchStatus === "LOADING" && (
              <p className="text-xs text-blue-500 mt-1">Checking history...</p>
            )} */}
          </div>
          <div className="w-full sm:w-full lg:w-[90%]">
            <div className="flex justify-between">
              <label className="font-medium text-[11px] sm:text-sm">
                GST Company Name{" "}
                <span className="text-gray-400">(Optional)</span>
              </label>
              {Array.isArray(gstcompanynameHistoryData) &&
                gstcompanynameHistoryData.length > 0 && (
                  <button
                    type="button"
                    // onClick={() => console.log("Open Gst Country History")}
                    // onClick={handleSearchClick3}
                    className="text-[11px] sm:text-sm text-red-500"
                  >
                    {/* History */}
                  </button>
                )}
            </div>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="gstCompanyName"
              value={formData.gstCompanyName}
              onChange={handleChange}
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
                      <th>Booking Type</th>
                      <th>Room Type</th>
                      <th>Room Tariff</th>
                      <th>Tax</th>
                      <th>Total Amount</th>
                      <th>Night</th>
                      <th>Gross Amount</th>
                      <th>Extra Adult</th>
                      <th>GST Company Name</th>
                      <th>Company Name</th>
                      <th>GST Company Name</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white text-black">
                    {Array.isArray(gstcompanynameHistoryData) &&
                    gstcompanynameHistoryData.length > 0 ? (
                      gstcompanynameHistoryData.map((role, index) => (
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
                          <td>{role.gstCompanyName}</td>
                          <td>{role.companyName}</td>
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

          {/* <div className="w-full sm:w-full lg:w-[90%]">
            <div className="flex justify-between">
            <label className="font-medium text-[13px] sm:text-sm">
              GST Company Number <span className="text-red-500">*</span>
            </label>
            <button className="text-[13px] sm:text-sm text-red-500">History</button>
            </div>
            <input className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm" name="gstCompanyNumber"
              value={formData.gstCompanyNumber}
              onChange={handleChange} />
          </div> */}

          {/* <div className="w-full sm:w-full lg:w-[90%]">
            <div className="flex justify-between">
              <label className="font-medium text-[13px] sm:text-sm">
                GST Company Number <span className="text-red-500">*</span>
              </label>
              <button
                type="button"
                onClick={handleSearchClick2}
                className="text-sm text-red-500"
              >
                History
              </button>
            </div>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="gstCompanyNumber"
              value={formData.gstCompanyNumber}
              onChange={handleChange}
            />
          </div> */}

          <div className="w-full sm:w-full lg:w-[90%]">
            <div className="flex justify-between">
              <label className="font-medium text-[11px] sm:text-sm">
                GST Company Number{" "}
                <span className="text-gray-400">(Optional)</span>
              </label>
              {Array.isArray(gstcompanynumberHistoryData) &&
                gstcompanynumberHistoryData.length > 0 && (
                  <button
                    type="button"
                    // onClick={() =>
                    //   console.log("Open Gst Company Number History")
                    // }
                    onClick={handleSearchClick4}
                    className="text-[11px] sm:text-sm text-red-500"
                  >
                    {/* History */}
                  </button>
                )}
            </div>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="gstCompanyNumber"
              value={formData.gstCompanyNumber}
              onChange={handleChange}
            />
            {customervisithistoryTypeDataFetchStatus === "LOADING" && (
              <p className="text-xs text-blue-500 mt-1">Checking history...</p>
            )}
          </div>
          {showSearchPanel4 && (
            <div className="lg:w-[37%] sm:w-[90%] w-[84%] z-[1] top-[250px] absolute mt-4 border border-gray-300 rounded bg-white p-4">
              <div className="flex justify-between items-center mb-4">
                <span className="font-semibold text-sm text-black">
                  GST Company Number History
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
                      <th>Booking Type</th>
                      <th>Room Type</th>
                      <th>Room Tariff</th>
                      <th>Tax</th>
                      <th>Total Amount</th>
                      <th>Night</th>
                      <th>Gross Amount</th>
                      <th>Extra Adult</th>
                      <th>GST Company Name</th>
                      <th>GST Company Number</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white text-black">
                    {Array.isArray(gstcompanynumberHistoryData) &&
                    gstcompanynumberHistoryData.length > 0 ? (
                      gstcompanynumberHistoryData.map((role, index) => (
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
                          <td>{role.gstCompanyName}</td>
                          <td>{role.gstCompanyNumber}</td>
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
          {/* {showSearchPanel2 && (
            <div className=" m-auto bg-black bg-opacity-50 flex items-center justify-center z-50">
              <div className="bg-white p-4 rounded-lg w-full max-w-2xl">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-bold text-black">
                    Search GST Company Number
                  </h2>
                  <button
                    onClick={() => {
                      setShowSearchPanel2(false);
                    }}
                    className="text-white bg-red-500 px-3 py-1 rounded text-sm"
                  >
                    Close
                  </button>
                </div>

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

          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-sm">
              Credit Company <span className="text-gray-400">(Optional)</span>
            </label>
            <input
              className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              name="creditCompany"
              value={formData.creditCompany}
              onChange={handleChange}
            />
          </div>
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-sm">
              Reference <span className="text-red-500">*</span>
            </label>
            <input
              // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
                Array.isArray(finding?.reference) &&
                finding.reference[0]?.trim().toLowerCase() === "hidden"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-white"
              }`}
              name="reference"
              value={formData.reference}
              onChange={handleChange}
              disabled={
                Array.isArray(finding?.reference) &&
                finding.reference[0]?.trim().toLowerCase() === "hidden"
              }
            />
          </div>
          <div className="w-full sm:w-full lg:w-[90%]">
            <label className="font-medium text-[11px] sm:text-sm">
              Remark <span className="text-red-500">*</span>
            </label>
            <input
              // className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
              className={`text-black w-full border border-gray-300 rounded px-3 py-2 text-sm ${
                Array.isArray(finding?.remarks) &&
                finding.remarks[0]?.trim().toLowerCase() === "hidden"
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-white"
              }`}
              name="remark"
              value={formData.remark}
              onChange={handleChange}
              disabled={
                Array.isArray(finding?.remarks) &&
                finding.remarks[0]?.trim().toLowerCase() === "hidden"
              }
            />
          </div>
        </div>

        <div className="space-y-5 flex flex-col items-center w-full sm:w-full md:w-full lg:w-[47%]">
          <div className="space-y-5 flex flex-col items-center w-full lg:w-[47%]">
            {/* Guest Photo */}
            <div className="w-full lg:w-[90%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Guest Photo Update <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "photo")}
                // className="mt-2 "
                className={`mt-2 ${
                  finding?.guestPhotoUrl?.toLowerCase() === "hidden"
                    ? "bg-gray-200 cursor-not-allowed"
                    : "text-[10px] sm:text-sm"
                }`}
                disabled={finding?.guestPhotoUrl?.toLowerCase() === "hidden"}
              />
              {guestPhoto && (
                <div className="mt-2">
                  <img
                    src={guestPhoto}
                    alt="Guest"
                    className="w-full h-[199px] object-cover rounded border"
                  />
                </div>
              )}
            </div>

            {/* Guest Card */}
            <div className="w-full lg:w-[90%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Guest Card Update <span className="text-red-500">*</span>
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleImageUpload(e, "card")}
                // className="mt-2"
                // disabled={finding?.idCardPhotoUrlA?.toLowerCase() === "no"}
                // className={`mt-2 ${
                //   finding?.idCardPhotoUrlA?.toLowerCase() === "no"
                //     ? "bg-gray-200 cursor-not-allowed"
                //     : ""
                // }`}
                disabled={
                  typeof finding?.idCardPhotoUrlA === "string" &&
                  finding.idCardPhotoUrlA.toLowerCase() === "no"
                }
                className={`mt-2 ${
                  typeof finding?.idCardPhotoUrlA === "string" &&
                  finding.idCardPhotoUrlA.toLowerCase() === "no"
                    ? "bg-gray-200 cursor-not-allowed"
                    : "text-[10px] sm:text-sm"
                }`}
              />
              {guestCard && (
                <div className="mt-2">
                  <img
                    src={guestCard}
                    alt="Card"
                    className="w-full h-[199px] object-cover rounded border"
                  />
                </div>
              )}
            </div>

            <div className="w-full sm:w-full lg:w-[90%]">
              <label className="font-medium text-[11px] sm:text-sm">
                Next Invoice Number
              </label>
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
                name="nextInvoiceNumber"
                value={formData.nextInvoiceNumber}
                onChange={handleChange}
                readOnly
              />
            </div>
            <div className="w-full flex gap-3 sm:w-full lg:w-[90%]">
              <input
                className="text-black border border-gray-300 rounded px-3 py-2 text-sm"
                type="checkbox"
                required
              />
              <label className="font-medium text-[13px] sm:text-sm text-[#FF8A30]">
                Print Bill
              </label>
            </div>
          </div>
        </div>
        {/* <div className="flex flex-col items-center space-y-2">
      <p className="text-[10px]">Do you want to extend the checkout date</p>

      <button
        className="border-2 bg-white text-black px-2 py-1"
        onClick={handleExtendClick}
      >
        Extend
      </button>

      {showDateInput && (
        <>
          <input
            type="date"
            value={checkoutDate}
            onChange={(e) => setCheckoutDate(e.target.value)}
            className="border p-1 text-sm text-black"
          />
          <button
            className="border-2 bg-blue-500 text-white px-2 py-1"
            onClick={handlePostClick}
          >
            Post
          </button>
        </>
      )}
    </div>   */}

        <div className="flex flex-wrap justify-evenly sm:justify-center gap-4 mt-6">
          <button
            className="px-3 w-[110px] text-[13px] sm:text-base py-1 text-white bg-[#1FABB0] effect-btn "
            onClick={handleback}
          >
            Next
          </button>
          <button className="px-3 w-[110px] text-[13px] sm:text-base py-1 text-white bg-[#1FABB0] ">
            Id Photos
          </button>
          <button className="px-3 w-[110px] text-[13px] sm:text-base py-1 text-white bg-[#2990CF] ">
            ID Card
          </button>
          <button
            className="px-3 w-[110px] text-[13px] sm:text-base py-1 rounded text-white bg-[#DC0606] effect-btn "
            onClick={handleclose}
          >
            Close
          </button>
          {/* <button
            className="px-6 w-[119px] py-2 text-white bg-[#CF5D73] "
            onClick={handleSave}
          >
            Save
          </button> */}
        </div>
      </div>
    </div>
  );
};

export default Checkin2update;
