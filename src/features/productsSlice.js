
import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter,
  createSelector
} from "@reduxjs/toolkit";

const productsAdapter = createEntityAdapter();

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://fakestoreapi.com/products"
      );

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productsSlice = createSlice({
  name: "products",

  initialState: productsAdapter.getInitialState({
    loading: false,
    error: null,
    selectedCategory: "all",
    searchTerm: "",
    sortBy: "default"
  }),

  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },

    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },

    resetFilters: (state) => {
      state.selectedCategory = "all";
      state.searchTerm = "";
      state.sortBy = "default";
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        productsAdapter.setAll(state, action.payload);
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Something went wrong";
      });
  }
});

export const {
  setCategory,
  setSearchTerm,
  setSortBy,
  resetFilters
} = productsSlice.actions;

const adapterSelectors = productsAdapter.getSelectors(
  (state) => state.products
);

export const selectAllProducts = adapterSelectors.selectAll;
export const selectProductById = adapterSelectors.selectById;

export const selectFilteredProducts = createSelector(
  [
    selectAllProducts,
    (state) => state.products.selectedCategory,
    (state) => state.products.searchTerm,
    (state) => state.products.sortBy
  ],

  (products, category, search, sortBy) => {
    let result = products.filter((product) => {
      const categoryMatch =
        category === "all" ||
        product.category === category;

      const searchMatch =
        product.title.toLowerCase().includes(
          search.toLowerCase()
        );

      return categoryMatch && searchMatch;
    });

    if (sortBy === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortBy === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sortBy === "rating") {
      result.sort(
        (a, b) => b.rating.rate - a.rating.rate
      );
    }

    return result;
  }
);

export default productsSlice.reducer;
