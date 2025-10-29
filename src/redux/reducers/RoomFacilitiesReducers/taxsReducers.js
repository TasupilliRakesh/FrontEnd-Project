import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();
const userData = JSON.parse(localStorage.getItem("loginData"));
export const fetchtaxs = createAsyncThunk("taxsMode   / ", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(
      `${endpoints.getTaxEndpoint}/${hotelId}`
      //endpoints.gettaxsStatusEndpoint
    );
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});
export const posttaxs = createAsyncThunk(
  "taxsMode   /post   ",
  async (taxsPostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.addTaxEndpoint}?hotelId=${hotelId}`,
        //endpoints.posttaxsStatusEndpoint
        { tax: taxsPostJSON.taxsTypeName },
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
export const deletetaxs = createAsyncThunk(
  "taxsMode   /delete ",
  async (taxdelete) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteTaxEndpoint}?taxId=${taxdelete}`,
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

export const updatetaxs = createAsyncThunk(
  "taxssType/put ",
  async (taxsUpdate) => {
    try {
      const response = await axios.put(
        `${endpoints.updateTaxEndpoint}?taxId=${taxsUpdate.taxid}`,
        { tax: taxsUpdate.tax },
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
    fetchtaxsData: [],
    taxsModeDataFetchMode: statusCodes.IDLE,
  },
  postData: {
    posttaxsData: [],
    taxsModeDataPostMode: statusCodes.IDLE,
  },
  putData: {
    puttaxs: [],
    taxsModeDataPutMode: statusCodes.IDLE,
  },
  deleteData: {
    deletetaxsData: [],
    taxsModeDataDeleteMode: statusCodes.IDLE,
  },
};

const taxsModeSlice = createSlice({
  name: "taxsMode",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchtaxs.pending, (state) => {
      state.fetchData.taxsModeDataFetchMode = statusCodes.LOADING;
    });
    builder.addCase(fetchtaxs.fulfilled, (state, action) => {
      state.fetchData.fetchtaxsData = action.payload;
      state.fetchData.taxsModeDataFetchMode = statusCodes.SUCCESS;
    });
    builder.addCase(fetchtaxs.rejected, (state, action) => {
      state.fetchData.fetchtaxsData = action.error.message;
      state.fetchData.taxsModeDataFetchMode = statusCodes.ERROR;
    });
    builder.addCase(posttaxs.pending, (state) => {
      state.postData.taxsModeDataPostMode = statusCodes.LOADING;
    });
    builder.addCase(posttaxs.fulfilled, (state, action) => {
      state.postData.posttaxsData = action.payload;
      state.postData.taxsModeDataPostMode = statusCodes.SUCCESS;
    });
    builder.addCase(posttaxs.rejected, (state, action) => {
      state.postData.posttaxsData = action.error.message;
      state.postData.taxsModeDataPostMode = statusCodes.ERROR;
    });
    builder.addCase(deletetaxs.pending, (state) => {
      state.deleteData.taxsModeDataDeleteMode = statusCodes.LOADING;
    });
    builder.addCase(deletetaxs.fulfilled, (state, action) => {
      state.deleteData.deletetaxs = action.payload;
      state.deleteData.taxsModeDataDeleteMode = statusCodes.SUCCESS;
    });
    builder.addCase(deletetaxs.rejected, (state, action) => {
      state.deleteData.deletetaxs = action.error.message;
      state.deleteData.taxsModeDataDeleteMode = statusCodes.ERROR;
    });

    builder.addCase(updatetaxs.pending, (state) => {
      state.putData.taxsModeDataPutMode = statusCodes.LOADING;
    });
    builder.addCase(updatetaxs.fulfilled, (state, action) => {
      state.putData.puttaxs = action.payload;
      state.putData.taxsModeDataPutMode = statusCodes.SUCCESS;
    });

    builder.addCase(updatetaxs.rejected, (state, action) => {
      state.putData.puttaxs = action.error.message;
      state.putData.taxsModeDataPutMode = statusCodes.ERROR;
    });
  },
});
export default taxsModeSlice.reducer;
