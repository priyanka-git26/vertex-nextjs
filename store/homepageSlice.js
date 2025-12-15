// store/homepageSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

/**
 * Fetch homepage ACF via WP REST API
 * returns the acf object or throws
 */
export const fetchHomepage = createAsyncThunk(
    "homepage/fetchHomepage",
    async (_, { rejectWithValue }) => {
        try {
            const url = `${process.env.NEXT_PUBLIC_WP_URL}/wp-json/wp/v2/pages/${process.env.NEXT_PUBLIC_WP_HOME_ID}`;
            const res = await fetch(url);
            if (!res.ok) {
                const text = await res.text();
                return rejectWithValue({ status: res.status, message: text });
            }
            const data = await res.json();
            // The acf field is expected to be at data.acf
            return data.acf || {};
        } catch (err) {
            return rejectWithValue({ message: err.message });
        }
    }
);

const homepageSlice = createSlice({
    name: "homepage",
    initialState: {
        bannerTitle: "",
        bannerSubtitle: "",
        bannerBackground: "",
        loading: false,
        error: null,
    },
    reducers: {
        // optional local updates
        setBannerTitle(state, action) {
            state.bannerTitle = action.payload;
        },
    },
    extraReducers(builder) {
        builder
            .addCase(fetchHomepage.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchHomepage.fulfilled, (state, action) => {
                state.loading = false;
                const acf = action.payload || {};
                state.bannerTitle = acf.banner_title || "";
                state.bannerSubtitle = acf.banner_subtitle || "";
                // ACF image may be an object {id,url} or an ID only depending on ACF + plugin; try common shapes
                if (acf.banner_background) {
                    if (typeof acf.banner_background === "string") {
                        // sometimes ACF returns URL directly
                        state.bannerBackground = acf.banner_background;
                    } else if (acf.banner_background.url) {
                        // object with url
                        state.bannerBackground = acf.banner_background.url;
                    } else if (acf.banner_background?.sizes?.full) {
                        state.bannerBackground = acf.banner_background.sizes.full;
                    } else {
                        state.bannerBackground = "";
                    }
                } else {
                    state.bannerBackground = "";
                }
            })
            .addCase(fetchHomepage.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload || action.error.message;
            });
    },
});

export const { setBannerTitle } = homepageSlice.actions;
export default homepageSlice.reducer;
