import { Quote } from "@/types/qoute";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";


interface QuotesState{
    qutoes:Quote[];
    loading:boolean;
    error:string | null;
}

const initialState : QuotesState = {
    qutoes : [],
    loading : false,
    error : null,
}

const qutoesSlice = createSlice({
    name:"quotes",
    initialState,
    reducers: {
        fetchStart(state){
            state.loading = true;
            state.error = null;
        },
        fetchSuccess(state,action:PayloadAction<Quote[]>){
            state.loading = false;
            state.qutoes = action.payload
        },
        fetchFailure(state,action:PayloadAction<string>){
            state.loading = false;
            state.error = action.payload
        }
    }
})


export const {fetchStart,fetchSuccess,fetchFailure} = qutoesSlice.actions;

export default qutoesSlice.reducer;