import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchLogoutTimeType = createAsyncThunk(
  "logouttimeType/get",
  async () => {
    try {
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.get(
        `${endpoints.logouttimeget}/${hotelId}`,
        {
          //   headers: {
          //     Authorization:
          //       `Bearer ${userData.token}`,
          //   },
        }
      );
      // console.log("the get receipt number response", response);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postLogouttimeType = createAsyncThunk(
  "logouttimeType/post",
  async (logouttimeTypePostJSON) => {
    try {
      // const userData = JSON.parse(localStorage.getItem("loginData"));
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.logouttimepost}?hotelId=${hotelId}`,
        { logoutTime: logouttimeTypePostJSON.logoutTim },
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

export const updateLogouttimeType = createAsyncThunk(
  "logouttimeType/put",
  async (logouttimeTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.logouttimeupdate}?Id=${logouttimeTypeUpdateJSON.logoutId}`,
        { logoutTime: logouttimeTypeUpdateJSON.logoutTime },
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

export const deleteLogouttimeType = createAsyncThunk(
  "logouttimeType/delete",
  async (logouttimeTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.logouttimedelete}?id=${logouttimeTypeDeleteId}`,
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
    fetchLogouttimeTypeData: [],
    logouttimeTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postLogouttimeTypeData: [],
    logouttimeTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putLogouttimeTypeTypeData: [],
    logouttimeTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteLogouttimeTypeData: [],
    logouttimeTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const logouttimeTypeSlice = createSlice({
  name: "logouttimeType",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchLogoutTimeType.pending, (state) => {
      state.fetchData.logouttimeTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchLogoutTimeType.fulfilled, (state, action) => {
      state.fetchData.fetchLogouttimeTypeData = action.payload;
      state.fetchData.logouttimeTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchLogoutTimeType.rejected, (state, action) => {
      state.fetchData.fetchLogouttimeTypeData = action.error.message;
      state.fetchData.logouttimeTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postLogouttimeType.pending, (state) => {
      state.postData.logouttimeTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postLogouttimeType.fulfilled, (state, action) => {
      state.postData.postLogouttimeTypeData = action.payload;
      state.postData.logouttimeTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postLogouttimeType.rejected, (state, action) => {
      state.postData.postLogouttimeTypeData = action.error.message;
      state.postData.logouttimeTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteLogouttimeType.pending, (state) => {
      state.deleteData.logouttimeTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteLogouttimeType.fulfilled, (state, action) => {
      state.deleteData.deleteLogouttimeTypeData = action.payload;
      state.deleteData.logouttimeTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteLogouttimeType.rejected, (state, action) => {
      state.deleteData.deleteLogouttimeTypeData = action.error.message;
      state.deleteData.logouttimeTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateLogouttimeType.pending, (state) => {
      state.putData.logouttimeTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateLogouttimeType.fulfilled, (state, action) => {
      state.putData.putLogouttimeTypeTypeData = action.payload;
      state.putData.logouttimeTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateLogouttimeType.rejected, (state, action) => {
      state.putData.putLogouttimeTypeTypeData = action.error.message;
      state.putData.logouttimeTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default logouttimeTypeSlice.reducer;
