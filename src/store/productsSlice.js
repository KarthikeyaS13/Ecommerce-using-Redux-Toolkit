import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import StatusCode from "../utils/StatusCode";

import axios from "axios";
/*why we choosed object as initial state? it not only return data it returs errors , status multiple so to handle everything obj is declared   */
const initialState = {
  data: [],
  status: StatusCode.IDLE,
};

export const getProducts = createAsyncThunk("products/get", async () => {
  const response = await axios.get("https://fakestoreapi.com/products");
  return response.data;
});


/*we called API in products code but we need toi call api from redux but redux doesnot ssupport asynchronous behaviour for that we have feature called Thunk()*/
const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    /*fetchProducts(state, action) {
      state.data = action.payload;
    },*/
  },
  //like promise states when ther are in fullfilled , pending or rejected states 
  extraReducers: (builder) => {
    builder
      .addCase(getProducts.pending, (state) => {
        state.status = StatusCode.LOADING;
      })
      .addCase(getProducts.fulfilled, (state, action) => {
        state.status = StatusCode.IDLE;
        state.data = action.payload;
      })
      .addCase(getProducts.rejected, (state) => {
        state.status = StatusCode.ERROR;
      });
  },
});

//export const { fetchProducts } = productsSlice.actions;
export default productsSlice.reducer;


//Thunk Function
/*export function getProducts() {
  return async function getProductsThunk(dispatch) {
    const response = await axios.get("https://fakestoreapi.com/products");

    //send data to reducer
    dispatch(fetchProducts(response.data));
  };
}*/
