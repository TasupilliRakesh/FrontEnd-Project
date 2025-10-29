import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import endpoints from "../../../components/endpoints/endpoints";
import axios from "axios";

//import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const userData = JSON.parse(localStorage.getItem("loginData   "));

export const presentroomreciept = createAsyncThunk(
  "roomAvailability   / ",
  async (a) => {
    try {
      const { hotelId } = getAuthData();
      //const a = "10";
      // console.log(".......a",a);
      const { startingDate } = a;
      // console.log("data time is......",startingDate);
      const response = await axios.get(
        // `https://hotel.nssorg.com/NSS/Reports/PresentRoomAmountTransaction?checkInDate=${a}`
        `${endpoints.presentroomreceiptreport}?hotelId=${hotelId}&checkInDate=${startingDate}`
        //`https://hotel.nssorg.com/NSS/Reports/PresentRoomAmountTransaction?checkInDate=`,
        // {
        //   headers: {

        //     Authorization: `Bearer ${userData.token}`,
        //   },

        // }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    presentroomrecieptData: [],
    roomAvailabilityDataFetchMode: statusCodes.IDLE,
  },
};
const roomAvailabilitySlice = createSlice({
  name: "roomAvailability   ",
  initialState,
  reducers: {
    resetroomAvailabilityState: (states) => {
      states.fetchData.presentroomrecieptData = [];
      states.fetchData.roomAvailabilityDataFetchMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(presentroomreciept.pending, (state) => {
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(presentroomreciept.fulfilled, (state, action) => {
      state.fetchData.presentroomrecieptData = action.payload;
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(presentroomreciept.rejected, (state, action) => {
      state.fetchData.presentroomrecieptData = action.error.message;
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.ERROR;
    });
  },
});
export const { resetroomAvailabilityState } = roomAvailabilitySlice.actions;
export default roomAvailabilitySlice.reducer;
