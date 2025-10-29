import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const postResetpasswordType = createAsyncThunk(
  "password/post",
  async (password) => {
    try {
      const response = await axios.post(endpoints.resetpassword, password);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  postData: {
    postpasswordTypeData: [],
    passwordTypeDataPostStatus: statusCodes.IDLE,
  },
};

const passwordTypeSlice = createSlice({
  name: "passwordType",
  initialState,
  reducers: {
    resetPasswordReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(postResetpasswordType.pending, (state) => {
      state.postData.passwordTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postResetpasswordType.fulfilled, (state, action) => {
      state.postData.postpasswordTypeData = action.payload;
      state.postData.passwordTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postResetpasswordType.rejected, (state, action) => {
      state.postData.postpasswordTypeData = action.error.message;
      state.postData.passwordTypeDataPostStatus = statusCodes.ERROR;
    });
  },
});
export const { resetPasswordReducers } = passwordTypeSlice.actions;

export default passwordTypeSlice.reducer;
