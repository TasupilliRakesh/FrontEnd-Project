import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchReference = createAsyncThunk("reference/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getReferenceEndpoint}/${hotelId}`);
    return response.data.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postReference = createAsyncThunk(
  "reference/post",
  async (referencePostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postReferenceEndpoint}?hotelId=${hotelId}`,
        referencePostJSON,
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

export const updateReference = createAsyncThunk(
  "reference/put",
  async (referenceUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateReferenceEndpoint}?referenceId=${referenceUpdateJSON.referenceId}`,
        referenceUpdateJSON,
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

export const deleteReference = createAsyncThunk(
  "reference/delete",
  async (referenceDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteReferenceEndpoint}?referenceId=${referenceDeleteId}`,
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
    fetchReferenceData: [],
    referenceDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postReferenceData: [],
    referenceDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putReferenceData: [],
    referenceDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteReferenceData: [],
    referenceDataDeleteStatus: statusCodes.IDLE,
  },
};

const referenceSlice = createSlice({
  name: "reference",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchReference.pending, (state) => {
      state.fetchData.referenceDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchReference.fulfilled, (state, action) => {
      state.fetchData.fetchReferenceData = action.payload;
      state.fetchData.referenceDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchReference.rejected, (state, action) => {
      state.fetchData.fetchReferenceData = action.error.message;
      state.fetchData.referenceDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postReference.pending, (state) => {
      state.postData.referenceDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postReference.fulfilled, (state, action) => {
      state.postData.postReferenceData = action.payload;
      state.postData.referenceDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postReference.rejected, (state, action) => {
      state.postData.postReferenceData = action.error.message;
      state.postData.referenceDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteReference.pending, (state) => {
      state.deleteData.referenceDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteReference.fulfilled, (state, action) => {
      state.deleteData.deleteReferenceData = action.payload;
      state.deleteData.referenceDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteReference.rejected, (state, action) => {
      state.deleteData.deleteReferenceData = action.error.message;
      state.deleteData.referenceDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateReference.pending, (state) => {
      state.putData.referenceDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateReference.fulfilled, (state, action) => {
      state.putData.putReferenceData = action.payload;
      state.putData.referenceDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateReference.rejected, (state, action) => {
      state.putData.putReferenceData = action.error.message;
      state.putData.referenceDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default referenceSlice.reducer;
