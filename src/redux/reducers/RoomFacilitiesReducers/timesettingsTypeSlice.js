import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchTimeType = createAsyncThunk("TimeType/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getTimeSettingsTypeEndpoint}/${hotelId}`);
    // console.log("the time purpose get response", response);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postTimeType = createAsyncThunk(
  "timeType/post",
  async (timeTypePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postTimeSettingsTypeEndpoint}?hotelId=${hotelId}`,
        { timeSet: timeTypePostJSON.timeSet }, {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
        
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const updateTimeType = createAsyncThunk(
  "timeType/put",
  async (timeTypeUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateTimeSettingsTypeEndpoint}?timeSettingId=${timeTypeUpdateJSON.timeId}`,
        { timeSet: timeTypeUpdateJSON.timeSet }, {
          headers: {
            Authorization:
              `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const deleteTimeType = createAsyncThunk(
  "timeType/delete",
  async (timeTypeDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteTimeSettingsTypeEndpoint}?timeSettingId=${timeTypeDeleteId}`, {
          headers: {
            Authorization:
              `Bearer ${userData.token}`,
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
    fetchTimeTypeData: [],
    timeTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postTimeTypeData: [],
    timeTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putTimeTypeData: [],
    timeTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteTimeTypeData: [],
    timeTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const visitingTypeSlice = createSlice({
  name: "timeType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchTimeType.pending, (state) => {
      state.fetchData.timeTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchTimeType.fulfilled, (state, action) => {
      state.fetchData.fetchTimeTypeData = action.payload;
      state.fetchData.timeTypeDataFetchStatus = statusCodes.SUCCESS;
      // console.log(".....d.d..d", action.payload)
    });
    builder.addCase(fetchTimeType.rejected, (state, action) => {
      state.fetchData.fetchTimeTypeData = action.error.message;
      state.fetchData.timeTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postTimeType.pending, (state) => {
      state.postData.timeTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postTimeType.fulfilled, (state, action) => {
      state.postData.postTimeTypeData = action.payload;
      state.postData.timeTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postTimeType.rejected, (state, action) => {
      state.postData.postTimeTypeData = action.error.message;
      state.postData.timeTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteTimeType.pending, (state) => {
      state.deleteData.timeTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteTimeType.fulfilled, (state, action) => {
      state.deleteData.deleteTimeTypeData = action.payload;
      state.deleteData.timeTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteTimeType.rejected, (state, action) => {
      state.deleteData.deleteTimeTypeData = action.error.message;
      state.deleteData.timeTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateTimeType.pending, (state) => {
      state.putData.timeTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateTimeType.fulfilled, (state, action) => {
      state.putData.putTimeTypeData = action.payload;
      state.putData.timeTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateTimeType.rejected, (state, action) => {
      state.putData.putTimeTypeData = action.error.message;
      state.putData.timeTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default visitingTypeSlice.reducer;
