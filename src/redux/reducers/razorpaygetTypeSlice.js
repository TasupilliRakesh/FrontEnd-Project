import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchRazorpayType = createAsyncThunk("razorpayType/get", async () => {
  try {
    // const userData = JSON.parse(localStorage.getItem("loginData"));
    const response = await axios.get(endpoints.razorpayget
    );
    // console.log("the razorpay...... get response", response);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});



const initialState = {
  fetchData: {
    fetchrazorpayTypeData: [],
    razorpayTypeDataFetchStatus: statusCodes.IDLE,
  },
};

const razorpayTypeSlice = createSlice({
  name: "razorpayType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchRazorpayType.pending, (state) => {
      state.fetchData.razorpayTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchRazorpayType.fulfilled, (state, action) => {
      state.fetchData.fetchrazorpayTypeData = action.payload;
      state.fetchData.razorpayTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchRazorpayType.rejected, (state, action) => {
      state.fetchData.fetchrazorpayTypeData = action.error.message;
      state.fetchData.razorpayTypeDataFetchStatus = statusCodes.ERROR;
    });
  },
});

export default razorpayTypeSlice.reducer;
