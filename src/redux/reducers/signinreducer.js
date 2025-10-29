import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";

// const token = "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJSYWtlc2giLCJpYXQiOjE3NDU1NzE4OTMsImV4cCI6MTc0NTU4OTg5M30.77A8zkZBxDnYKNvZ__5HV9wgvJlUBBLkbioceEEBLe0";
export const postLoginData = createAsyncThunk(
  "authpostsignin/post",
  async (postdata) => {
    try {
      const response = await axios.post(
        `${endpoints.login}`,
        postdata
        // {
        //   headers: {
        //     Authorization: `Bearer ${token}`,
        //   },
        // }
      );

      return response.data;
    } catch (error) {
      localStorage.setItem("loginError", JSON.stringify(error.response.data));
      throw { message: error?.response?.data?.message || "Error occured during login" };
    }
  }
);

const initialState = {
  postsave: [],
  isLoading: false,
  isSuccess: false,
  error: null,
};

const authpostsignin = createSlice({
  name: "postLogin",
  initialState,
  reducers: {
    resetSignInReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(postLoginData.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(postLoginData.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.postsave = action.payload;
        localStorage.setItem("loginData", JSON.stringify(action.payload));
      })
      .addCase(postLoginData.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || "Failed to save for later";
      });
  },
});

export const { resetSignInReducers } = authpostsignin.actions;
export default authpostsignin.reducer;
