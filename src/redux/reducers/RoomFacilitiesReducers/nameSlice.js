import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchName = createAsyncThunk("name/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getNameEndpoint}/${hotelId}`);
    return response.data.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postName = createAsyncThunk("name/post", async (namePostJSON) => {
  try {
    const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
    const response = await axios.post(
      `${endpoints.postNameEndpoint}?hotelId=${hotelId}`,
      namePostJSON,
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

export const updateName = createAsyncThunk(
  "name/put",
  async (nameUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateNameEndpoint}?id=${nameUpdateJSON.nameId}`,
        nameUpdateJSON,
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

export const deleteName = createAsyncThunk(
  "name/delete",
  async (nameDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteNameEndpoint}?id=${nameDeleteId}`,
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
    fetchNameData: [],
    nameDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postNameData: [],
    nameDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putNameData: [],
    nameDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteNameData: [],
    nameDataDeleteStatus: statusCodes.IDLE,
  },
};

const nameSlice = createSlice({
  name: "name",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchName.pending, (state) => {
      state.fetchData.nameDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchName.fulfilled, (state, action) => {
      state.fetchData.fetchNameData = action.payload;
      state.fetchData.nameDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchName.rejected, (state, action) => {
      state.fetchData.fetchNameData = action.error.message;
      state.fetchData.nameDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postName.pending, (state) => {
      state.postData.nameDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postName.fulfilled, (state, action) => {
      state.postData.postNameData = action.payload;
      state.postData.nameDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postName.rejected, (state, action) => {
      state.postData.postNameData = action.error.message;
      state.postData.nameDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteName.pending, (state) => {
      state.deleteData.nameDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteName.fulfilled, (state, action) => {
      state.deleteData.deleteNameData = action.payload;
      state.deleteData.nameDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteName.rejected, (state, action) => {
      state.deleteData.deleteNameData = action.error.message;
      state.deleteData.nameDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateName.pending, (state) => {
      state.putData.nameDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateName.fulfilled, (state, action) => {
      state.putData.putNameData = action.payload;
      state.putData.nameDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateName.rejected, (state, action) => {
      state.putData.putNameData = action.error.message;
      state.putData.nameDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default nameSlice.reducer;
