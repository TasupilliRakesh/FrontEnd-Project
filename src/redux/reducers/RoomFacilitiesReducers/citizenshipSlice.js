import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
// import { getAuthData } from "../../../utils/userData";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchCitizenship = createAsyncThunk(
  "citizenship/get",
  async () => {
    const userData = getAuthData();
    const { hotelId } = userData;
    try {
      const response = await axios.get(
        `${endpoints.getCitizenshipEndpoint}/${hotelId}`
      );
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postCitizenship = createAsyncThunk(
  "citizenship/post",
  async (citizenshipPostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postCitizenshipEndpoint}?hotelId=${hotelId}`,
        citizenshipPostJSON,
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

export const updateCitizenship = createAsyncThunk(
  "citizenship/put",
  async (citizenshipUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateCitizenshipEndpoint}?citizenshipId=${citizenshipUpdateJSON.id}`,
        citizenshipUpdateJSON,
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

export const deleteCitizenship = createAsyncThunk(
  "citizenship/delete",
  async (citizenshipId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteCitizenshipEndpoint}?citizenshipId=${citizenshipId}`,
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
    fetchCitizenshipData: [],
    citizenshipDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postCitizenshipData: [],
    citizenshipDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putCitizenshipData: [],
    citizenshipDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteCitizenshipData: [],
    citizenshipDataDeleteStatus: statusCodes.IDLE,
  },
};

const citizenshipSlice = createSlice({
  name: "citizenship",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchCitizenship.pending, (state) => {
      state.fetchData.citizenshipDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchCitizenship.fulfilled, (state, action) => {
      state.fetchData.fetchCitizenshipData = action.payload;
      state.fetchData.citizenshipDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchCitizenship.rejected, (state, action) => {
      state.fetchData.fetchCitizenshipData = action.error.message;
      state.fetchData.citizenshipDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postCitizenship.pending, (state) => {
      state.postData.citizenshipDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postCitizenship.fulfilled, (state, action) => {
      state.postData.postCitizenshipData = action.payload;
      state.postData.citizenshipDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postCitizenship.rejected, (state, action) => {
      state.postData.postCitizenshipData = action.error.message;
      state.postData.citizenshipDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteCitizenship.pending, (state) => {
      state.deleteData.citizenshipDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteCitizenship.fulfilled, (state, action) => {
      state.deleteData.deleteCitizenshipData = action.payload;
      state.deleteData.citizenshipDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteCitizenship.rejected, (state, action) => {
      state.deleteData.deleteCitizenshipData = action.error.message;
      state.deleteData.citizenshipDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateCitizenship.pending, (state) => {
      state.putData.citizenshipDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateCitizenship.fulfilled, (state, action) => {
      state.putData.putCitizenshipData = action.payload;
      state.putData.citizenshipDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateCitizenship.rejected, (state, action) => {
      state.putData.putCitizenshipData = action.error.message;
      state.putData.citizenshipDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default citizenshipSlice.reducer;
