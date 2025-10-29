import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";

//import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchTransactionsRecieptsReport = createAsyncThunk(
  "roomAvailability   / ",
  async (a) => {
    try {
      const startingDate = a.startingDate;
      const endingDate = a.endingDate;
      const { hotelId } = getAuthData();
      const response = await axios.get(
        // `https://hotel.nssorg.com/NSS/Reports/GetDayAmountTransactionReport?fromDate=${startingDate}&toDate=${endingDate}`
        `${endpoints.transactionReport}?fromDate=${startingDate}&toDate=${endingDate}&hotelId=${hotelId}`
        //,{
        //   headers :{

        //     Authorization: `Bearer ${userData   .token }`,
        //   },

        // }
      );
      // console.log("came out of  get response", response.data);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
    // try {
    //   console.log ("gone   into get");

    //   const a ="10";
    //   const response = await axios.get (
    //       `https://hotel.nssorg.com/NSS/Reports/GetDayAmountTransactionReport?fromDate=2025-06-11&toDate=2025-06-11`
    //     // {
    //     //   headers: {

    //     //     Authorization: `Bearer ${userData   .token }`,
    //     //   },
    //     // }
    //   );
    //   console .log ("came out of  get response", response);
    //   return response .data   ;
    // }catch (e ){
    //   console .log ("inside catchs ",e );

    //   throw { message: e.response.data };
    // }
  }
);

const initialState = {
  fetchData: {
    fetchTransactionsRecieptsReportData: [],
    roomAvailabilityDataFetchMode: statusCodes.IDLE,
  },
};
const roomAvailabilitySlice = createSlice({
  name: "roomAvailability   ",
  initialState,
  reducers: {
    resetroomAvailabilityState: (states) => {
      states.fetchData.fetchTransactionsRecieptsReportData = [];
      //states .fetchData   .roomAvailabilityDataFetchMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchTransactionsRecieptsReport.pending, (state) => {
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(
      fetchTransactionsRecieptsReport.fulfilled,
      (state, action) => {
        state.fetchData.fetchTransactionsRecieptsReportData = action.payload;
        state.fetchData.roomAvailabilityDataFetchMode = statusCodes.SUCCESS;
      }
    );
    builder.addCase(
      fetchTransactionsRecieptsReport.rejected,
      (state, action) => {
        state.fetchData.fetchTransactionsRecieptsReportData =
          action.error.message;
        state.fetchData.roomAvailabilityDataFetchMode = statusCodes.ERROR;
      }
    );
  },
});
export const { resetroomAvailabilityState } = roomAvailabilitySlice.actions;
export default roomAvailabilitySlice.reducer;
