import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchIdProof = createAsyncThunk("idProof/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(`${endpoints.getIdProofEndpoint}/${hotelId}`);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postIdProof = createAsyncThunk(
  "idProof/post",
  async (idProofPostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postIdProofEndpoint}?hotelId=${hotelId}`,
        idProofPostJSON,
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

export const updateIdProof = createAsyncThunk(
  "idProof/put",
  async (idProofUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateIdProofEndpoint}?id=${idProofUpdateJSON.id}`,
        {
          idProofType: idProofUpdateJSON.idProofType,
          formfield: idProofUpdateJSON.formfield,
        },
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

export const deleteIdProof = createAsyncThunk(
  "idProof/delete",
  async (idProofDeleteId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteIdProofEndpoint}?id=${idProofDeleteId}`,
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
    fetchIdProofData: [],
    idProofDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postIdProofData: [],
    idProofDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putIdProofData: [],
    idProofDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteIdProofData: [],
    idProofDataDeleteStatus: statusCodes.IDLE,
  },
};

const idProofSlice = createSlice({
  name: "idProof",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchIdProof.pending, (state) => {
      state.fetchData.idProofDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchIdProof.fulfilled, (state, action) => {
      state.fetchData.fetchIdProofData = action.payload;
      state.fetchData.idProofDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchIdProof.rejected, (state, action) => {
      state.fetchData.fetchIdProofData = action.error.message;
      state.fetchData.idProofDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postIdProof.pending, (state) => {
      state.postData.idProofDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postIdProof.fulfilled, (state, action) => {
      state.postData.postIdProofData = action.payload;
      state.postData.idProofDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postIdProof.rejected, (state, action) => {
      state.postData.postIdProofData = action.error.message;
      state.postData.idProofDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteIdProof.pending, (state) => {
      state.deleteData.idProofDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteIdProof.fulfilled, (state, action) => {
      state.deleteData.deleteIdProofData = action.payload;
      state.deleteData.idProofDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteIdProof.rejected, (state, action) => {
      state.deleteData.deleteIdProofData = action.error.message;
      state.deleteData.idProofDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateIdProof.pending, (state) => {
      state.putData.idProofDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateIdProof.fulfilled, (state, action) => {
      state.putData.putIdProofData = action.payload;
      state.putData.idProofDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateIdProof.rejected, (state, action) => {
      state.putData.putIdProofData = action.error.message;
      state.putData.idProofDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default idProofSlice.reducer;
