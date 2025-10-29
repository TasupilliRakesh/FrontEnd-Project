import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";

const { token } = getAuthData();

export const fetchRoomsNumber = createAsyncThunk(
  "roomsNumber/get",
  async () => {
    try {
      const userData = getAuthData();
    const { hotelId } = userData;
      const response = await axios.get(`${endpoints.getRoomsNumberEndpoint}/${hotelId}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postRoomsNumber = createAsyncThunk(
  "roomsNumber/post",
  async (roomsNumberPostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postRoomsNumberEndpoint}?hotelId=${hotelId}`,
        roomsNumberPostJSON,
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

export const updateRoomsNumber = createAsyncThunk(
  "roomsNumber/put",
  async (roomsNumberUpdateJSON) => {
    try {
      const response = await axios.put(
        endpoints.updateRoomsNumberEndpoint,
        roomsNumberUpdateJSON,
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

export const deleteRoomsNumber = createAsyncThunk(
  "roomsNumber/delete",
  async (roomNumber) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteRoomsNumberEndpoint}?roomNumber=${roomNumber}`,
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
    fetchRoomsNumberData: [],
    roomsNumberDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postRoomsNumberData: [],
    roomsNumberDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putRoomsNumberData: [],
    roomsNumberDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteRoomsNumberData: [],
    roomsNumberDataDeleteStatus: statusCodes.IDLE,
  },
};

const roomsNumberSlice = createSlice({
  name: "roomsNumber",
  initialState,
  reducers: {
    resetRoomNumberSlice: () => initialState
  },
  extraReducers: (builder) => {
    builder.addCase(fetchRoomsNumber.pending, (state) => {
      state.fetchData.roomsNumberDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchRoomsNumber.fulfilled, (state, action) => {
      state.fetchData.fetchRoomsNumberData = action.payload;
      state.fetchData.roomsNumberDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchRoomsNumber.rejected, (state, action) => {
      state.fetchData.fetchRoomsNumberData = action.error.message;
      state.fetchData.roomsNumberDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postRoomsNumber.pending, (state) => {
      state.postData.roomsNumberDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postRoomsNumber.fulfilled, (state, action) => {
      state.postData.postRoomsNumberData = action.payload;
      state.postData.roomsNumberDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postRoomsNumber.rejected, (state, action) => {
      state.postData.postRoomsNumberData = action.error.message;
      state.postData.roomsNumberDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteRoomsNumber.pending, (state) => {
      state.deleteData.roomsNumberDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteRoomsNumber.fulfilled, (state, action) => {
      state.deleteData.deleteRoomsNumberData = action.payload;
      state.deleteData.roomsNumberDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteRoomsNumber.rejected, (state, action) => {
      state.deleteData.deleteRoomsNumberData = action.error.message;
      state.deleteData.roomsNumberDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateRoomsNumber.pending, (state) => {
      state.putData.roomsNumberDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateRoomsNumber.fulfilled, (state, action) => {
      state.putData.putRoomsNumberData = action.payload;
      state.putData.roomsNumberDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateRoomsNumber.rejected, (state, action) => {
      state.putData.putRoomsNumberData = action.error.message;
      state.putData.roomsNumberDataPutStatus = statusCodes.ERROR;
    });
  },
});

export const {resetRoomNumberSlice} = roomsNumberSlice.actions;

export default roomsNumberSlice.reducer;
