import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";

const { token } = getAuthData();

export const fetchCity = createAsyncThunk("city/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getCityEndpoint}/${hotelId}`);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postCity = createAsyncThunk("city/post", async (cityPostJSON) => {
  try {
    const { token } = getAuthData();
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.post(
      `${endpoints.postCityEndpoint}?hotelId=${hotelId}`,
      cityPostJSON,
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

export const updateCity = createAsyncThunk(
  "city/put",
  async (cityUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateCityEndpoint}?id=${cityUpdateJSON.id}`,
        cityUpdateJSON,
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

export const deleteCity = createAsyncThunk("city/delete", async (cityId) => {
  try {
    const response = await axios.delete(
      `${endpoints.deleteCityEndpoint}?id=${cityId}`,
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

const initialState = {
  fetchData: {
    fetchCityData: [],
    cityDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postCityData: [],
    cityDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putCityData: [],
    cityDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteCityData: [],
    cityDataDeleteStatus: statusCodes.IDLE,
  },
};

const citySlice = createSlice({
  name: "city",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchCity.pending, (state) => {
      state.fetchData.cityDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchCity.fulfilled, (state, action) => {
      state.fetchData.fetchCityData = action.payload;
      state.fetchData.cityDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchCity.rejected, (state, action) => {
      state.fetchData.fetchCityData = action.error.message;
      state.fetchData.cityDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postCity.pending, (state) => {
      state.postData.cityDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postCity.fulfilled, (state, action) => {
      state.postData.postCityData = action.payload;
      state.postData.cityDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postCity.rejected, (state, action) => {
      state.postData.postCityData = action.error.message;
      state.postData.cityDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteCity.pending, (state) => {
      state.deleteData.cityDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteCity.fulfilled, (state, action) => {
      state.deleteData.deleteCityData = action.payload;
      state.deleteData.cityDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteCity.rejected, (state, action) => {
      state.deleteData.deleteCityData = action.error.message;
      state.deleteData.cityDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateCity.pending, (state) => {
      state.putData.cityDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateCity.fulfilled, (state, action) => {
      state.putData.putCityData = action.payload;
      state.putData.cityDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateCity.rejected, (state, action) => {
      state.putData.putCityData = action.error.message;
      state.putData.cityDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default citySlice.reducer;
