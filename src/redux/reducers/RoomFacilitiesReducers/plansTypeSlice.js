import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchPlansType = createAsyncThunk("plansType/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getPlansTypeEndpoint}/${hotelId}`);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postPlansType = createAsyncThunk(
  "plansType/post",
  async (plansTypePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postPlansTypeEndpoint}?hotelId=${hotelId}`,
        plansTypePostJSON,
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

export const updatePlansType = createAsyncThunk(
  "plansType/put",
  async (plansTypeUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updatePlansTypeEndpoint}?id=${plansTypeUpdateJSON.planId}`,
        { type: plansTypeUpdateJSON.planType },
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

export const deletePlansType = createAsyncThunk(
  "plansType/delete",
  async (plansTypeDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deletePlansTypeEndpoint}?id=${plansTypeDeleteId}`,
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
    fetchPlansTypeData: [],
    plansTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postPlansTypeData: [],
    plansTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putPlansTypeData: [],
    plansTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deletePlansTypeData: [],
    plansTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const plansTypeSlice = createSlice({
  name: "plansType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchPlansType.pending, (state) => {
      state.fetchData.plansTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchPlansType.fulfilled, (state, action) => {
      state.fetchData.fetchPlansTypeData = action.payload;
      state.fetchData.plansTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchPlansType.rejected, (state, action) => {
      state.fetchData.fetchPlansTypeData = action.error.message;
      state.fetchData.plansTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postPlansType.pending, (state) => {
      state.postData.plansTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postPlansType.fulfilled, (state, action) => {
      state.postData.postPlansTypeData = action.payload;
      state.postData.plansTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postPlansType.rejected, (state, action) => {
      state.postData.postPlansTypeData = action.error.message;
      state.postData.plansTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deletePlansType.pending, (state) => {
      state.deleteData.plansTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deletePlansType.fulfilled, (state, action) => {
      state.deleteData.deletePlansTypeData = action.payload;
      state.deleteData.plansTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deletePlansType.rejected, (state, action) => {
      state.deleteData.deletePlansTypeData = action.error.message;
      state.deleteData.plansTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updatePlansType.pending, (state) => {
      state.putData.plansTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updatePlansType.fulfilled, (state, action) => {
      state.putData.putPlansTypeData = action.payload;
      state.putData.plansTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updatePlansType.rejected, (state, action) => {
      state.putData.putPlansTypeData = action.error.message;
      state.putData.plansTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default plansTypeSlice.reducer;
