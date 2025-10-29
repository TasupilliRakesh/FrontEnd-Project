import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRoom } from "../../redux/reducers/RoomFacilitiesReducers/roomStatusReducer";
import { fetchDepartment } from "../../redux/reducers/RoomFacilitiesReducers/departmentSlice";
import { fetchpaymentMode } from "../../redux/reducers/RoomFacilitiesReducers/paymentMode";
import {
  fetchGetallroommaintenanceType,
  postGetallroommaintenanceType,
  resetMaintenanceTypeReducer,
} from "../../redux/reducers/updateroommaintenanceTypeSlice";
// import { fetchGetallroomshiftType } from "../../redux/reducers/getroomissuebyroomnumberTypeSlice";
import { fetchGetallroommaintenanceTypeget } from "../../redux/reducers/getallroommaintenanceTypeSlice";
import statusCodes from "../../utils/statusCodes";
import ROOM_AVAILABILITY_CONSTANTS from "../../utils/constants";
import { useNavigate } from "react-router-dom";

const getDate = () => {
  const today = new Date();
  return today.toISOString().split("T")[0];
};

const UpdateRoom = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    roomNumber: "",
    status: "",
    transactionDate: getDate(),
    amount: "",
    department: "",
    paymentMode: "",
    categoryName: "",
    subCategoryName: "",
    paymentRemark: "",
    // issueType:"",
    issueRemark: "",
  });

  //getallroomshiftissue by roomnumber start
  // useEffect(() => {
  //   getData7();
  // }, [dispatch]);

  // const getData7 = () => {
  //   dispatch(fetchGetallroomshiftType());
  // };
  // const { fetchData: fetchData7 } = useSelector(
  //   (state) => state.rootReducer.updateroommaintenanceTypeReducer
  // );
  // const { fetchGetallroomshiftTypeData, getallroomshiftTypeDataFetchStatus } =
  //   fetchData7;
  //getallroomshiftissue by roomnumber end

  // const handleChange = (e) => {
  //     const { name, value } = e.target;
  //     setFormData((prev) => ({ ...prev,
  //       [name]: name === "amount" ? (value === "" ? "" : Number(value)) : value,
  //        }));
  //   };
  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   if (name === "roomNumber") {
  //     setFormData((prev) => ({
  //       ...prev,
  //       roomNumber: value,
  //       department: "",
  //       categoryName: "",
  //       subCategoryName: "",
  //     }));

  //     dispatch(fetchGetallroomshiftType(value)).then((res) => {
  //       const room = res.payload?.data;

  //       if (room?.reserVationRoomNumbers?.toString() === value.toString()) {
  //         console.log("Autofilling from inside .then", room);
  //         setFormData((prev) => ({
  //           ...prev,
  //           department: room.departmentName || "",
  //           categoryName: room.categoryName || "",
  //           subCategoryName: room.subcategoryName || "",
  //         }));
  //       }
  //     });
  //   } else {
  //     setFormData((prev) => ({
  //       ...prev,
  //       [name]: name === "amount" ? (value === "" ? "" : Number(value)) : value,
  //     }));
  //   }
  // };
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === "amount" ? (value === "" ? "" : Number(value)) : value,
    }));
  };
  // useEffect(() => {
  //   if (
  //     getallroomshiftTypeDataFetchStatus === statusCodes.SUCCESS &&
  //     fetchGetallroomshiftTypeData?.data && // ✅ FIXED
  //     formData.roomNumber
  //   ) {
  //     const room = fetchGetallroomshiftTypeData.data; // ✅ FIXED

  //     if (room.reserVationRoomNumbers === formData.roomNumber) {
  //       console.log("Setting form values from API:", room);
  //       setFormData((prev) => ({
  //         ...prev,
  //         department: room.departmentName || "",
  //         categoryName: room.categoryName || "",
  //         subCategoryName: room.subcategoryName || "",
  //       }));
  //     }
  //   }
  // }, [
  //   fetchGetallroomshiftTypeData,
  //   getallroomshiftTypeDataFetchStatus,
  //   formData.roomNumber,
  // ]);

  //updateroommaintenance start
  useEffect(() => {
    getData4();
  }, [dispatch]);

  const getData4 = () => {
    dispatch(fetchGetallroommaintenanceType());
  };
  const { fetchData: fetchData4, postData: postData4 } = useSelector(
    (state) => state.rootReducer.updateroommaintenanceTypeReducer
  );
  const { fetchRoommaintenanceTypeData, roommaintenanceTypeDataFetchStatus } =
    fetchData4;
  const { postRoommaintenanceTypeData, roommaintenanceTypeDataPostStatus } =
    postData4;
  useEffect(() => {
    if (roommaintenanceTypeDataPostStatus === statusCodes.SUCCESS) {
      alert("Maintenance data saved successfully!");
      getData4();
    }
    return () => {
      dispatch(resetMaintenanceTypeReducer());
    }
  }, [roommaintenanceTypeDataPostStatus]);
  //updateroommaintenance end

  const handlenext = () => {
    // e.preventDefault();
    const emptyFields = Object.entries(formData)
      .filter(([key, value]) => value === "" || value === null)
      .map(([key]) => key);

    if (emptyFields.length > 0) {
      alert(
        `Please fill in the following required fields:- ${emptyFields.join(
          ", "
        )}`
      );
      return;
    }
    const didConfirm = confirm("Do you want to add the data?")
    if (didConfirm) {
    dispatch(postGetallroommaintenanceType(formData));
    setFormData({
      roomNumber: "",
      status: "",
      transactionDate: "",
      amount: "",
      department: "",
      paymentMode: "",
      categoryName: "",
      subCategoryName: "",
      paymentRemark: "",
      issueType: "",
      issueRemark: "",
    });
    }
  };

  //room status start
  useEffect(() => {
    getData1();
  }, [dispatch]);

  const getData1 = () => {
    dispatch(fetchRoom());
  };
  const { fetchData: fetchData1 } = useSelector(
    (states) => states.rootReducer.roomReducer
  );
  const { fetchRoomData, roomDataFetchMode } = fetchData1;
  //room status end

  //department start
  useEffect(() => {
    getData5();
  }, [dispatch]);

  const getData5 = () => {
    dispatch(fetchDepartment());
  };
  const { fetchData: fetchData5 } = useSelector(
    (state) => state.rootReducer.departmentReducer
  );
  const { fetchDepartmentData, departmentDataFetchStatus } = fetchData5;
  //department end

  //payment mode start
  const { fetchData: fetchData3 } = useSelector(
    (state) => state.rootReducer.paymentMode
  );
  const { fetchpaymentModeData, paymentModeDataFetchMode } = fetchData3;

  useEffect(() => {
    getData3();
  }, [dispatch]);

  const getData3 = () => {
    dispatch(fetchpaymentMode());
  };
  //payment mode end

  //getallroommaintenance start
  const { fetchData: fetchData9 } = useSelector(
    (state) => state.rootReducer.getallroommaintenanceTypeReducer
  );
  const {
    fetchGetallroommaintenancegetTypeData,
    getallroommaintenancegetTypeDataFetchStatus,
  } = fetchData9;

  useEffect(() => {
    getData9();
  }, [dispatch]);

  const getData9 = () => {
    dispatch(fetchGetallroommaintenanceTypeget());
  };
  //getallroommaintenance end
  return (
    <div className="w-[80%] bg-[#252525] mx-auto sm:p-5 p-3  shadow-2xl">
      <h1 className="text-white text-[19px] md:text-2xl text-center">
        Update Room <span className="text-[#F5002F]">Maintenance Details</span>
      </h1>
      <div className="flex flex-wrap mt-3 justify-between sm:p-3 gap-y-5">
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Room No. <span className="text-red-500">*</span>
          </label>
          <select
            name="roomNumber"
            value={formData.roomNumber}
            required
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm"
          >
            <option value="">Select Room</option>

            {fetchGetallroommaintenancegetTypeData &&
              Array.isArray(fetchGetallroommaintenancegetTypeData) &&
              fetchGetallroommaintenancegetTypeData
                .filter(
                  (room) => room.RoomStatus?.toUpperCase() === "MAINTENANCE"
                )
                .map((room, index) => (
                  <option key={index} value={room.RoomNumber}>
                    {room.RoomNumber}
                  </option>
                ))}
          </select>
        </div>

        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Room Status <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm   "
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            {/* {fetchRoomData &&
              Array.isArray(fetchRoomData) &&
              fetchRoomData.map((room, index) => (
                <option key={index} value={room.roomStatus}>
                  {room.roomStatus}
                </option>
              ))} */}
              <option value="">Select room status</option>
                    {Object.values(ROOM_AVAILABILITY_CONSTANTS).map(item => 
                      <option value={item}>{item}</option>
                      
                    )}
          </select>
        </div>
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Transaction Date <span className="text-red-500">*</span>
          </label>
          <input
            name="transactionDate"
            value={formData.transactionDate}
            required
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-1 py-2 text-sm"
            // placeholder=""
            type="Date"
          />
        </div>
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Amount <span className="text-red-500">*</span>
          </label>

          <input
            name="amount"
            value={formData.amount}
            type="number"
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            placeholder="Eg: 300"
            onKeyDown={(e) => {
              if (["e", "E", "+", "-"].includes(e.key)) {
                e.preventDefault();
              }
            }}
            onChange={handleChange}
          />
        </div>
        {/* <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[13px] sm:text-sm text-white">
            Department <span className="text-red-500">*</span>
          </label>
          <input
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="department"
            value={formData.department}
            onChange={handleChange}
            // readOnly
          ></input>
        </div> */}
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Department <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm"
            name="department"
            value={formData.department}
            onChange={handleChange}
          >
            <option value="" disabled>
              Select Department
            </option>
            {fetchDepartmentData &&
              Array.isArray(fetchDepartmentData) &&
              fetchDepartmentData.length > 0 &&
              fetchDepartmentData.map((departmentItem, index) => (
                <option key={index} value={departmentItem.departmentName}>
                  {departmentItem.departmentName}
                </option>
              ))}
          </select>
        </div>
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Payment Mode <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm"
            name="paymentMode"
            value={formData.paymentMode}
            onChange={handleChange}
          >
            <option value="" disabled>
              Select Payment Mode
            </option>
            {fetchpaymentModeData &&
              Array.isArray(fetchpaymentModeData) &&
              fetchpaymentModeData.length > 0 &&
              fetchpaymentModeData.map((payment, index) => (
                <option key={index} value={payment.name}>
                  {payment.name}
                </option>
              ))}
          </select>
        </div>
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Category <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm"
            name="categoryName"
            value={formData.categoryName}
            onChange={handleChange}
          >
            <option value="" disabled>
              Select Category
            </option>
            {fetchDepartmentData &&
              Array.isArray(fetchDepartmentData) &&
              fetchDepartmentData.length > 0 &&
              fetchDepartmentData.map((departmentItem, index) => (
                <option key={index} value={departmentItem.categoryName}>
                  {departmentItem.categoryName}
                </option>
              ))}
          </select>
        </div>
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Payment Remarks <span className="text-red-500">*</span>
          </label>
          <input
            name="paymentRemark"
            value={formData.paymentRemark}
            required
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            // placeholder="Eg: 101"
            // type='textarea'
          />
        </div>
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Sub Category <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm"
            name="subCategoryName"
            value={formData.subCategoryName}
            onChange={handleChange}
          >
            <option value="" disabled>
              Select Sub Category
            </option>
            {fetchDepartmentData &&
              Array.isArray(fetchDepartmentData) &&
              fetchDepartmentData.length > 0 &&
              fetchDepartmentData.map((departmentItem, index) => (
                <option key={index} value={departmentItem.subcategoryName}>
                  {departmentItem.subcategoryName}
                </option>
              ))}
          </select>
        </div>
        {/* <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[13px] sm:text-sm text-white">
            Issue Type <span className="text-red-500">*</span>
          </label>
          <select
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            name="issueType"
            value={formData.issueType}
            onChange={handleChange}
          >
            <option value="">Select Issue Type</option>
            <option value="HINL00106">HINL00106</option>
            <option value="HINL505">HINL505</option>
          </select>
        </div >  */}
        <div className="w-full sm:w-[48%] lg:w-[39%]">
          <label className="font-medium text-[10px] sm:text-sm text-white">
            Issue Remarks <span className="text-red-500">*</span>
          </label>
          <input
            name="issueRemark"
            value={formData.issueRemark}
            required
            onChange={handleChange}
            className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm"
            // placeholder="Eg: 101"
          />
        </div>
      </div>
      <div className="flex justify-center gap-5 mt-5 md:mt-17">
        <button className="p-2 bg-[#FF0000] text-white effect-btn w-[91px] rounded-sm" onClick={() => navigate("/dashboardCalender")}>
          Close{" "}
        </button>
        <button
          className="p-2 bg-[#EF6782] text-white effect-btn w-[91px] rounded-sm"
          onClick={handlenext}
        >
          Save{" "}
        </button>
        
      </div>

      <div className="p-4 w-full flex flex-col gap-4 items-center">
        <div className="w-full sm:w-[79%] lg:w-[95.3%] overflow-x-auto">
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
                Room Number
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
                Department
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Category
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Sub Category
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Room Status
              </div>
              {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Booking Type 
              </div> */}
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Amount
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
                Payment Remarks
              </div>
              <div
                className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
              >
                Issue Remarks
              </div>
              {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Issue  Type
              </div > */}
              {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Remarks
              </div > */}

              {/* <div className   ="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Action
              </div > */}
            </div>
            <div className="bg-white border-2 border-gray-300 center rounded-xl shadow-md mt-4 h-[430px] overflow-y-auto text-black">
              {fetchRoommaintenanceTypeData?.data &&
                Array.isArray(fetchRoommaintenanceTypeData.data) &&
                fetchRoommaintenanceTypeData.data.map((company, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between px-1 py-5 border-b last:border-b-0 hover:bg-gray-100 transition"
                  >
                    <div
                      className="flex justify-evenly items-center sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center text-[11px] sm:text-[13.9px] lg:text-[13.7px] "
                    >
                      <input type="checkbox" />
                      <span className="lg:text-[13.7px]">{index + 1}</span>
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.roomNo}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.transactionDate}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.department}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.categoryName}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.subCategoryName}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.status}
                    </div>
                    {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                            {company .remarks?.join(", ") }
              </div > */}
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.amount}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.paymentMode}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.paymentRemark}
                    </div>
                    <div
                      className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                    >
                      {company.issueRemark}
                    </div>
                    {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                            {company .invoiceNumber }
              </div > */}

                    {/* <div className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center">
                            <MdEdit  
                              onClick={() => {
                                console.log("the company  is", company .id);
                                setFormData({
                                    reservationRoomNos: company .reservationRoomNos,
                                    guestName: company.guestName,
                                    bookingType: company.bookingType,
                                    bookingId: company .bookingId,
                                    roomType: company.roomType,
                                    shiftDate: company.shiftDate,
                                    selectedRoom: company.selectedRoom,
                                    departmentName: company.departmentName,
                                    categoryName: company.categoryName,
                                    subcategoryName: company.subcategoryName,
                                    // issueType: company.issueType,
                                    remarks: company.remarks,
                                });
     
                                setUpdatingMode({
                                  isUpdatingModeOn: true,
                                  roomshiftdataTypeData: company ,
                                });
                              }}
                              className="text-[#1E2D2B] cursor-pointer"
                              size   ={16}
                            />
                            <MdDelete
                              onClick ={()=>onDelete (company   )}
                              className="text-[#F5002F] cursor-pointer"
                              size={16}
                            />
                          </div> */}
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default UpdateRoom;
