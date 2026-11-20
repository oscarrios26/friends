import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface UIState {
    isModalOpen: boolean,
    trigger: boolean
}

const initialState: UIState = {
    isModalOpen: false,
    trigger: false
};

export const uiSlice = createSlice({
    name: "ui",
    initialState,
    reducers: {
        toggleTrigger: (state, action: PayloadAction<boolean>) => {
            state.trigger = action.payload;
        },
        toggleModal: (state, action: PayloadAction<boolean>) => {
            state.isModalOpen = action.payload;
        }
    },
});

export const { toggleTrigger, toggleModal } = uiSlice.actions;
export default uiSlice.reducer;
