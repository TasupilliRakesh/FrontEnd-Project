import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
//import statusCodes from "../../utils/statusCodes";

import axios from "axios";
import statusCodes from "../../utils/statusCodes";
import endpoints from "../../components/endpoints/endpoints";
//import {Response }from  "../responses";
const initialState = {
  checkInRollBackError: "",
  checkInRollBackStatus: statusCodes.IDLE,
};
const rollbackFromCheckInSlice = createSlice({
  name: "rollback",
  initialState,
  reducers: {
    resetRollBackStatus: (state) => {
      state.checkInRollBackStatus = statusCodes.IDLE;
      state.checkInRollBackError = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(rollbackCheckIn.pending, (state) => {
        state.checkInRollBackStatus = statusCodes.LOADING;
      })
      .addCase(rollbackCheckIn.fulfilled, (state) => {
        state.checkInRollBackStatus = statusCodes.SUCCESS;
      })
      .addCase(rollbackCheckIn.rejected, (state, action) => {
        state.checkInRollBackError = action.error.message;
        state.checkInRollBackStatus = statusCodes.ERROR;
      });
  },
});
export const rollbackCheckIn = createAsyncThunk(
  "rollback/delete",
  async (bookingId) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const PaymentsCardsDetails = await axios.delete(
        `${endpoints.rollBackFromCheckInEndpoint}/${bookingId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
        //Response
      );
      return PaymentsCardsDetails.data;
    } catch (error) {
      const errorPayload = {
        message: error.response.data.message,
      };
      throw errorPayload;
    }
  }
);

export const { resetRollBackStatus } = rollbackFromCheckInSlice.actions;
export default rollbackFromCheckInSlice.reducer;
