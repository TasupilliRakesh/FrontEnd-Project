import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
//import statusCodes from "../../utils/statusCodes";

import axios from "axios";
import statusCodes from "../../utils/statusCodes";
import endpoints from "../../components/endpoints/endpoints";
//import {Response }from  "../responses";
const initialState = {
  checkOutRollBackError: "",
  checkOutRollBackStatus: statusCodes.IDLE,
};
const rollbackFromCheckOutSlice = createSlice({
  name: "rollbackCheckout",
  initialState,
  reducers: {
    resetCheckOutRollBackStatus: (state) => {
      state.checkOutRollBackStatus = statusCodes.IDLE;
      state.checkOutRollBackError = "";
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(rollbackCheckOut.pending, (state) => {
        state.checkOutRollBackStatus = statusCodes.LOADING;
      })
      .addCase(rollbackCheckOut.fulfilled, (state) => {
        state.checkOutRollBackStatus = statusCodes.SUCCESS;
      })
      .addCase(rollbackCheckOut.rejected, (state, action) => {
        state.checkOutRollBackError = action.error.message;
        state.checkOutRollBackStatus = statusCodes.ERROR;
      });
  },
});
export const rollbackCheckOut = createAsyncThunk(
  "rollbackCheckout/delete",
  async (bookingId) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const PaymentsCardsDetails = await axios.delete(
        `${endpoints.rollBackFromCheckOutEndpoint}/${bookingId}`,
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

export const { resetCheckOutRollBackStatus } =
  rollbackFromCheckOutSlice.actions;
export default rollbackFromCheckOutSlice.reducer;
