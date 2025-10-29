import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchVerificationType = createAsyncThunk(
  "verification/get",
  async (verificationtakon) => {
    try {
      const response = await axios.get(
        `${endpoints.verificationget}?token=${verificationtakon}`
      );

      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchverificationTypeData: [],
    verificationTypeDataFetchStatus: statusCodes.IDLE,
  },
};

const verificationTypeSlice = createSlice({
  name: "verificationType",
  initialState,
  reducers: {
    resetVerificationReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchVerificationType.pending, (state) => {
      state.fetchData.verificationTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchVerificationType.fulfilled, (state, action) => {
      state.fetchData.fetchverificationTypeData = action.payload;
      state.fetchData.verificationTypeDataFetchStatus = statusCodes.SUCCESS;
      localStorage.setItem("registration data", JSON.stringify(action.payload));
    });
    builder.addCase(fetchVerificationType.rejected, (state, action) => {
      state.fetchData.fetchverificationTypeData = action.error.message;
      state.fetchData.verificationTypeDataFetchStatus = statusCodes.ERROR;
    });
  },
});
export const { resetVerificationReducers } = verificationTypeSlice.actions;

export default verificationTypeSlice.reducer;
