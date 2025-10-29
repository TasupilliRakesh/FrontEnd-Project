import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const postForgotType = createAsyncThunk("email/post", async (email) => {
  try {
    const response = await axios.post(endpoints.forgotpost, email);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

const initialState = {
  postData: {
    postemailTypeData: [],
    emailTypeDataPostStatus: statusCodes.IDLE,
  },
};

const emailTypeSlice = createSlice({
  name: "emailType",
  initialState,
  reducers: {
    resetEmailReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(postForgotType.pending, (state) => {
      state.postData.emailTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postForgotType.fulfilled, (state, action) => {
      state.postData.postemailTypeData = action.payload;
      state.postData.emailTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postForgotType.rejected, (state, action) => {
      state.postData.postemailTypeData = action.error.message;
      state.postData.emailTypeDataPostStatus = statusCodes.ERROR;
    });
  },
});
export const { resetEmailReducers } = emailTypeSlice.actions;

export default emailTypeSlice.reducer;
