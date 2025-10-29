import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../components/endpoints/endpoints";
import statusCodes from "../../utils/statusCodes";
import { getAuthData } from "../../utils/userData";

// const userData = JSON.parse(localStorage.getItem("loginData"));

export const fetchRestaurantAdditionalType = createAsyncThunk(
  "restaurantadditional/get",
  async () => {
    try {
      const { hotelId } = getAuthData();
      const response = await axios.get(`${endpoints.restaurantget}/${hotelId}`);
      return response.data;
    } catch (e) {
      throw { message: e.response.data };
    }
  }
);

export const postRestaurantAdditionalType = createAsyncThunk(
  "restaurantadditionalType/post",
  async (restaurantadditionalTypePostJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const { hotelId } = getAuthData();
      const response = await axios.post(
        `${endpoints.restaurantpost}?hotelId=${hotelId}`,
        restaurantadditionalTypePostJSON,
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

export const updateRestaurantAdditionalType = createAsyncThunk(
  "restaurantadditionalType/put",
  async (restaurantadditionalTypeUpdateJSON) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.put(
        `${endpoints.restaurantupdate}/${restaurantadditionalTypeUpdateJSON.restaurantAdditionId}`,
        restaurantadditionalTypeUpdateJSON,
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

export const deleteRestaurantAdditionalType = createAsyncThunk(
  "restaurantadditionalType/delete",
  async (restaurantadditionalTypeDeleteId) => {
    try {
      const userData = JSON.parse(localStorage.getItem("loginData"));
      const response = await axios.delete(
        `${endpoints.restaurantdelete}?id=${restaurantadditionalTypeDeleteId}`,
        {
          headers: {
            Authorization: `Bearer ${userData.token}`,
          },
        }
      );
      return response.data;
    } catch (e) {
      // console.log('cameintoerror', e)
      throw { message: e.response.data };
    }
  }
);

const initialState = {
  fetchData: {
    fetchrestaurantadditionalTypeData: [],
    restaurantadditionalTypeDataFetchStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleterestaurantadditionalTypeData: [],
    restaurantadditionalTypeDataDeleteStatus: statusCodes.IDLE,
  },
  putData: {
    putrestaurantadditionalTypeData: [],
    restaurantadditionalTypeDataPutStatus: statusCodes.IDLE,
  },
  postData: {
    postrestaurantadditionalTypeData: [],
    restaurantadditionalTypeDataPostStatus: statusCodes.IDLE,
  },
};

const restaurantadditionalTypeSlice = createSlice({
  name: "restaurantadditionalType",
  initialState,
  reducers: {
    resetAdditonalTypeReducer: () => initialState,
  },
  extraReducers: (builder) => {
    builder.addCase(fetchRestaurantAdditionalType.pending, (state) => {
      state.fetchData.restaurantadditionalTypeDataFetchStatus =
        statusCodes.LOADING;
    });
    builder.addCase(
      fetchRestaurantAdditionalType.fulfilled,
      (state, action) => {
        state.fetchData.fetchrestaurantadditionalTypeData = action.payload;
        state.fetchData.restaurantadditionalTypeDataFetchStatus =
          statusCodes.SUCCESS;
      }
    );
    builder.addCase(fetchRestaurantAdditionalType.rejected, (state, action) => {
      state.fetchData.fetchrestaurantadditionalTypeData = action.error.message;
      state.fetchData.restaurantadditionalTypeDataFetchStatus =
        statusCodes.ERROR;
    });
    builder.addCase(deleteRestaurantAdditionalType.pending, (state) => {
      state.deleteData.restaurantadditionalTypeDataDeleteStatus =
        statusCodes.LOADING;
    });
    builder.addCase(
      deleteRestaurantAdditionalType.fulfilled,
      (state, action) => {
        state.deleteData.deleterestaurantadditionalTypeData = action.payload;
        state.deleteData.restaurantadditionalTypeDataDeleteStatus =
          statusCodes.SUCCESS;
      }
    );
    builder.addCase(
      deleteRestaurantAdditionalType.rejected,
      (state, action) => {
        state.deleteData.deleterestaurantadditionalTypeData =
          action.error.message;
        state.deleteData.restaurantadditionalTypeDataDeleteStatus =
          statusCodes.ERROR;
      }
    );
    builder.addCase(postRestaurantAdditionalType.pending, (state) => {
      state.postData.restaurantadditionalTypeDataPostStatus =
        statusCodes.LOADING;
    });
    builder.addCase(postRestaurantAdditionalType.fulfilled, (state, action) => {
      state.postData.postrestaurantadditionalTypeData = action.payload;
      state.postData.restaurantadditionalTypeDataPostStatus =
        statusCodes.SUCCESS;
    });
    builder.addCase(postRestaurantAdditionalType.rejected, (state, action) => {
      state.postData.postrestaurantadditionalTypeData = action.error.message;
      state.postData.restaurantadditionalTypeDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(updateRestaurantAdditionalType.pending, (state) => {
      state.putData.restaurantadditionalTypeDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(
      updateRestaurantAdditionalType.fulfilled,
      (state, action) => {
        state.putData.putrestaurantadditionalTypeData = action.payload;
        state.putData.restaurantadditionalTypeDataPutStatus =
          statusCodes.SUCCESS;
      }
    );
    builder.addCase(
      updateRestaurantAdditionalType.rejected,
      (state, action) => {
        state.putData.putrestaurantadditionalTypeData = action.error.message;
        state.putData.restaurantadditionalTypeDataPutStatus = statusCodes.ERROR;
      }
    );
  },
});
export const { resetAdditonalTypeReducer } =
  restaurantadditionalTypeSlice.actions;

export default restaurantadditionalTypeSlice.reducer;
