import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

export const fetchGetallroommaintenanceType = createAsyncThunk(
  "roommaintenanceType/get",
  async () => {
    try {
      //   const userData = JSON.parse(localStorage.getItem("loginData"));
      const {hotelId} = getAuthData();
      const response = await axios.get(`${endpoints.roommaintenanceget}?hotelId=${hotelId}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);
export const postGetallroommaintenanceType = createAsyncThunk(
  "roommaintenancepostType/post",
  async (roommaintenancepostTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const {hotelId} = getAuthData();
      const response = await axios.post(
        `${endpoints.roommaintenancepost}?roomNo=${roommaintenancepostTypeUpdateJSON.roomNumber}&hotelId=${hotelId}`,
        roommaintenancepostTypeUpdateJSON,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      // console.log('poste', e);
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchRoommaintenanceTypeData: [],
    roommaintenanceTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postRoommaintenanceTypeData: [],
    roommaintenanceTypeDataPostStatus: statusCodes.IDLE,
  },
};

const roommaintenancepostTypeSlice = createSlice({
  name: "roommaintenancepostType",
  initialState,
  reducers: {
    resetMaintenanceTypeReducer: () => initialState
  },
  extraReducers: (builder) => {
    builder;
    builder.addCase(fetchGetallroommaintenanceType.pending, (state) => {
      state.fetchData.roommaintenanceTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(
      fetchGetallroommaintenanceType.fulfilled,
      (state, action) => {
        state.fetchData.fetchRoommaintenanceTypeData = action.payload;
        state.fetchData.roommaintenanceTypeDataFetchStatus =
          statusCodes.SUCCESS;
      }
    );
    builder
      .addCase(fetchGetallroommaintenanceType.rejected, (state, action) => {
        state.fetchData.fetchRoomshiftTypeData = action.error.message;
        state.fetchData.roommaintenanceTypeDataFetchStatus = statusCodes.ERROR;
      })
      .addCase(postGetallroommaintenanceType.pending, (state) => {
        state.postData.roommaintenanceTypeDataPostStatus = statusCodes.LOADING;
      })
      .addCase(postGetallroommaintenanceType.fulfilled, (state, action) => {
        state.postData.postRoommaintenanceTypeData = action.payload;
        state.postData.roommaintenanceTypeDataPostStatus = statusCodes.SUCCESS;
      })
      .addCase(postGetallroommaintenanceType.rejected, (state, action) => {
        state.postData.postRoommaintenanceTypeData = action.payload;
        state.postData.roommaintenanceTypeDataPostStatus = statusCodes.ERROR;
      });
  },
});
export const {resetMaintenanceTypeReducer} = roommaintenancepostTypeSlice.actions;
export default roommaintenancepostTypeSlice.reducer;
