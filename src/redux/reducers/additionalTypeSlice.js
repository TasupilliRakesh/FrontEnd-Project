import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchAdditionalType = createAsyncThunk(
  "additionalType/get",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(`${endpoints.additionalget}/${hotelId}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postAdditionalType = createAsyncThunk(
  "additionalType/post",
  async (additionalTypePostJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const { hotelId } = getAuthData();
      const response = await axios.post(
        // get the bookingId from the reservation page
        `${endpoints.additionalpost}?bookingId=${additionalTypePostJSON.bookingId}&hotelId=${hotelId}`,
        additionalTypePostJSON,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);
export const updateAdditionalType = createAsyncThunk(
  "additionalType/put",
  async (additionalTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.additionalupdate}?additionalServiceId=${additionalTypeUpdateJSON.additionalId}`,
        additionalTypeUpdateJSON,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);
export const deleteAdditionalType = createAsyncThunk(
  "additionalType/delete",
  async (additionalTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.additionaldelete}?id=${additionalTypeDeleteId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchAdditionalTypeData: [],
    additionalTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postAdditionalTypeData: [],
    additionalTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putAdditionalTypeData: [],
    additionalTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteAdditionalTypeData: [],
    additionalTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const additionalTypeSlice = createSlice({
  name: "additionalType",
  initialState,
  reducers: {
    resetAdditionalReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchAdditionalType.pending, (state) => {
      state.fetchData.additionalTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchAdditionalType.fulfilled, (state, action) => {
      state.fetchData.fetchAdditionalTypeData = action.payload;
      state.fetchData.additionalTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchAdditionalType.rejected, (state, action) => {
      state.fetchData.fetchAdditionalTypeData = action.error.message;
      state.fetchData.additionalTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postAdditionalType.pending, (state) => {
      state.postData.additionalTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postAdditionalType.fulfilled, (state, action) => {
      state.postData.postAdditionalTypeData = action.payload;
      state.postData.additionalTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postAdditionalType.rejected, (state, action) => {
      state.postData.postAdditionalTypeData = action.error.message;
      state.postData.additionalTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteAdditionalType.pending, (state) => {
      state.deleteData.additionalTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteAdditionalType.fulfilled, (state, action) => {
      state.deleteData.deleteAdditionalTypeData = action.payload;
      state.deleteData.additionalTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteAdditionalType.rejected, (state, action) => {
      state.deleteData.deleteAdditionalTypeData = action.error.message;
      state.deleteData.additionalTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateAdditionalType.pending, (state) => {
      state.putData.additionalTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateAdditionalType.fulfilled, (state, action) => {
      state.putData.putAdditionalTypeData = action.payload;
      state.putData.additionalTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateAdditionalType.rejected, (state, action) => {
      state.putData.putAdditionalTypeData = action.error.message;
      state.putData.additionalTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export const { resetAdditionalReducers } = additionalTypeSlice.actions;
export default additionalTypeSlice.reducer;
