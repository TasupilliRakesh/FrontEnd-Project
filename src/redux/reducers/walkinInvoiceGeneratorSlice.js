import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
//import statusCodes from "../../utils/statusCodes";

import axios from "axios";
import statusCodes from "../../utils/statusCodes";
import endpoints from "../../components/endpoints/endpoints";
//import {Response }from  "../responses";
const userData = JSON.parse(localStorage.getItem("loginData"));
const initialState = {
  invoiceNumberData: "",
  invoiceDataFetchStatus: statusCodes.IDLE,
  invoiceNumberError: "",
};

const walkinInvoiceGeneratorSlice = createSlice({
  name: "invoice",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvoiceNumber.pending, (state) => {
        state.invoiceDataFetchStatus = statusCodes.LOADING;
      })
      .addCase(fetchInvoiceNumber.fulfilled, (state, action) => {
        state.invoiceNumberData = action.payload;
        state.invoiceDataFetchStatus = statusCodes.SUCCESS;
      })
      .addCase(fetchInvoiceNumber.rejected, (state, action) => {
        state.invoiceDataFetchStatus = statusCodes.ERROR;
        state.invoiceNumberError = action.error;
      });
  },
});

export const fetchInvoiceNumber = createAsyncThunk("invoice/get", async () => {
  try {
    // const userData = JSON.parse(localStorage.getItem("loginData"));
    const response = await axios.get(endpoints.getInvoiceNumberEndpoint);
    return response.data.data;
  } catch (error) {
    const errorPayload = {
      message: error.response.data.message,
    };
    throw errorPayload;
  }
});
export default walkinInvoiceGeneratorSlice.reducer;
