import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import endpoints from "../../../components/endpoints/endpoints";
import axios from "axios";

//import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
export const fetchTranscationRecieptSummary = createAsyncThunk(
  "transcationAmountReceiptSummary  / ",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(
        // `https://hotel.nssorg.com/NSS/Reports/CheckOutPaymentSummary`
        `${endpoints.transactionSummary}?hotelId=${hotelId}`
        //,{
        //   headers: {
        //     Authorization: `Bearer ${userData.token}`,
        //   },
        // }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
    // try {
    //   console.log ("gone into get");
    //   const response = await axios .get (
    //       `https://hotel.nssorg.com/NSS/Reports/getAdvancedPageReports?StartDate=2025-04-25&EndDate=2025-06-10`,
    //     // {
    //     //   headers: {
    //     //     Authorization: `Bearer ${userData.token}`,
    //     //   },
    //     // }
    //   );
    //   console.log("came out of  get response", response);
    //   return response.data;
    // }catch (e ){
    //   console.log("inside catchs ", e);
    //   throw { message: e.response.data };
    // }
  }
);

const initialState = {
  fetchData: {
    fetchTranscationRecieptSummaryData: [],
    roomAvailabilityDataFetchMode: statusCodes.IDLE,
  },
};
const roomAvailabilitySlice = createSlice({
  name: "roomAvailability   ",
  initialState,
  reducers: {
    resetroomAvailabilityState: (states) => {
      states.fetchData.fetchTranscationRecieptSummaryData = [];
      states.fetchData.roomAvailabilityDataFetchMode = statusCodes.IDLE;
    },
  },

  extraReducers: (builder) => {
    builder.addCase(fetchTranscationRecieptSummary.pending, (state) => {
      state.fetchData.roomAvailabilityDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(
      fetchTranscationRecieptSummary.fulfilled,
      (state, action) => {
        state.fetchData.fetchTranscationRecieptSummaryData = action.payload;
        state.fetchData.roomAvailabilityDataFetchMode = statusCodes.SUCCESS;
      }
    );
    builder.addCase(
      fetchTranscationRecieptSummary.rejected,
      (state, action) => {
        // state.fetchData.fetchTranscationRecieptSummaryData =
        //   action.error.message;
        state.fetchData.roomAvailabilityDataFetchMode = statusCodes.ERROR;
      }
    );
  },
});
export const { resetroomAvailabilityState } = roomAvailabilitySlice.actions;
export default roomAvailabilitySlice.reducer;
