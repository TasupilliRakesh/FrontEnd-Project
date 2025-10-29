import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import statusCodes from "../../../utils/statusCodes";
import endpoints from "../../../components/endpoints/endpoints";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchRoom = createAsyncThunk("room   / ", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(
      `${endpoints.getRoomStatusRCEndpoint}/${hotelId}`
      //endpoints.getpaymentStatusEndpoint
    );
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});
export const postRoom = createAsyncThunk(
  "room   /post   ",
  async (roomPostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.addRoomStatusRCEndpoint}?hotelId=${hotelId}`,
        //endpoints.postroomStatusEndpoint
        //roomPostJSON
        roomPostJSON,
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
export const deleteRoom = createAsyncThunk(
  "room/delete ",
  async (roomDelete) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteRoomStatusRCEndpoint}?roomStatusId=${roomDelete}`,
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

export const updateRoom = createAsyncThunk(
  "roomsType /put ",
  async ({ id, formData }) => {
    try {
      const response = await axios.put(
        `${endpoints.updateRoomStatusRCEndpoint}/${id}`,
        formData,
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
    fetchRoomData: [],
    roomDataFetchMode: statusCodes.IDLE,
  },
  postData: {
    postRoomData: [],
    roomDataPostMode: statusCodes.IDLE,
  },
  putData: {
    putroomData: [],
    roomDataPutMode: statusCodes.IDLE,
  },
  deleteData: {
    deleteRoomData: [],
    roomDataDeleteMode: statusCodes.IDLE,
  },
};

const roomSlice = createSlice({
  name: "room   ",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchRoom.pending, (state) => {
      state.fetchData.roomDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(fetchRoom.fulfilled, (state, action) => {
      state.fetchData.fetchRoomData = action.payload;
      state.fetchData.roomDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchRoom.rejected, (state, action) => {
      state.fetchData.fetchRoomData = action.error.message;
      state.fetchData.roomDataFetchMode = statusCodes.ERROR;
    });
    builder.addCase(postRoom.pending, (state) => {
      state.postData.roomDataPostMode = statusCodes.LOADING;
    });
    builder.addCase(postRoom.fulfilled, (state, action) => {
      state.postData.postRoomData = action.payload;
      state.postData.roomDataPostMode = statusCodes.SUCCESS;
    });
    builder.addCase(postRoom.rejected, (state, action) => {
      state.postData.postRoomData = action.error.message;
      state.postData.roomDataPostMode = statusCodes.ERROR;
    });
    builder.addCase(deleteRoom.pending, (state) => {
      state.postData.roomDataPostMode = statusCodes.LOADING;
    });
    builder.addCase(deleteRoom.fulfilled, (state, action) => {
      state.postData.deleteRoom = action.payload;
      state.postData.roomDataPostMode = statusCodes.SUCCESS;
    });
    builder.addCase(deleteRoom.rejected, (state, action) => {
      state.postData.deleteRoom = action.error.message;
      state.postData.roomDataPostMode = statusCodes.ERROR;
    });

    builder.addCase(updateRoom.pending, (state) => {
      state.putData.roomDataPutMode = statusCodes.LOADING;
    });
    builder.addCase(updateRoom.fulfilled, (state, action) => {
      state.putData.putroomData = action.payload;
      state.putData.roomDataPutMode = statusCodes.SUCCESS;
    });

    builder.addCase(updateRoom.rejected, (state, action) => {
      state.putData.putroomData = action.error.message;
      state.putData.roomDataPutMode = statusCodes.ERROR;
    });
  },
});
export default roomSlice.reducer;
