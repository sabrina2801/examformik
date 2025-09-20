import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

const api = "https://to-dos-api.softclub.tj/api/to-dos";







////////////////////////////////////// Get 
export const GetData = createAsyncThunk("todo/GetData", async () => {
  try {
    const { data } = await axios.get(api);
    return data.data;
  } catch (error) {
    console.log(error);
  }
});



export const dataById = createAsyncThunk('todo/dataById', async (id) => {
 try {
  let response = await axios.get(`${api}/${id}`)
  return response.data
 } catch (error) {
  console.error(error)
 }
})





//////////////////////////////////////////////////// Add 
export const AddTodo = createAsyncThunk("todos/AddTodo", async (obj, { dispatch }) => {
  try {
    await axios.post(api, obj, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    dispatch(GetData());
  } catch (error) {
    console.log(error);
  }
});




//////////////////////////////////////////////////// edit
export const EditTodo = createAsyncThunk(
  "todos/EditTodo",
  async ({ id, obj }, { dispatch }) => {
    try {
      await axios.put(`${api}?id=${id}`, obj, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      dispatch(GetData());
    } catch (error) {
      console.log(error);
    }
  }
);







/////////////////////////////////////////////////// delete 
export const DeleteTodo = createAsyncThunk("todos/DeleteTodo", async (id, { dispatch }) => {
  try {
    await axios.delete(`${api}?id=${id}`);
    dispatch(GetData());
  } catch (error) {
    console.log(error);
  }
});






////////////////////////////////////////////// delte img 
export const DeleteImage = createAsyncThunk("todos/DeleteImage", async (imageId, { dispatch }) => {
  try {
    await axios.delete(`${api}/images/${imageId}`);
    dispatch(GetData());
  } catch (error) {
    console.log(error);
  }
});


const initialState = {
  todo: [],
  error: null,
};

export const CounterSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(GetData.pending, (state) => {
      state.error = null;
    });
    builder.addCase(GetData.fulfilled, (state, action) => {
      state.error = null;
      state.todo = action.payload;
    });
    builder.addCase(GetData.rejected, (state, action) => {
      state.error = action.error.message;
    });
  },
});

export default CounterSlice.reducer;
