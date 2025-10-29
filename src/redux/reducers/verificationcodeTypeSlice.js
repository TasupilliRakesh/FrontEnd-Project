import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const postVerificationcodeType = createAsyncThunk(
  "verificationcode/post",
  async (verificationcode) => {
    try {
      const response = await axios.post(endpoints.otppost, verificationcode);

      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  postData: {
    postverificationcodeTypeData: [],
    verificationcodeTypeDataPostStatus: statusCodes.IDLE,
  },
};

const verificationcodeTypeSlice = createSlice({
  name: "verificationcodeType",
  initialState,
  reducers: {
    resetVerificationcodeReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(postVerificationcodeType.pending, (state) => {
      state.postData.verificationcodeTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postVerificationcodeType.fulfilled, (state, action) => {
      state.postData.postverificationcodeTypeData = action.payload;
      state.postData.verificationcodeTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postVerificationcodeType.rejected, (state, action) => {
      state.postData.postverificationcodeTypeData = action.error.message;
      state.postData.verificationcodeTypeDataPostStatus = statusCodes.ERROR;
    });
  },
});
export const { resetVerificationcodeReducers } =
  verificationcodeTypeSlice.actions;

export default verificationcodeTypeSlice.reducer;
