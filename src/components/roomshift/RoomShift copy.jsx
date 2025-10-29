import { useState, useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { MdEdit, MdDelete } from "react-icons/md";
import {
  postLatestnewcompanyType,
  fetchLatestnewcompanyType,
  deleteLatestnewcompanyType,
  updateLatestnewcompanyType,
} from "../../redux/reducers/latestnewcompanyTypeSlice";
import { fetchGetallavailabilityroomsType } from "../../redux/reducers/getallavailabilityroomsTypeSlice";
import {
  fetchRoomshiftType,
  deleteRoomshiftType,
  updateRoomshiftType,
  postRoomshiftType,
} from "../../redux/reducers/roomshiftTypeSlice";
import { fetchDepartment } from "../../redux/reducers/RoomFacilitiesReducers/departmentSlice";
import { fetchGetallroomsType } from "../../redux/reducers/getallroomTypeSlice";
import statusCodes from "../../utils/statusCodes";
import { useLocation, useNavigate } from "react-router-dom";
import { customScrollToTop } from "../../utils/topScroller";

const RoomShift = ({ roomShiftContainerRef }) => {
  const dispatch = useDispatch();
  const location = useLocation();
  const roomNumber = location.state;
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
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

  //getallavailabilityrooms start
  useEffect(() => {
    getData3();
  }, [dispatch]);
  const getData3 = () => {
    dispatch(fetchGetallavailabilityroomsType());
  };
  const { fetchData: fetchData3 } = useSelector(
    (states) => states.rootReducer.getallavailabilityroomsgetTypeReducer
  );
  const {
    fetchGetallavailabiolityroomsTypeData,
    getallavailabiolityroomsTypeDataFetchStatus,
  } = fetchData3;
  //getallavailabilityrooms end

  //getallrooms start
  useEffect(() => {
    getData6();
  }, [dispatch]);
  const getData6 = (reservationRoomNos) => {
    dispatch(fetchGetallroomsType(reservationRoomNos));
  };
  const { fetchData: fetchData6 } = useSelector(
    (states) => states.rootReducer.getallroomsTypeReducer
  );
  const { fetchGetallroomsTypeData, getallroomsTypeDataFetchStatus } =
    fetchData6;
  //getallrooms end

  //roomshift start
  useEffect(() => {
    getData4();
  }, [dispatch]);
  const getData4 = () => {
    dispatch(fetchRoomshiftType());
  };
  const {
    fetchData: fetchData4,
    deleteData: deleteData4,
    putData: putData4,
    postData: postData4,
  } = useSelector((states) => states.rootReducer.roomshiftTypeReducer);
  const { fetchRoomshiftTypeData, roomshiftTypeDataFetchStatus } = fetchData4;
  const { deleteRoomshiftTypeData, roomshiftTypeDataDeleteStatus } = fetchData4;
  const { putRoomshiftTypeData, roomshiftTypeDataPutStatus } = putData4;
  const { postRoomshiftTypeData, roomshiftTypeDataPostStatus } = postData4;
  useEffect(() => {
    if (roomshiftTypeDataDeleteStatus === statusCodes.SUCCESS) {
      getData4();
    }
  }, [roomshiftTypeDataDeleteStatus]);
  const onDelete = (company) => {
    dispatch(deleteRoomshiftType(company.roomShiftId));
  };
  useEffect(() => {
    if (roomshiftTypeDataPutStatus === statusCodes.SUCCESS) {
      getData4();
    }
  }, [roomshiftTypeDataPutStatus]);
  useEffect(() => {
    if (roomshiftTypeDataPostStatus === statusCodes.SUCCESS) {
      getData4();
    }
  }, [roomshiftTypeDataPostStatus]);
  //roomshift end

  const [formData, setFormData] = useState({
    reservationRoomNos: roomNumber,
    guestName: "",
    bookingType: "",
    bookingId: "",
    roomType: "",
    shiftDate: "",
    selectedRoom: "",
    departmentName: "",
    categoryName: "",
    subcategoryName: "",
    // issueType: "",
    remarks: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };
  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   if (name === "reservationRoomNos") {
  //     // Suppose `roomDataList` is an array of room info objects
  //     const selectedRoom = roomDataList.find(room => room.roomNo === value);

  //     if (selectedRoom) {
  //       setFormData((prev) => ({
  //         ...prev,
  //         reservationRoomNos: value,
  //         guestName: selectedRoom.guestName,
  //         bookingType: selectedRoom.bookingType,
  //         bookingId: selectedRoom.bookingId,
  //         roomType: selectedRoom.roomType,
  //       }));
  //     } else {
  //       setFormData((prev) => ({
  //         ...prev,
  //         reservationRoomNos: value,
  //         guestName: "",
  //         bookingType: "",
  //         bookingId: "",
  //         roomType: "",
  //       }));
  //     }
  //   } else {
  //     setFormData((prev) => ({
  //       ...prev,
  //       [name]: value,
  //     }));
  //   }
  // };
  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   if (name === "reservationRoomNos") {
  //     setFormData((prev) => ({
  //       ...prev,
  //       reservationRoomNos: value,
  //       guestName: "",
  //       bookingType: "",
  //       bookingId: "",
  //       roomType: "",
  //     }));

  //     getData6(value); // Fetch room details
  //   } else {
  //     setFormData((prev) => ({
  //       ...prev,
  //       [name]: value,
  //     }));
  //   }
  // };

  // useEffect(() => {
  //   if (
  //     getallroomsTypeDataFetchStatus === statusCodes.SUCCESS &&
  //     fetchGetallroomsTypeData &&
  //     fetchGetallroomsTypeData.data &&
  //     fetchGetallroomsTypeData.data.length > 0
  //   ) {
  //     const selectedRoomData = fetchGetallroomsTypeData.data[0]; // access the first item

  //     setFormData((prev) => ({
  //       ...prev,
  //       guestName: selectedRoomData.guestName || "",
  //       bookingType: selectedRoomData.bookingType || "",
  //       bookingId: selectedRoomData.bookingId || "",
  //       roomType: selectedRoomData.roomType || "",
  //     }));
  //   }
  // }, [fetchGetallroomsTypeData, getallroomsTypeDataFetchStatus]);

  const handleSave = (e) => {
    e.preventDefault();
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
    // if (!window.confirm("Are you sure you want to update this record?")) return;
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(`Do you want to update the data?`);
      if (result) {
        dispatch(
          updateRoomshiftType({
            roomshiftID: updatingMode.roomshiftdataTypeData.roomShiftId,
            ...formData,
          })
        );
        setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
        //   setName("");
      }
    } else {
      dispatch(postRoomshiftType(formData));
    }
    // setFormData({
    //     reservationRoomNos: "",
    // guestName: "",
    // bookingType: "",
    // bookingId: "",
    // roomType: "",
    // shiftDate: "",
    // selectedRoom: "",
    // departmentName: "",
    // categoryName: "",
    // subcategoryName: "",
    // // issueType: "",
    // remarks: "",
    // })
  };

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
  const navigate = useNavigate();
  return (
    <div className="w-full sm:w-[79%] lg:w-[77.3%] m-auto pt-5">
      <div className="bg-[#1E2D2B] pt-5 ">
        <h1 className="text-[19px] sm:text-xl lg:text-2xl font-bold text-center mb-6 text-white">
          Room Shift <span className="text-[#F5002F]">Page</span>
        </h1>
        <div className="sm:flex pl-3 pr-3 lg:pl-16 lg:pr-16 gap-3 sm:justify-between w-full m-auto">
          <div className="flex flex-col gap-5 pt-4 pb-4">
            {/* <div>
                <label className="font-medium text-white">Room No. <span className="text-red-500">*</span></label>
                <input type="text" className='text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left' />
            </div> */}
            <div>
              <label className="font-medium text-white">
                Room No. <span className="text-red-500">*</span>
              </label>
              <br />
              <input
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
                value={formData.reservationRoomNos}
                readOnly
              />
              {/* <select
                name="reservationRoomNos"
                value={formData.reservationRoomNos}
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
                defaultValue=""
              >
                <option value="" disabled>
                  Select Room No.
                </option>
                <option value="101">101</option>
                <option value="102">102</option>
                <option value="103">103</option>
                <option value="104">104</option>
              </select> */}
            </div>

            <div>
              <label className="font-medium text-white">
                Guest Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
                name="guestName"
                value={formData.guestName}
                onChange={handleChange}
                // readOnly
              />
            </div>
            <div>
              <label className="font-medium text-white">
                Booking Type <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
                name="bookingType"
                value={formData.bookingType}
                onChange={handleChange}
                // readOnly
              />
            </div>
            <div>
              <label className="font-medium text-white">
                Booking ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
                name="bookingId"
                value={formData.bookingId}
                onChange={handleChange}
                // readOnly
              />
            </div>
            <div>
              <label className="font-medium text-white">
                Room Type <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
                name="roomType"
                value={formData.roomType}
                onChange={handleChange}
                // readOnly
              />
            </div>
            <div>
              <label className="font-medium text-white">
                Shift Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
                name="shiftDate"
                value={formData.shiftDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="flex flex-col gap-5 pt-4 pb-4">
            <div>
              <label className="font-medium text-white">
                Select Room No. <span className="text-red-500">*</span>
              </label>
              {/* <input type="text" className='text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left' /> */}
              <select
                name="selectedRoom"
                value={formData.selectedRoom}
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm text-left"
                defaultValue=""
              >
                <option value="" disabled>
                  Select Room No.
                </option>
                {Array.isArray(fetchGetallavailabiolityroomsTypeData) &&
                  fetchGetallavailabiolityroomsTypeData.map(
                    (companyItem, index) => (
                      <option key={index} value={companyItem.roomNumber}>
                        {companyItem.roomNumber}
                      </option>
                    )
                  )}
                {/* <option value="101">101</option>
    <option value="102">102</option>
    <option value="103">103</option>
    <option value="104">104</option> */}
                {/* Add more options dynamically if needed */}
              </select>
            </div>
            <div>
              <label className="font-medium text-white">
                Department <span className="text-red-500">*</span>
              </label>
              {/* <input type="text" className='text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left' /> */}
              <select
                name="departmentName"
                value={formData.departmentName}
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm text-left"
                defaultValue=""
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
            <div>
              <label className="font-medium text-white">
                Category <span className="text-red-500">*</span>
              </label>
              {/* <input type="text" className='text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left' /> */}
              <select
                name="categoryName"
                value={formData.categoryName}
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm text-left"
                defaultValue=""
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
            <div>
              <label className="font-medium text-white">
                Sub Category <span className="text-red-500">*</span>
              </label>
              {/* <input type="text" className='text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left' /> */}
              <select
                name="subcategoryName"
                value={formData.subcategoryName}
                onChange={handleChange}
                className="text-black w-full border border-gray-300 rounded px-1 py-2 text-[11px] sm:text-sm text-left"
                defaultValue=""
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
            {/* <div>
                <label className="font-medium text-white">Issue Type <span className="text-red-500">*</span></label>
                <input type="text" className='text-black w-full border border-gray-300 rounded px-3 py-2.5 text-sm text-left' name="issueType"
  value={formData.issueType}
  onChange={handleChange} />
            </div> */}
            <div>
              <label className="font-medium text-white">
                Remarks <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                className="text-black w-full border border-gray-300 rounded px-3 py-2 text-sm text-left"
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
              />
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-evenly sm:justify-center gap-3 mt-6 w-full text-sm">
          <button
            className="text-white bg-[#FF0000] effect-btn px-6 py-2 rounded"
            onClick={() => navigate("/dashboardCalender")}
          >
            Close{" "}
          </button>
          <button
            className="px-6 py-2 rounded text-white bg-[#F28096] effect-btn "
            type="button"
            onClick={handleSave}
          >
            {updatingMode.isUpdatingModeOn ? "Update" : "Save"}
          </button>
        </div>

        <div className="p-4 w-full flex flex-col gap-4 items-center">
          <div className="w-full sm:w-[79%] lg:w-[95.3%] overflow-x-auto">
            <div className="min-w-[2100px]">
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
                  Booking ID
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Room Type
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Guest Name
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Booking Type
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Shift Date
                </div>
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Room Number
                </div>
                {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Booking Type 
              </div> */}
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Select Room <br />
                  Number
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
                {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                Issue  Type
              </div > */}
                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Remarks
                </div>

                <div
                  className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                >
                  Action
                </div>
              </div>

              <div className="bg-white border-2 border-gray-300 center rounded-xl shadow-md mt-4 h-[430px] overflow-y-auto text-black">
                {fetchRoomshiftTypeData &&
                  Array.isArray(fetchRoomshiftTypeData) &&
                  fetchRoomshiftTypeData.map((company, index) => (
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
                        {company.bookingId}
                      </div>
                      <div
                        className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                      >
                        {company.roomType}
                      </div>
                      <div
                        className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                      >
                        {company.GuestName}
                      </div>
                      <div
                        className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                      >
                        {company.bookingType}
                      </div>
                      <div
                        className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                      >
                        {company.shiftDate}
                      </div>
                      <div
                        className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                      >
                        {company.reservationRoomNos}
                      </div>
                      {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                            {company .remarks?.join(", ") }
              </div > */}
                      <div
                        className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                      >
                        {company.selectedRoom}
                      </div>
                      <div
                        className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                      >
                        {company.departmentName}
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
                        {company.subcategoryName}
                      </div>
                      {/* <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                            {company .invoiceNumber }
              </div > */}
                      <div
                        className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]"
                      >
                        {company.remarks}
                      </div>

                      <div
                        className="w-[99px] shrink-0
  text-center  flex gap-4 justify-evenly items-center"
                      >
                        <MdEdit
                          onClick={() => {
                            setFormData({
                              reservationRoomNos: company.reservationRoomNos,
                              guestName: company.guestName,
                              bookingType: company.bookingType,
                              bookingId: company.bookingId,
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
                              roomshiftdataTypeData: company,
                            });
                            customScrollToTop(roomShiftContainerRef);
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
      </div>
    </div>
  );
};

export default RoomShift;
