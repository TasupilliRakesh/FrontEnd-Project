import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchRoomsType = createAsyncThunk("roomsType/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getRoomsTypeEndpoint}/${hotelId}`);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postRoomsType = createAsyncThunk(
  "roomsType/post",
  async (roomsTypePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postRoomsTypeEndpoint}?hotelId=${hotelId}`,
        roomsTypePostJSON,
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

export const updateRoomsType = createAsyncThunk(
  "roomsType/put",
  async (roomsTypeUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateRoomsTypeEndpoint}?roomTypeId=${roomsTypeUpdateJSON.roomId}`,
        { roomType: roomsTypeUpdateJSON.roomType },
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

export const deleteRoomsType = createAsyncThunk(
  "roomsType/delete",
  async (roomsTypeDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteRoomsTypeEndpoint}?roomTypeId=${roomsTypeDeleteId}`,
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
    fetchRoomsTypeData: [],
    roomsTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postRoomsTypeData: [],
    roomsTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putRoomsTypeData: [],
    roomsTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteRoomsTypeData: [],
    roomsTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const roomsTypeSlice = createSlice({
  name: "roomsType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchRoomsType.pending, (state) => {
      state.fetchData.roomsTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchRoomsType.fulfilled, (state, action) => {
      state.fetchData.fetchRoomsTypeData = action.payload;
      state.fetchData.roomsTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchRoomsType.rejected, (state, action) => {
      state.fetchData.fetchRoomsTypeData = action.error.message;
      state.fetchData.roomsTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postRoomsType.pending, (state) => {
      state.postData.roomsTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postRoomsType.fulfilled, (state, action) => {
      state.postData.postRoomsTypeData = action.payload;
      state.postData.roomsTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postRoomsType.rejected, (state, action) => {
      state.postData.postRoomsTypeData = action.error.message;
      state.postData.roomsTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteRoomsType.pending, (state) => {
      state.deleteData.roomsTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteRoomsType.fulfilled, (state, action) => {
      state.deleteData.deleteRoomsTypeData = action.payload;
      state.deleteData.roomsTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteRoomsType.rejected, (state, action) => {
      state.deleteData.deleteRoomsTypeData = action.error.message;
      state.deleteData.roomsTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateRoomsType.pending, (state) => {
      state.putData.roomsTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateRoomsType.fulfilled, (state, action) => {
      state.putData.putRoomsTypeData = action.payload;
      state.putData.roomsTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateRoomsType.rejected, (state, action) => {
      state.putData.putRoomsTypeData = action.error.message;
      state.putData.roomsTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default roomsTypeSlice.reducer;
