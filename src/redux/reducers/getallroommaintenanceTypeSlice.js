import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

export const fetchGetallroommaintenanceTypeget = createAsyncThunk(
  "getallroommaintenanceTypeget/get",
  async () => {
    // console.log('getallroommaintenance........', getallroomsTypeUpdateJSON)
    try {
      const {hotelId} = getAuthData();
      const response = await axios.get(`${endpoints.getallroommaintenanceget}?hotelId=${hotelId}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchGetallroommaintenancegetTypeData: [],
    getallroommaintenancegetTypeDataFetchStatus: statusCodes.IDLE,
  },
};

// Slice
const getallroommaintenancegetTypeSlice = createSlice({
  name: "getallroommaintenancegetType",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchGetallroommaintenanceTypeget.pending, (state) => {
        state.fetchData.getallroommaintenancegetTypeDataFetchStatus =
          statusCodes.LOADING;
      })
      .addCase(fetchGetallroommaintenanceTypeget.fulfilled, (state, action) => {
        state.fetchData.fetchGetallroommaintenancegetTypeData = action.payload;
        state.fetchData.getallroommaintenancegetTypeDataFetchStatus =
          statusCodes.SUCCESS;
      })
      .addCase(fetchGetallroommaintenanceTypeget.rejected, (state, action) => {
        state.fetchData.fetchGetallroommaintenancegetTypeData = action.payload;
        state.fetchData.getallroommaintenancegetTypeDataFetchStatus =
          statusCodes.ERROR;
      });
  },
});

export default getallroommaintenancegetTypeSlice.reducer;
