import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import endpoints from "../../components/endpoints/endpoints";
//import statusCodes from "../../utils/statusCodes";

import axios from "axios";
//import {Response }from  "../responses";
const initialState = {
  deleteUserAddDetails: [],
  deleteUserAddStatus: "idle",
};
const deleteUser = createSlice({
  name: "deleteUser",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(deleteUserAdd.pending, (state) => {
        state.deleteUserAddStatus = "LOADING";
      })
      .addCase(deleteUserAdd.fulfilled, (state, action) => {
        state.deleteUserAddDetails = action.payload;

        state.deleteUserAddStatus = "SUCCESS";
      })
      .addCase(deleteUserAdd.rejected, (state, action) => {
        state.deleteUserAddStatus = "ERROR";
        state.deleteUserAddDetails = action.error;
      });
  },
});
export const deleteUserAdd = createAsyncThunk(
  "deleteUserAdd/delete",

  async (username) => {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    try {
      const PaymentsCardsDetails = await axios.delete(
        // `https://hotel.nssorg.com/NSS/users/delete?username=${username}`,
        `${endpoints.adduserdelete}?username=${username}`,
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
export default deleteUser.reducer;
