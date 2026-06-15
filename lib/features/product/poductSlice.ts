import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export type ProductType = {
    id: number;
    title: string;
    description: string;
    image: string[];
};

type ResponseType = {
    item: ProductType[];
    loading: boolean;
};

const initialState: ResponseType = {
    item: [],
    loading: false,
};

// async thunk fetch data
export const getData = createAsyncThunk(
    "product/fetchProduct",
    async () => {
        const response = await fetch("https://api.escuelajs.co/api/v1/products");
        const data = await response.json();

        return data;
    }
);

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getData.pending, (state) => {
                state.loading = true;
            })

            .addCase(getData.fulfilled, (state, action) => {
                state.loading = false;
                state.item = action.payload;
            })
            .addCase(getData.rejected, (state) => {
                state.loading = false;
            });
    },
});

export default productSlice.reducer;