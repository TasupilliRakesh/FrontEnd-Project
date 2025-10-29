import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// GET
export const fetchHoteliconType = createAsyncThunk(
  "hoteliconType/get",
  async (hotelRegistrationId) => {
    try {
      const response = await axios.get(
        `${endpoints.hoteliconget}?hotelId=${hotelRegistrationId}`
      );
      return response.data;
    } catch (e) {
      throw { message: e?.response?.data || e.message };
    }
  }
);

export const postHoteliconType = createAsyncThunk(
  "hoteliconType/post",
  async (formData) => {
    try {
      // console.log("Came into post hotel icon");
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.post(endpoints.hoteliconpost, formData, {
        headers: {
          Authorization: `Bearer ${userData.token}`
        },
      });
      return response.data;
    } catch (e) {
      // console.log('error while uploading', e)
      throw { message: e?.response?.data || e.message };
    }
  }
);

const initialState = {
  fetchData: {
    fetchhoteliconTypeData: [],
    hoteliconTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    posthoteliconTypeData: [],
    hoteliconTypeDataPostStatus: statusCodes.IDLE,
  },
};

const hoteliconTypeSlice = createSlice({
  name: "hoteliconType",
  initialState,
  reducers: {
    resethoteliconReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHoteliconType.pending, (state) => {
        state.fetchData.hoteliconTypeDataFetchStatus = statusCodes.LOADING;
      })
      .addCase(fetchHoteliconType.fulfilled, (state, action) => {
        state.fetchData.fetchhoteliconTypeData = action.payload;
        state.fetchData.hoteliconTypeDataFetchStatus = statusCodes.SUCCESS;
      })
      .addCase(fetchHoteliconType.rejected, (state, action) => {
        state.fetchData.fetchhoteliconTypeData = [];
        state.fetchData.hoteliconTypeDataFetchStatus = statusCodes.ERROR;
      })
      .addCase(postHoteliconType.pending, (state) => {
        state.postData.hoteliconTypeDataPostStatus = statusCodes.LOADING;
      })
      .addCase(postHoteliconType.fulfilled, (state, action) => {
        state.postData.posthoteliconTypeData = action.payload;
        state.postData.hoteliconTypeDataPostStatus = statusCodes.SUCCESS;
      })
      .addCase(postHoteliconType.rejected, (state, action) => {
        state.postData.posthoteliconTypeData = [];
        state.postData.hoteliconTypeDataPostStatus = statusCodes.ERROR;
      });
  },
});

export const { resethoteliconReducers } = hoteliconTypeSlice.actions;
export default hoteliconTypeSlice.reducer;
