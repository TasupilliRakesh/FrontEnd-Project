import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import endpoints from "../../../components/endpoints/endpoints";
import statusCodes from "../../../utils/statusCodes";
import { getAuthData } from "../../../utils/userData";
const { token } = getAuthData();

export const fetchDepartment = createAsyncThunk("department/get", async () => {
  try {
    const userData = getAuthData();
    const { hotelId } = userData;
    const response = await axios.get(
      `${endpoints.getDepartmentEndpoint}/${hotelId}`
    );
    return response.data;
  } catch (e) {
    throw { message: e.response.data };
  }
});

export const postDepartment = createAsyncThunk(
  "department/post",
  async (departmentPostJSON) => {
    try {
      const { token } = getAuthData();
      const userData = getAuthData();
      const { hotelId } = userData;
      const response = await axios.post(
        `${endpoints.postDepartmentEndpoint}?hotelId=${hotelId}`,
        departmentPostJSON,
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

export const updateDepartment = createAsyncThunk(
  "department/put",
  async (departmentUpdateJSON) => {
    try {
      const response = await axios.put(
        `${endpoints.updateDepartmentEndpoint}?id=${departmentUpdateJSON.id}`,
        departmentUpdateJSON,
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

export const deleteDepartment = createAsyncThunk(
  "department/delete",
  async (departmentId) => {
    try {
      const response = await axios.delete(
        `${endpoints.deleteDepartmentEndpoint}?id=${departmentId}`,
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
    fetchDepartmentData: [],
    departmentDataFetchStatus: statusCodes.IDLE,
  },
  postData: {
    postDepartmentData: [],
    departmentDataPostStatus: statusCodes.IDLE,
  },
  putData: {
    putDepartmentData: [],
    departmentDataPutStatus: statusCodes.IDLE,
  },
  deleteData: {
    deleteDepartmentData: [],
    departmentDataDeleteStatus: statusCodes.IDLE,
  },
};

const departmentSlice = createSlice({
  name: "department",
  initialState,
  extraReducers: (builder) => {
    builder.addCase(fetchDepartment.pending, (state) => {
      state.fetchData.departmentDataFetchStatus = statusCodes.LOADING;
    });
    builder.addCase(fetchDepartment.fulfilled, (state, action) => {
      state.fetchData.fetchDepartmentData = action.payload;
      state.fetchData.departmentDataFetchStatus = statusCodes.SUCCESS;
    });
    builder.addCase(fetchDepartment.rejected, (state, action) => {
      state.fetchData.fetchDepartmentData = action.error.message;
      state.fetchData.departmentDataFetchStatus = statusCodes.ERROR;
    });
    builder.addCase(postDepartment.pending, (state) => {
      state.postData.departmentDataPostStatus = statusCodes.LOADING;
    });
    builder.addCase(postDepartment.fulfilled, (state, action) => {
      state.postData.postDepartmentData = action.payload;
      state.postData.departmentDataPostStatus = statusCodes.SUCCESS;
    });
    builder.addCase(postDepartment.rejected, (state, action) => {
      state.postData.postDepartmentData = action.error.message;
      state.postData.departmentDataPostStatus = statusCodes.ERROR;
    });
    builder.addCase(deleteDepartment.pending, (state) => {
      state.deleteData.departmentDataDeleteStatus = statusCodes.LOADING;
    });
    builder.addCase(deleteDepartment.fulfilled, (state, action) => {
      state.deleteData.deleteDepartmentData = action.payload;
      state.deleteData.departmentDataDeleteStatus = statusCodes.SUCCESS;
    });
    builder.addCase(deleteDepartment.rejected, (state, action) => {
      state.deleteData.deleteDepartmentData = action.error.message;
      state.deleteData.departmentDataDeleteStatus = statusCodes.ERROR;
    });
    builder.addCase(updateDepartment.pending, (state) => {
      state.putData.departmentDataPutStatus = statusCodes.LOADING;
    });
    builder.addCase(updateDepartment.fulfilled, (state, action) => {
      state.putData.putDepartmentData = action.payload;
      state.putData.departmentDataPutStatus = statusCodes.SUCCESS;
    });
    builder.addCase(updateDepartment.rejected, (state, action) => {
      state.putData.putDepartmentData = action.error.message;
      state.putData.departmentDataPutStatus = statusCodes.ERROR;
    });
  },
});

export default departmentSlice.reducer;
