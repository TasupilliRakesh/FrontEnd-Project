import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

export const fetchSidebarType = createAsyncThunk(
  "getsidebarType/get",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(
        `${endpoints.sidebar}?hotelId=${hotelId}`
      );
      // console.log('get all side bar get data final........', response)
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchGetallsidebarTypeData: [],
    getallsidebarTypeDataFetchStatus: statusCodes.IDLE,
  },
};

// Slice
const getallsidebarTypeSlice = createSlice({
  name: "getallsidebarType",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchSidebarType.pending, (state) => {
        state.fetchData.getallsidebarTypeDataFetchStatus = statusCodes.LOADING;
      })
      .addCase(fetchSidebarType.fulfilled, (state, action) => {
        state.fetchData.fetchGetallsidebarTypeData = action.payload;
        state.fetchData.getallsidebarTypeDataFetchStatus = statusCodes.SUCCESS;
        // console.log("...................data",action.payload)
      })
      .addCase(fetchSidebarType.rejected, (state, action) => {
        state.fetchData.fetchGetallsidebarTypeData = action.payload;
        state.fetchData.getallsidebarTypeDataFetchStatus = statusCodes.ERROR;
      });
  },
});

export default getallsidebarTypeSlice.reducer;
