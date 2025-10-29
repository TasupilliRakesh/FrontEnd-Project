import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchAdditionalBookingType = createAsyncThunk(
  "additionalbookingType/get",
  async (additionalbookingTypeGetJson) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.get(
        `${endpoints.additionalGetByBookingId}?bookingId=${additionalbookingTypeGetJson}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchadditionalBookingTypeData: [],
    additionalbookingTypeDataFetchStatus: statusCodes.IDLE,
  },
};

const additionalbookingTypeSlice = createSlice({
  name: "additionalbookingType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchAdditionalBookingType.pending, (state) => {
      state.fetchData.fetchadditionalBookingTypeData = [];
      state.fetchData.additionalbookingTypeDataFetchStatus =
        statusCodes.LOADING;
    });
    builder.addCase(fetchAdditionalBookingType.fulfilled, (state, action) => {
      state.fetchData.fetchadditionalBookingTypeData = action.payload;
      state.fetchData.additionalbookingTypeDataFetchStatus =
        statusCodes.SUCCESS;
    });
    builder.addCase(fetchAdditionalBookingType.rejected, (state, action) => {
      state.fetchData.fetchadditionalBookingTypeData = action.error.message;
      state.fetchData.additionalbookingTypeDataFetchStatus = statusCodes.ERROR;
    });
  },
});

export default additionalbookingTypeSlice.reducer;
