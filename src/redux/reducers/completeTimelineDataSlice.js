import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { fetchRoomNoAndStatus } from "./allRoomStatusSlice";
import { fetchTimelineData } from "./TimelineSlice";

function adjustDateRange(startDate, endDate) {
  const start = new Date(startDate);
  const end = new Date(endDate);
  // const isSameDay =
  //   start.getFullYear() === end.getFullYear() &&
  //   start.getMonth() === end.getMonth() &&
  //   start.getDate() === end.getDate();
  // if (!isSameDay) {
  //   end.setDate(end.getDate() - 1);
  // }
  const formatDate = (date) => date.toISOString().slice(0, 10);
  return {
    startDate: formatDate(start),
    endDate: formatDate(end),
  };
}

function requiredFormatConverter(apiData) {
  const allBookings = [];
  const bookingData = apiData.slice(1);
  const roomData = apiData[0];
  const seenIds = new Set();
  for (const dateItem of bookingData) {
    const subSeenIds = new Set();
    for (const bookingDetails of dateItem.bookings) {
      if (!seenIds.has(bookingDetails.bookingId)) {
        allBookings.push(bookingDetails);
        if (!subSeenIds.has(bookingDetails.bookingId)) {
          subSeenIds.add(bookingDetails.bookingId);
        }
      }
    }
    subSeenIds.forEach((item) => seenIds.add(item));
  }
  const roomMap = new Map();
  allBookings.forEach((booking) => {
    booking.roomNumbers.forEach((room) => {
      if (!roomMap.has(room)) {
        roomMap.set(room, {
          id: parseInt(room),
          roomNumber: parseInt(room),
          bookings: [],
        });
      }
      if (booking.checkIn && booking.checkIn.includes(" ")) {
        const { startDate, endDate } = adjustDateRange(
          booking.checkIn.split(" ")[0],
          booking.checkOut.split(" ")[0]
        );
        const startTime = booking.checkIn.split(" ")[1];
        const endTime = booking.checkOut.split(" ")[1];
        roomMap.get(room).bookings.push({
          bookingId: booking.bookingId,
          guest: booking.guestName,
          start: startDate,
          end: endDate,
          startTime,
          endTime,
          type: booking.status,
        });
      } else {
        const { startDate, endDate } = adjustDateRange(
          booking.checkIn.split("T")[0],
          booking.checkOut.split("T")[0]
        );
        const startTime = booking.checkIn.split("T")[1];
        const endTime = booking.checkOut.split("T")[1];
        roomMap.get(room).bookings.push({
          bookingId: booking.bookingId,
          guest: booking.guestName,
          start: startDate,
          end: endDate,
          startTime,
          endTime,
          type: booking.status,
        });
      }
    });
  });
  const finalData = Array.from(roomMap.values());
  const dataWithRoomData = roomData?.map((roomItem) => {
    const roomWithBookingData = finalData.find(
      (item) => item.id === Number(roomItem.roomNumber)
    );
    if (roomWithBookingData) {
      return {
        ...roomItem,
        ...roomWithBookingData,
      };
    }
    return {
      ...roomItem,
      roomNumber: parseInt(roomItem.roomNumber),
      bookings: [],
    };
  });
  return dataWithRoomData;
}

export const fetchCompletedTimelineData = createAsyncThunk(
  "timelineData/fetch",
  async (dateArray, { dispatch }) => {
    try {
      const allPromises = [];
      allPromises.push(dispatch(fetchRoomNoAndStatus()).unwrap());
      for (const dateItem of dateArray) {
        allPromises.push(dispatch(fetchTimelineData(dateItem)).unwrap());
      }
      const response = await Promise.all(allPromises);
      const alteredData = requiredFormatConverter(response);
      return alteredData;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  completeTimelineData: [],
  completeTimelineDataFetchStatus: statusCodes.IDLE,
};

const completeTimelineDataSlice = createSlice({
  name: "completeTimelineData",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchCompletedTimelineData.pending, (state) => {
      state.completeTimelineDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchCompletedTimelineData.fulfilled, (state, action) => {
      state.completeTimelineData = action.payload;
      state.completeTimelineDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchCompletedTimelineData.rejected, (state, action) => {
      state.completeTimelineData = action.error.message;
      state.completeTimelineDataFetchStatus = statusCodes.ERROR;
    });
  },
});

export default completeTimelineDataSlice.reducer;
