import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchHotelnameType = createAsyncThunk(
  "hotelname/get",
  async () => {
    try {
      const userData = getAuthData();
    const { hotelId } = userData;
      const response = await axios.get(`${endpoints.hotelnameget}/${hotelId}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postHotelnameType = createAsyncThunk(
  "hotelnameType/post",
  async (hotelnameTypePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.hotelnamepost}?hotelId=${hotelId}`,
        hotelnameTypePostJSON,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const updateHotelnameType = createAsyncThunk(
  "hotelnameType/put",
  async (hotelnameTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.hotelnameupdate}/${hotelnameTypeUpdateJSON.hotelId}`,
        hotelnameTypeUpdateJSON,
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

export const deleteHotelnameType = createAsyncThunk(
  "hotelnameType/delete",
  async (hotelnameTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.hotelnamedelete}/${hotelnameTypeDeleteId}`,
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
    fetchHotelnameTypeData: [],
    hotelnameTypeDataFetchStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteHotelnameTypeData: [],
    hotelnameTypeDataDeleteStatus: statusCodes.IDLE,
  },
  putData: {
    putHotelnameTypeData: [],
    hotelnameTypeDataPutStatus: statusCodes.IDLE,
  },
  postData: {
    postHotelnameTypeData: [],
    hotelnameTypeDataPostStatus: statusCodes.IDLE,
  },
};

const hotelnameTypeSlice = createSlice({
  name: "hotelnameType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchHotelnameType.pending, (state) => {
      state.fetchData.hotelnameTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchHotelnameType.fulfilled, (state, action) => {
      state.fetchData.fetchHotelnameTypeData = action.payload;
      state.fetchData.hotelnameTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchHotelnameType.rejected, (state, action) => {
      state.fetchData.fetchHotelnameTypeData = action.error.message;
      state.fetchData.hotelnameTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteHotelnameType.pending, (state) => {
      state.deleteData.hotelnameTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteHotelnameType.fulfilled, (state, action) => {
      state.deleteData.deleteHotelnameTypeData = action.payload;
      state.deleteData.hotelnameTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteHotelnameType.rejected, (state, action) => {
      state.deleteData.deleteHotelnameTypeData = action.error.message;
      state.deleteData.hotelnameTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(postHotelnameType.pending, (state) => {
      state.postData.hotelnameTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postHotelnameType.fulfilled, (state, action) => {
      state.postData.postHotelnameTypeData = action.payload;
      state.postData.hotelnameTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postHotelnameType.rejected, (state, action) => {
      state.postData.postHotelnameTypeData = action.error.message;
      state.postData.hotelnameTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(updateHotelnameType.pending, (state) => {
      state.putData.hotelnameTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateHotelnameType.fulfilled, (state, action) => {
      state.putData.putHotelnameTypeData = action.payload;
      state.putData.hotelnameTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateHotelnameType.rejected, (state, action) => {
      state.putData.putHotelnameTypeData = action.error.message;
      state.putData.hotelnameTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default hotelnameTypeSlice.reducer;
