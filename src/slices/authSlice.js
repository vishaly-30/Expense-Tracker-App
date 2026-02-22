import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    isLoggedIn: false,
    user: null,
    registeredUsers: [],
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        loginSuccess: (state, action) => {
            state.user = action.payload;
            state.isLoggedIn = true;
        },
        logout: (state) => {
            state.user = null;
            state.isLoggedIn = false;
        },
        registerSuccess: (state, action) => {
            state.registeredUsers.push(
                action.payload
            );
        },
    },

});

export const {
    loginSuccess,
    logout,
    registerSuccess,
} = authSlice.actions;

export default authSlice.reducer;
