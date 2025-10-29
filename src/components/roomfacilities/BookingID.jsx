import React, { useEffect } from "react";
import { useState } from "react";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import {
  fetchBookingId,
  postBookingId,
  deleteBookingId,
  updateBookingId,
} from "../../redux/reducers/RoomFacilitiesReducers/bookingIdSlice";
import { useDispatch, useSelector } from "react-redux";
import statusCodes from "../../utils/statusCodes";

const BookingID = () => {
  const [name, setName] = useState("");
  const [bookingIdTypeValue, setBookingIdTypeValue] = useState("");
  const bookingIdTypes = ["Alphabetic", "Numeric", "Alphanumeric"];
  const [updatingMode, setUpdatingMode] = useState({ isUpdatingModeOn: false });
  const dispatch = useDispatch();
  const { fetchData, postData, putData, deleteData } = useSelector(
    (state) => state.rootReducer.bookingIdReducer
  );
  const { fetchBookingIdData, bookingIdDataFetchStatus } = fetchData;
  const { postBookingIdData, bookingIdDataPostStatus } = postData;
  const { putBookingIdData, bookingIdDataPutStatus } = putData;
  const { deleteBookingIdData, bookingIdDataDeleteStatus } = deleteData;
  useEffect(() => {
    getData();
  }, [dispatch]);

  const getData = () => {
    dispatch(fetchBookingId());
  };

  useEffect(() => {
    if (bookingIdDataPostStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [bookingIdDataPostStatus]);

  useEffect(() => {
    if (bookingIdDataPutStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [bookingIdDataPutStatus]);

  useEffect(() => {
    if (bookingIdDataDeleteStatus === statusCodes.SUCCESS) {
      getData();
    }
  }, [bookingIdDataDeleteStatus]);

  const onClickSave = () => {
    if (updatingMode.isUpdatingModeOn) {
      const result = confirm(
        `Do you want to update ${updatingMode.bookingIdData.bookingType} to ${bookingIdTypeValue}?`
      );
      if (result) {
        dispatch(
          updateBookingId({
            bookingId: updatingMode.bookingIdData.bookingId,
            bookingType: bookingIdTypeValue,
          })
        );
      }
      setUpdatingMode({ updatingMode: { isUpdatingModeOn: false } });
    } else {
      const result = confirm(
        `Do you want to add ${bookingIdTypeValue} to the booking id?`
      );
      if (result) {
        const postBookingJSON = {
          bookingType: bookingIdTypeValue,
        };
        dispatch(postBookingId(postBookingJSON));
      }
    }
    setBookingIdTypeValue("");
  };

  const onDelete = (bookingIdItem) => {
    const result = confirm(
      `Do you want to delete ${bookingIdItem.bookingType} from booking ids?`
    );
    if (result) {
      dispatch(deleteBookingId(bookingIdItem.bookingId));
    }
  };
  const roles = [
    { id: 1, name: "Ac" },
    { id: 2, name: "Non-Ac" },
    { id: 3, name: "Ac" },
    { id: 4, name: "Ac" },
    { id: 5, name: "Non-Ac" },
    { id: 6, name: "Ac" },
  ];
  return (
    <div>
      {/* <div className="flex justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-[95px] sm:w-[101px] lg:w-[123px] text-[15px] sm:text-[16.1px] lg:text-[19.1px] font-semibold">
          Booking ID <span className="text-red-500">*</span>
        </h1>

        <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Eg: Abc123"
          required
          className="border-2 border-gray-300 rounded px-3 py-2 focus:outline-none h-[31px] sm:h-[33px] lg:h-[41px] w-[150px] sm:w-[250px] lg:w-[450px]"
          // focus:outline-none focus:ring-2 focus:ring-gray-400
        />
      </div> */}
      <div className="sm:flex text-center justify-center items-center gap-3 sm:gap-3 lg:gap-5 m-auto mt-11 w-fit">
        <h1 className="w-full sm:w-[141px] lg:w-[153px] text-[15px] sm:text-[18.1px] lg:text-[19.9px] font-semibold">
          Booking ID<span className="text-red-500">*</span>
        </h1>
        <select
          value={bookingIdTypeValue}
          onChange={(e) => {
            setBookingIdTypeValue(e.target.value);
          }}
          className="border-2 border-gray-300 rounded text-[11px] sm:text-sm py-2 focus:outline-none h-[37px] sm:h-[39px] lg:h-[41px] w-[170px] sm:w-[250px] lg:w-[450px]"
        >
          <option value="">-- Select Form Type --</option>
          {bookingIdTypes.map((bookingIdTypeItem, index) => (
            <option key={index} value={bookingIdTypeItem}>
              {bookingIdTypeItem}
            </option>
          ))}
        </select>
      </div>
      <div className="m-auto flex justify-center items-center">
        <button
          className="w-[70px] sm:w-[91px] lg:w-[99px] h-[31px] sm:h-[35px] lg:h-[39px] sm:text-[19px] text-[17px] text-[white] bg-[#1E2D2B] mt-9 sm:mt-9 lg:mt-9 rounded-[10px]"
          onClick={onClickSave}
        >
          Save
        </button>
      </div>





      <div className="p-4 w-full flex flex-col gap-4  overflow-auto">
        <div className="w-full sm:w-[79%] lg:w-[50%] m-auto sm:overflow-x-auto overflow-x-auto lg:overflow-visible">
          <div className="min-w-[300px]">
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
              <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
            Booking ID
          </div>
          <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
            Action
          </div>
              
            </div > 
            <div className="bg-white border-2 border-gray-300 rounded-xl shadow-md mt-4 h-[190px] overflow-y-auto text-black">
            {fetchBookingIdData &&
            Array.isArray(fetchBookingIdData) &&
            fetchBookingIdData.map((bookingIdItem, index) => (
              <div
                key={bookingIdItem.bookingId}
                className="flex items-center justify-between py-3 border-b last:border-b-0 hover:bg-gray-100 transition"
              >
                <div className="flex justify-evenly items-center gap-3 sm:gap-1 lg:gap-4 w-[99px] shrink-0
  text-center">
                  <input type="checkbox" />
                  <span>{index + 1}</span>
                </div>
                <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px]">
                  {bookingIdItem.bookingType}
                </div>
                <div className="w-[99px] shrink-0
  text-center  text-[11px] sm:text-[13.9px] lg:text-[13.7px] flex justify-evenly">
                  <button
                    onClick={() => {
                      setBookingIdTypeValue(bookingIdItem.bookingType);
                      setUpdatingMode({
                        isUpdatingModeOn: true,
                        bookingIdData: bookingIdItem,
                      });
                    }}
                  >
                    <MdEdit
                      className="text-[#1E2D2B] cursor-pointer"
                      size={16}
                    />
                  </button>
                  <button onClick={() => onDelete(bookingIdItem)}>
                    <MdDelete
                      className="text-[#F5002F] cursor-pointer"
                      size={16}
                    />
                  </button>
                </div>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>






    </div>
  );
};

export default BookingID;
