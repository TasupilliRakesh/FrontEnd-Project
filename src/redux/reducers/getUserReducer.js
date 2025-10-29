import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import endpoints from "../../components/endpoints/endpoints";
//import statusCodes from "../../utils/statusCodes";

import axios from "axios";
import { getAuthData } from "../../utils/userData";
//import {Response }from  "../responses";
const userData = JSON.parse(localStorage.getItem("loginData"));

const initialState = {
  getAllUserDetails: [],
  getAllCouponsVouchersStatus: "idle",
};
const getAllUser = createSlice({
  name: "getAllUser   ",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllUser.pending, (state) => {
        state.getAllCouponsVouchersStatus = "LOADING";
      })
      .addCase(fetchAllUser.fulfilled, (state, action) => {
        state.getAllUserDetails = action.payload;
        state.getAllCouponsVouchersStatus = "SUCCESS";
      })
      .addCase(fetchAllUser.rejected, (state, action) => {
        state.getAllCouponsVouchersStatus = "ERROR";
        state.getAllUserDetails = action.error;
      });
  },
});

export const fetchAllUser = createAsyncThunk("fetchAllUser/get", async () => {
  try {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    const { hotelId } = getAuthData();
    const UserDetails = await axios.get(
      // "https://hotel.nssorg.com/NSS/users/getAllUsersList",
      `${endpoints.adduserget}?hotelId=${hotelId}`,
      {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      }
      //Response
    );
    // console.log("printing out ", UserDetails);
    return UserDetails.data;
  } catch (error) {
    const errorPayload = {
      message: error.response.data.message,
    };
    throw errorPayload;
  }
});
export default getAllUser.reducer;
