import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import statusCodes from "../../utils/statusCodes";
import endpoints from "../../components/endpoints/endpoints";
export const fetchLatestBookingDetails = createAsyncThunk(
  "latestBookingDetails/get",
  async (bookingId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const reservationDetails = await axios.get(
        `${endpoints.getReservationDetailsByBookingId}/${bookingId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      const advanceDetails = await axios.get(
        `${endpoints.advanceDetailsGetById}/${bookingId}`
      );

      const finalData = {
        ...reservationDetails.data.data,
        advanceAmount:
          advanceDetails.data.data.grossAmount -
          advanceDetails.data.data.remainingBalance,
        balance: advanceDetails.data.data.remainingBalance,
      };
      return finalData;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  latestBookingDetailsData: [],
  latestBookingDetailsFetchStatus: statusCodes.IDLE,
};

const latestBookingDetailsSlice = createSlice({
  name: "latestBookingDetails",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchLatestBookingDetails.pending, (state) => {
      state.latestBookingDetailsData = [];
      state.latestBookingDetailsFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchLatestBookingDetails.fulfilled, (state, action) => {
      state.latestBookingDetailsData = action.payload;
      state.latestBookingDetailsFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchLatestBookingDetails.rejected, (state, action) => {
      state.latestBookingDetailsData = action.error.message;
      state.latestBookingDetailsFetchStatus = statusCodes.ERROR;
    });
  },
});

export default latestBookingDetailsSlice.reducer;
