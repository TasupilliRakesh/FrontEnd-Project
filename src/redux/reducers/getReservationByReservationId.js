import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
//import statusCodes from "../../utils/statusCodes";

import axios from "axios";
import statusCodes from "../../utils/statusCodes";
import endpoints from "../../components/endpoints/endpoints";
//import {Response }from  "../responses";

const initialState = {
  reservationDetails: "",
  reservationDetailsFetchStatus: statusCodes.IDLE,
  reservationDetailsFetchError: "",
};

const reservationByIdSlice = createSlice({
  name: "reservationDetails",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchReservationDetails.pending, (state) => {
        state.reservationDetailsFetchStatus = statusCodes.LOADING;
      })
      .addCase(fetchReservationDetails.fulfilled, (state, action) => {
        state.reservationDetails = action.payload;
        state.reservationDetailsFetchStatus = statusCodes.SUCCESS;
      })
      .addCase(fetchReservationDetails.rejected, (state, action) => {
        state.reservationDetailsFetchStatus = statusCodes.ERROR;
        state.reservationDetailsFetchError = action.error;
      });
  },
});

export const fetchReservationDetails = createAsyncThunk(
  "reservationDetails/get",
  async (reservationId) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const response = await axios.get(
        `${endpoints.reservationDetailsById}?id=${reservationId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
            // Axios automatically sets Content-Type: multipart/form-data for FormData
          },
        }
      );
      return response.data.data;
    } catch (error) {
      const errorPayload = {
        message: error.response.data.message,
      };
      throw errorPayload;
    }
  }
);
export default reservationByIdSlice.reducer;
