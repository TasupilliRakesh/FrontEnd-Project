import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchCheckinType = createAsyncThunk("checkin/get", async () => {
  try {
    const response = await axios.get(`${endpoints.checkinget}`);
    // console.log("the checkin get response.........", response);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postCheckinType = createAsyncThunk(
  "checkinType/post",
  async (checkinTypePostJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const { hotelId } = getAuthData();
      const response = await axios.post(
        `${endpoints.checkinpost}/${checkinTypePostJSON.bookingID}/${hotelId}`,
        checkinTypePostJSON.formData,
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
export const updateCheckinType = createAsyncThunk(
  "checkinType/put",
  async (checkinTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.checkinupdate}/${checkinTypeUpdateJSON.checkInId}`,
        checkinTypeUpdateJSON.theFormData,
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

export const deleteCheckinType = createAsyncThunk(
  "checkinType/delete",
  async (checkinTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.checkindelete}?bookingId=${checkinTypeDeleteId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      // console.log('came out of response............checkin delete', response.data)
      return response.data;
    } catch (e) {
      // console.log('cameintoerror', e)
      throw { message: e.response.data };
    }
  }
);
const initialState = {
  fetchData: {
    fetchcheckinTypeData1: [],
    checkinTypeDataFetchStatus: statusCodes.IDLE,
  },
  deleteData: {
    deletecheckinTypeData: [],
    checkinTypeDataDeleteStatus: statusCodes.IDLE,
  },
  putData: {
    putcheckinTypeData: [],
    checkinTypeDataPutStatus: statusCodes.IDLE,
  },
  postData: {
    postcheckinTypeData: [],
    checkinTypeDataPostStatus: statusCodes.IDLE,
  },
};

const checkinTypeSlice = createSlice({
  name: "checkinType",
  initialState,
  reducers: {
    resetCheckinReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchCheckinType.pending, (state) => {
      state.fetchData.checkinTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchCheckinType.fulfilled, (state, action) => {
      state.fetchData.fetchcheckinTypeData1 = action.payload;
      state.fetchData.checkinTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchCheckinType.rejected, (state, action) => {
      state.fetchData.fetchcheckinTypeData = action.error.message;
      state.fetchData.checkinTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteCheckinType.pending, (state) => {
      state.deleteData.checkinTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteCheckinType.fulfilled, (state, action) => {
      state.deleteData.deletecheckinTypeData = action.payload;
      state.deleteData.checkinTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteCheckinType.rejected, (state, action) => {
      state.deleteData.deletecheckinTypeData = action.error.message;
      state.deleteData.checkinTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(postCheckinType.pending, (state) => {
      state.postData.checkinTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postCheckinType.fulfilled, (state, action) => {
      state.postData.postcheckinTypeData = action.payload;
      state.postData.checkinTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postCheckinType.rejected, (state, action) => {
      state.postData.postcheckinTypeData = action.error.message;
      state.postData.checkinTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(updateCheckinType.pending, (state) => {
      state.putData.checkinTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateCheckinType.fulfilled, (state, action) => {
      // console.log("Updated Fix Type:", action.payload);
      state.putData.putcheckinTypeData = action.payload;
      state.putData.checkinTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateCheckinType.rejected, (state, action) => {
      state.putData.putcheckinTypeData = action.error.message;
      state.putData.checkinTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export const { resetCheckinReducers } = checkinTypeSlice.actions;
export default checkinTypeSlice.reducer;
