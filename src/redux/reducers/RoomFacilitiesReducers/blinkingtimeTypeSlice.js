import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchBlinkingTimeType = createAsyncThunk(
  "blinkingtimeType/get",
  async () => {
    const userData = getAuthData();
    const { hotelId } = userData;
    try {
      // const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.get(`${endpoints.getBlinkingTimeTypeEndpoint}/${hotelId}`, {
        headers: {
          Authorization: `Bearer ${userData.token}`,
        },
      });
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postBlinkingTimeType = createAsyncThunk(
  "blinkingtimeType/post",
  async (blinkingtimeTypePostJSON) => {
    try {
      const userData1 = JSON.parse(localStorage.getItem("loginData"));
      const userData = getAuthData();
    const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postBlinkingTimeTypeEndpoint}?hotelId=${hotelId}`,
        { blinkTime: blinkingtimeTypePostJSON.blinkingtimeTypeName },
        {
          headers: {
            Authorization: `Bearer ${userData1.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const updateBlinkingTimeType = createAsyncThunk(
  "blinkingtimeType/put",
  async (blinkingtimeTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.updateBlinkingTimeTypeEndpoint}?blinkId=${blinkingtimeTypeUpdateJSON.blinkId}`,
        { blinkTime: blinkingtimeTypeUpdateJSON.blinkingtimeType },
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

export const deleteBlinkingTimeType = createAsyncThunk(
  "blinkingtimeType/delete",
  async (blinkingtimeTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.deleteBlinkingTimeTypeEndpoint}?blinkId=${blinkingtimeTypeDeleteId}`,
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
    fetchBlinkingTimeTypeData: [],
    blinkingtimeTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postBlinkingTimeTypeData: [],
    blinkingtimeTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putBlinkingTimeTypeTypeData: [],
    blinkingtimeTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteBlinkingTimeTypeData: [],
    blinkingtimeTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const blinkingtimeTypeSlice = createSlice({
  name: "blinkingtimeType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchBlinkingTimeType.pending, (state) => {
      state.fetchData.blinkingtimeTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchBlinkingTimeType.fulfilled, (state, action) => {
      state.fetchData.fetchBlinkingTimeTypeData = action.payload;
      state.fetchData.blinkingtimeTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchBlinkingTimeType.rejected, (state, action) => {
      state.fetchData.fetchBlinkingTimeTypeData = action.error.message;
      state.fetchData.blinkingtimeTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postBlinkingTimeType.pending, (state) => {
      state.postData.blinkingtimeTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postBlinkingTimeType.fulfilled, (state, action) => {
      state.postData.postBlinkingTimeTypeData = action.payload;
      state.postData.blinkingtimeTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postBlinkingTimeType.rejected, (state, action) => {
      state.postData.postBlinkingTimeTypeData = action.error.message;
      state.postData.blinkingtimeTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteBlinkingTimeType.pending, (state) => {
      state.deleteData.blinkingtimeTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteBlinkingTimeType.fulfilled, (state, action) => {
      state.deleteData.deleteBlinkingTimeTypeData = action.payload;
      state.deleteData.blinkingtimeTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteBlinkingTimeType.rejected, (state, action) => {
      state.deleteData.deleteBlinkingTimeTypeData = action.error.message;
      state.deleteData.blinkingtimeTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateBlinkingTimeType.pending, (state) => {
      state.putData.blinkingtimeTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateBlinkingTimeType.fulfilled, (state, action) => {
      state.putData.putBlinkingTimeTypeTypeData = action.payload;
      state.putData.blinkingtimeTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateBlinkingTimeType.rejected, (state, action) => {
      state.putData.putBlinkingTimeTypeTypeData = action.error.message;
      state.putData.blinkingtimeTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default blinkingtimeTypeSlice.reducer;
