import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";

const { token } = getAuthData();

export const fetchState = createAsyncThunk("state/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(
      `${endpoints.getStateEndpoint}/${hotelId}`
    );
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postState = createAsyncThunk(
  "state/post",
  async (statePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postStateEndpoint}?hotelId=${hotelId}`,
        statePostJSON,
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

export const updateState = createAsyncThunk(
  "state/put",
  async (stateUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateStateEndpoint}?stateId=${stateUpdateJSON.stateId}`,
        stateUpdateJSON,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data.message };
    }
  }
);

export const deleteState = createAsyncThunk("state/delete", async (stateId) => {
  try {
    const response = await axios.delete(
      `${endpoints.deleteStateEndpoint}?stateId=${stateId}`,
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
});

const initialState = {
  fetchData: {
    fetchStateData: [],
    stateDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postStateData: [],
    stateDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putStateData: [],
    stateDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteStateData: [],
    stateDataDeleteStatus: statusCodes.IDLE,
  },
};

const stateSlice = createSlice({
  name: "state",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchState.pending, (state) => {
      state.fetchData.stateDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchState.fulfilled, (state, action) => {
      state.fetchData.fetchStateData = action.payload;
      state.fetchData.stateDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchState.rejected, (state, action) => {
      state.fetchData.fetchStateData = action.error.message;
      state.fetchData.stateDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postState.pending, (state) => {
      state.postData.stateDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postState.fulfilled, (state, action) => {
      state.postData.postStateData = action.payload;
      state.postData.stateDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postState.rejected, (state, action) => {
      state.postData.postStateData = action.error.message;
      state.postData.stateDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteState.pending, (state) => {
      state.deleteData.stateDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteState.fulfilled, (state, action) => {
      state.deleteData.deleteStateData = action.payload;
      state.deleteData.stateDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteState.rejected, (state, action) => {
      state.deleteData.deleteStateData = action.error.message;
      state.deleteData.stateDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateState.pending, (state) => {
      state.putData.stateDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateState.fulfilled, (state, action) => {
      state.putData.putStateData = action.payload;
      state.putData.stateDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateState.rejected, (state, action) => {
      state.putData.putStateData = action.error.message;
      state.putData.stateDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default stateSlice.reducer;
