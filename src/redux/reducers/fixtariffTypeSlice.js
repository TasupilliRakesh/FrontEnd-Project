import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchFixtarrifType = createAsyncThunk("fixType/get", async () => {
  try {
    const userData = JSON.parse(localStorage.getItem("loginData"));
    const { hotelId } = getAuthData();
    const response = await axios.get(`${endpoints.fixtarrifget}/${hotelId}`, {
      headers: {
        Authorization: `Bearer ${userData.token}`,
      },
    });
    // console.log("the fixtariff...... get response", response);
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postFixtariffType = createAsyncThunk(
  "fixType/post",
  async (fixTypePostJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const { hotelId } = getAuthData();
      const response = await axios.post(
        `${endpoints.fixtarrifpost}?hotelId=${hotelId}`,
        fixTypePostJSON,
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
export const updateFixtariffType = createAsyncThunk(
  "fixType/put",
  async (fixTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.fixtarrifupdate}?fixTarrifId=${fixTypeUpdateJSON.fixId}`,
        fixTypeUpdateJSON,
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
export const deleteFixtariffType = createAsyncThunk(
  "fixType/delete",
  async (fixTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.fixtarrifdelete}?fixTarrifId=${fixTypeDeleteId}`,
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
    fetchFixTypeData: [],
    fixTypeDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postFixTypeData: [],
    fixTypeDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putFixTypeData: [],
    fixTypeDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteFixTypeData: [],
    fixTypeDataDeleteStatus: statusCodes.IDLE,
  },
};

const fixTypeSlice = createSlice({
  name: "fixType",
  initialState,
  reducers: {
    resetFixtariffReducers: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchFixtarrifType.pending, (state) => {
      state.fetchData.fixTypeDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchFixtarrifType.fulfilled, (state, action) => {
      state.fetchData.fetchFixTypeData = action.payload;
      state.fetchData.fixTypeDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchFixtarrifType.rejected, (state, action) => {
      state.fetchData.fetchFixTypeData = action.error.message;
      state.fetchData.fixTypeDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postFixtariffType.pending, (state) => {
      state.postData.fixTypeDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postFixtariffType.fulfilled, (state, action) => {
      state.postData.postFixTypeData = action.payload;
      state.postData.fixTypeDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postFixtariffType.rejected, (state, action) => {
      state.postData.postFixTypeData = action.error.message;
      state.postData.fixTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteFixtariffType.pending, (state) => {
      state.deleteData.fixTypeDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteFixtariffType.fulfilled, (state, action) => {
      state.deleteData.deleteFixTypeData = action.payload;
      state.deleteData.fixTypeDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteFixtariffType.rejected, (state, action) => {
      state.deleteData.deleteFixTypeData = action.error.message;
      state.deleteData.fixTypeDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateFixtariffType.pending, (state) => {
      state.putData.fixTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateFixtariffType.fulfilled, (state, action) => {
      state.putData.putFixTypeData = action.payload;
      state.putData.fixTypeDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateFixtariffType.rejected, (state, action) => {
      state.putData.putFixTypeData = action.error.message;
      state.putData.fixTypeDataPutStatus = statusCodes.ERROR;
    });
  },
});
export const { resetFixtariffReducers } = fixTypeSlice.actions;

export default fixTypeSlice.reducer;
