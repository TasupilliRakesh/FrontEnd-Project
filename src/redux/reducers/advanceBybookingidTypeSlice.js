import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

export const fetchAdvanceByBookingId = createAsyncThunk(
  "advanceDetailsByBookingId/get",
  async (bookingId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.get(
        `${endpoints.advanceDetailsGetById}/${bookingId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchAdvanceByBookingIdData: [],
  advancebookingTypeDataFetchStatus: statusCodes.IDLE,
  fetchAdvanceByBookingIdError: "",
};

const advanceByBookingIdSlice = createSlice({
  name: "advanceDetailsByBookingId",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchAdvanceByBookingId.pending, (state) => {
      state.fetchAdvanceByBookingIdData = [];
      state.advancebookingTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchAdvanceByBookingId.fulfilled, (state, action) => {
      state.fetchAdvanceByBookingIdData = action.payload;
      state.advancebookingTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchAdvanceByBookingId.rejected, (state, action) => {
      state.fetchAdvanceByBookingIdError = action.error.message;
      state.advancebookingTypeDataFetchStatus = statusCodes.ERROR;
    });
  },
});

export default advanceByBookingIdSlice.reducer;
