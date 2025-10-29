import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";

const { token } = getAuthData();

export const fetchPhoto = createAsyncThunk("photo/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getPhotoEndpoint}/${hotelId}`);
    return response.data.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postPhoto = createAsyncThunk("photo/post", async (formData) => {
  try {
    const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
    0;
    const response = await axios.post(`${endpoints.postPhotoEndpoint}?hotelId=${hotelId}`, formData, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const updatePhoto = createAsyncThunk("photo/put", async (formData) => {
  try {
    const response = await axios.put(
      `${endpoints.updatePhotoEndpoint}`,
      formData,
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

export const deletePhoto = createAsyncThunk(
  "photo/delete",
  async (photoDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deletePhotoEndpoint}?id=${photoDeleteId}`,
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
    fetchPhotoData: [],
    photoDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postPhotoData: [],
    photoDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putPhotoData: [],
    photoDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deletePhotoData: [],
    photoDataDeleteStatus: statusCodes.IDLE,
  },
};

const photoSlice = createSlice({
  name: "photo",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchPhoto.pending, (state) => {
      state.fetchData.photoDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchPhoto.fulfilled, (state, action) => {
      state.fetchData.fetchPhotoData = action.payload;
      state.fetchData.photoDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchPhoto.rejected, (state, action) => {
      state.fetchData.fetchPhotoData = action.error.message;
      state.fetchData.photoDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postPhoto.pending, (state) => {
      state.postData.photoDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postPhoto.fulfilled, (state, action) => {
      state.postData.postPhotoData = action.payload;
      state.postData.photoDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postPhoto.rejected, (state, action) => {
      state.postData.postPhotoData = action.error.message;
      state.postData.photoDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deletePhoto.pending, (state) => {
      state.deleteData.photoDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deletePhoto.fulfilled, (state, action) => {
      state.deleteData.deletePhotoData = action.payload;
      state.deleteData.photoDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deletePhoto.rejected, (state, action) => {
      state.deleteData.deletePhotoData = action.error.message;
      state.deleteData.photoDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updatePhoto.pending, (state) => {
      state.putData.photoDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updatePhoto.fulfilled, (state, action) => {
      state.putData.putPhotoData = action.payload;
      state.putData.photoDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updatePhoto.rejected, (state, action) => {
      state.putData.putPhotoData = action.error.message;
      state.putData.photoDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default photoSlice.reducer;
