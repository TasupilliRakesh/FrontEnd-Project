import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

//import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import endpoints from "../../../components/endpoints/endpoints";
import { getAuthData } from "../../../utils/userData";
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchReservationRecieptReport = createAsyncThunk(
  "roomAvailability   / ",
  async (a) => {
    try {
      // console .log ("gone into get",a );
      const startingDate = a.startingDate;
      // console .log ("startingDate",startingDate   )
      const endingDate = a.endingDate;
      // console .log (`https://hotel.nssorg.com/NSS/api/Reservation/checkin-reports?startDate=${startingDate}&endDate=${endingDate}`,"endingDate" )
      const { hotelId } = getAuthData();
      const response = await axios.get(
        `${endpoints.restaurantReport}?StartDate=${startingDate}&EndDate=${endingDate}&hotelId=${hotelId}`
        //,{
        //   headers: {
        //     Authorization: `Bearer ${userData.token}`,
        //   },
        // }
      );
      // console .log ("came out of  get response", response .data   );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const fetchReservationReceiptSummary = createAsyncThunk(
  "reservationSummary/get",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(
        `${endpoints.restaurantSummary}?hotelId=${hotelId}`
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

// export const fetchReservationRecieptsSummary =createAsyncThunk ("roomAvailability   / ",async (a )=>{
//   try {
//     const response = await axios.get (
//         ``,
//       //,{
//       //   headers: {
//       //     Authorization: `Bearer ${userData.token}`,
//       //   },
//       // }
//     );
//     console.log("came out of  get response", response .data   );
//     return response .data   ;
//   }catch (e ){
//     console.log("inside catchs ", e );
//     throw { message: e.response.data };
//   }

// });
const initialState = {
  fetchData: {
    fetchReservationRecieptReportData: [],
    roomAvailabilityDataFetchMode: statusCodes.IDLE,
    restaurantSummaryData: [],
    restaurantSummaryFetchStatus: statusCodes.IDLE,
  },
};
const roomAvailabilitySlice = createSlice({
  name: "roomAvailability   ",
  initialState,

  reducers: {
    resetroomAvailabilityState: (states) => {
      states.fetchData.fetchReservationRecieptReportData = [];
      states.fetchData.roomAvailabilityDataFetchMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchReservationRecieptReport.pending, (state) => {
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(
      fetchReservationRecieptReport.fulfilled,
      (state, action) => {
        state.fetchData.fetchReservationRecieptReportData = action.payload;
        state.fetchData.roomAvailabilityDataFetchMode = statusCodes.SUCCESS;
      }
    );
    builder.addCase(fetchReservationRecieptReport.rejected, (state, action) => {
      state.fetchData.fetchReservationRecieptReportData = action.error.message;
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.ERROR;
    });
    builder.addCase(fetchReservationReceiptSummary.pending, (state, action) => {
      state.fetchData.restaurantSummaryFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(
      fetchReservationReceiptSummary.fulfilled,
      (state, action) => {
        state.fetchData.restaurantSummaryData = action.payload;
        state.fetchData.restaurantSummaryFetchStatus = statusCodes.SUCCESS;
      }
    );
    builder.addCase(fetchReservationReceiptSummary.rejected, (state) => {
      state.fetchData.restaurantSummaryFetchStatus = statusCodes.ERROR;
    });
  },
});
export const { resetroomAvailabilityState } = roomAvailabilitySlice.actions;
export default roomAvailabilitySlice.reducer;
