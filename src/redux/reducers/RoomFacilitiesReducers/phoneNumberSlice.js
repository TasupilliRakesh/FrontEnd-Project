import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchPhoneNo = createAsyncThunk("phoneNo/get", async () => {
  try {
    const response = await axios.get(endpoints.getPhoneNoEndpoint);
    return response.data.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postPhoneNo = createAsyncThunk(
  "phoneNo/post",
  async (phoneNoPostJSON) => {
    try {
      const response = await axios.post(
        endpoints.postPhoneNoEndpoint,
        phoneNoPostJSON,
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

export const updatePhoneNo = createAsyncThunk(
  "phoneNo/put",
  async (phoneNoUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updatePhoneNoEndpoint}?phoneId=${phoneNoUpdateJSON.phoneNumberId}`,
        phoneNoUpdateJSON,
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

export const deletePhoneNo = createAsyncThunk(
  "phoneNo/delete",
  async (phoneNoDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deletePhoneNoEndpoint}?phoneId=${phoneNoDeleteId}`,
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
const initialState = {
  fetchData: {
    fetchPhoneNoData: [],
    phoneNoDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postPhoneNoData: [],
    phoneNoDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putPhoneNoData: [],
    phoneNoDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deletePhoneNoData: [],
    phoneNoDataDeleteStatus: statusCodes.IDLE,
  },
};

const phoneNoSlice = createSlice({
  name: "phoneNo",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchPhoneNo.pending, (state) => {
      state.fetchData.phoneNoDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchPhoneNo.fulfilled, (state, action) => {
      state.fetchData.fetchPhoneNoData = action.payload;
      state.fetchData.phoneNoDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchPhoneNo.rejected, (state, action) => {
      state.fetchData.fetchPhoneNoData = action.error.message;
      state.fetchData.phoneNoDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postPhoneNo.pending, (state) => {
      state.postData.phoneNoDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postPhoneNo.fulfilled, (state, action) => {
      state.postData.postPhoneNoData = action.payload;
      state.postData.phoneNoDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postPhoneNo.rejected, (state, action) => {
      state.postData.postPhoneNoData = action.error.message;
      state.postData.phoneNoDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deletePhoneNo.pending, (state) => {
      state.deleteData.phoneNoDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deletePhoneNo.fulfilled, (state, action) => {
      state.deleteData.deletePhoneNoData = action.payload;
      state.deleteData.phoneNoDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deletePhoneNo.rejected, (state, action) => {
      state.deleteData.deletePhoneNoData = action.error.message;
      state.deleteData.phoneNoDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updatePhoneNo.pending, (state) => {
      state.putData.phoneNoDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updatePhoneNo.fulfilled, (state, action) => {
      state.putData.putPhoneNoData = action.payload;
      state.putData.phoneNoDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updatePhoneNo.rejected, (state, action) => {
      state.putData.putPhoneNoData = action.error.message;
      state.putData.phoneNoDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default phoneNoSlice.reducer;
