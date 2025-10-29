import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchRoomshiftType = createAsyncThunk(
  "roomshiftType/get",
  async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.get(endpoints.roomshiftget);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postRoomshiftType = createAsyncThunk(
  "roomshiftType/post",
  async (roomshiftTypePostJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.post(
        `${endpoints.roomshiftpost}?bookingId=${roomshiftTypePostJSON.bookingId}&oldRoomNos=${roomshiftTypePostJSON.reservationRoomNos}&newRoomNos=${roomshiftTypePostJSON.selectedRoom}`,
        roomshiftTypePostJSON,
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
export const updateRoomshiftType = createAsyncThunk(
  "roomshiftType/put",
  async (roomshiftTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.roomshiftupdate}?id=${roomshiftTypeUpdateJSON.roomshiftID}`,
        roomshiftTypeUpdateJSON,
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
export const deleteRoomshiftType = createAsyncThunk(
  "roomshiftType/delete",
  async (roomshiftTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.roomshiftdelete}?id=${roomshiftTypeDeleteId}`,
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
    fetchRoomshiftTypeData: [],
    roomshiftTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postRoomshiftTypeData: [],
    roomshiftTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putRoomshiftTypeData: [],
    roomshiftTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteRoomshiftTypeData: [],
    roomshiftTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const fixTypeSlice = createSlice({
  name: "fixType",
  initialState,
  reducers: {
    resetRoomshiftSlice: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchRoomshiftType.pending, (state) => {
      state.fetchData.roomshiftTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchRoomshiftType.fulfilled, (state, action) => {
      state.fetchData.fetchRoomshiftTypeData = action.payload;
      state.fetchData.roomshiftTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchRoomshiftType.rejected, (state, action) => {
      state.fetchData.fetchRoomshiftTypeData = action.error.message;
      state.fetchData.roomshiftTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postRoomshiftType.pending, (state) => {
      state.postData.roomshiftTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postRoomshiftType.fulfilled, (state, action) => {
      state.postData.postRoomshiftTypeData = action.payload;
      state.postData.roomshiftTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postRoomshiftType.rejected, (state, action) => {
      state.postData.postRoomshiftTypeData = action.error.message;
      state.postData.roomshiftTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteRoomshiftType.pending, (state) => {
      state.deleteData.roomshiftTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteRoomshiftType.fulfilled, (state, action) => {
      state.deleteData.deleteRoomshiftTypeData = action.payload;
      state.deleteData.roomshiftTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteRoomshiftType.rejected, (state, action) => {
      state.deleteData.deleteRoomshiftTypeData = action.error.message;
      state.deleteData.roomshiftTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateRoomshiftType.pending, (state) => {
      state.putData.roomshiftTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateRoomshiftType.fulfilled, (state, action) => {
      state.putData.putRoomshiftTypeData = action.payload;
      state.putData.roomshiftTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateRoomshiftType.rejected, (state, action) => {
      state.putData.putRoomshiftTypeData = action.error.message;
      state.putData.roomshiftTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export const { resetRoomshiftSlice } = fixTypeSlice.actions;

export default fixTypeSlice.reducer;
