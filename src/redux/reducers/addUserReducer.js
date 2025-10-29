import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import endpoints from "../../components/endpoints/endpoints";
//import statusCodes from "../../utils/statusCodes";
const userData = JSON.parse(localStorage.getItem("loginData"));

import axios from "axios";
//import {Response }from  "../responses";
const initialState = {
  postUserAddDetails: [],
  postUserAddStatus: "idle   ",
};
const postUser = createSlice({
  name: "postUser   ",
  initialState,

  extraReducers: (builder) => {
    builder
      .addCase(postUserAdd.pending, (state) => {
        state.postUserAddStatus = "LOADING ";
      })
      .addCase(postUserAdd.fulfilled, (state, action) => {
        state.postUserAddDetails = action.payload;

        state.postUserAddStatus = "SUCCESS ";
      })
      .addCase(postUserAdd.rejected, (state, action) => {
        state.postUserAddStatus = "ERROR ";
        state.postUserAddDetails = action.error;
      });
  },
});
export const postUserAdd = createAsyncThunk(
  "postUserAdd   /post   ",

  async (giftCardBalanceJSON) => {
    try {
      const PaymentsCardsDetails = await axios.post(
        // `https://hotel.nssorg.com/NSS/users/add` , giftCardBalanceJSON, {
        `${endpoints.adduserpost}`,
        giftCardBalanceJSON,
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
export default postUser.reducer;
