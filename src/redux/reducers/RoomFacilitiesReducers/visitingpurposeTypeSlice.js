import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchVisitingType = createAsyncThunk(
  "VisitingType/get",
  async () => {
    try {
      const userData = getAuthData();
    const { hotelId } = userData;
      const response = await axios.get(`${endpoints.getVisitingTypeEndpoint}/${hotelId}`, {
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

export const postVisitingType = createAsyncThunk(
  "visitingType/post",
  async (visitingTypePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postVisitingTypeEndpoint}?hotelId=${hotelId}`,
        { visitingPurpose: visitingTypePostJSON.visitingType },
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

export const updateVisitingType = createAsyncThunk(
  "visitType/put",
  async (visitingTypeUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateVisitingTypeEndpoint}?visitId=${visitingTypeUpdateJSON.visitId}`,
        { visitingPurpose: visitingTypeUpdateJSON.visitingPurpose },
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

export const deleteVisitingType = createAsyncThunk(
  "roomsType/delete",
  async (visitTypeDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteVisitingTypeEndpoint}?visitId=${visitTypeDeleteId}`,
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
    fetchVistingTypeData: [],
    visitingTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postVisitingTypeData: [],
    visitingTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putVisitingTypeData: [],
    visitingTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteVisitingTypeData: [],
    visitingTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const visitingTypeSlice = createSlice({
  name: "roomsType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchVisitingType.pending, (state) => {
      state.fetchData.visitingTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchVisitingType.fulfilled, (state, action) => {
      state.fetchData.fetchVistingTypeData = action.payload;
      state.fetchData.visitingTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchVisitingType.rejected, (state, action) => {
      state.fetchData.fetchVistingTypeData = action.error.message;
      state.fetchData.visitingTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postVisitingType.pending, (state) => {
      state.postData.visitingTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postVisitingType.fulfilled, (state, action) => {
      state.postData.postVisitingTypeData = action.payload;
      state.postData.visitingTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postVisitingType.rejected, (state, action) => {
      state.postData.postVisitingTypeData = action.error.message;
      state.postData.visitingTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteVisitingType.pending, (state) => {
      state.deleteData.visitingTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteVisitingType.fulfilled, (state, action) => {
      state.deleteData.deleteVisitingTypeData = action.payload;
      state.deleteData.visitingTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteVisitingType.rejected, (state, action) => {
      state.deleteData.deleteVisitingTypeData = action.error.message;
      state.deleteData.visitingTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateVisitingType.pending, (state) => {
      state.putData.visitingTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateVisitingType.fulfilled, (state, action) => {
      state.putData.putVisitingTypeData = action.payload;
      state.putData.visitingTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateVisitingType.rejected, (state, action) => {
      state.putData.putVisitingTypeData = action.error.message;
      state.putData.visitingTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default visitingTypeSlice.reducer;
