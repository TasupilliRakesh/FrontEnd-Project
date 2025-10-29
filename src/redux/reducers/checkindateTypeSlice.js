import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchCheckindateType = createAsyncThunk(
  "checkindate/dateget",
  async (checkingetdate) => {
    try {
      const {hotelId} = getAuthData();
      const response = await axios.get(
        `${endpoints.checkindate}?date=${checkingetdate.date}&hotelId=${hotelId}`
      );    
      return response.data;
      //   || { data: [] };
      //   response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchcheckindateTypeData: [],
    // { data: [] },
    // [],
    checkindateTypeDataFetchStatus: statusCodes.IDLE,
  },
};

const checkindateTypeSlice = createSlice({
  name: "checkindateType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchCheckindateType.pending, (state) => {
      state.fetchData.checkindateTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchCheckindateType.fulfilled, (state, action) => {
      state.fetchData.fetchcheckindateTypeData = action.payload;
      state.fetchData.checkindateTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchCheckindateType.rejected, (state, action) => {
      state.fetchData.fetchcheckindateTypeData = action.error.message;
      //   { data: [] };
      //   action.error.message;
      state.fetchData.checkindateTypeDataFetchStatus = statusCodes.ERROR;
    });
  },
});

export default checkindateTypeSlice.reducer;
