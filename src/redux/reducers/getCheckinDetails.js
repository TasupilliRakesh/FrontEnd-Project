import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

export const fetchCheckInDetailsByBookingId = createAsyncThunk(
  "checkInDetailsByBookingId/get",
  async (bookingId) => {
    try {
      const response = await axios.get(
        `${endpoints.getCheckInByBookingIdEndpoint}/${bookingId}`
      );
      return response.data.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  checkInDetailsData: {},
  checkInDetailsFetchStatus: statusCodes.IDLE,
  checkInDetailsError: "",
};

const getCheckInDetailsSlice = createSlice({
  name: "checkInDetailsByBookingId",
  initialState,
  reducers: {
    resetCheckInDetails: (state) => {
      state.checkInDetailsData = {};
      state.checkInDetailsFetchStatus = statusCodes.IDLE;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCheckInDetailsByBookingId.pending, (state) => {
      state.checkInDetailsFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(
      fetchCheckInDetailsByBookingId.fulfilled,
      (state, action) => {
        state.checkInDetailsData = action.payload;
        state.checkInDetailsFetchStatus = statusCodes.SUCCESS;
      }
    );
    builder.addCase(
      fetchCheckInDetailsByBookingId.rejected,
      (state, action) => {
        state.checkInDetailsData = {};
        state.checkInDetailsError = action.error.message;
        state.checkInDetailsFetchStatus = statusCodes.ERROR;
      }
    );
  },
});

export const { resetTariffDetails } = getCheckInDetailsSlice.actions;
export default getCheckInDetailsSlice.reducer;
