"use client"

import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { fetchFailure, fetchStart, fetchSuccess } from "@/store/slices/quotesSlice";
import { useEffect } from "react";



export  default function QuotesPage(){
    const dispatch = useAppDispatch();
    const {qutoes,loading,error} = useAppSelector(
        (state)=>state.quotes
    )

    const loadQuotes = async()=>{
        dispatch(fetchStart());

        try{
            const response = await fetch("https://dummyjson.com/quotes");
            const data = await response.json();
            dispatch(fetchSuccess(data.quotes));
        }catch{
            dispatch(fetchFailure("Failed to fetch quotes"))

        }
    }


    useEffect(()=>{
        loadQuotes();
    },[])


    return (
        <div style={{padding:"8px"}}>
            <h1>
                Quotes
            </h1>
            {loading && <p>Loading....</p>}
            {error && <p style={{color:"red"}}>{error}</p>}



            <ul>
                {qutoes.slice(0,10).map((quote)=>(
                    <li style={{padding:"8px" , border:"2px solid red", margin:"8px",borderRadius:"8px"}} key={quote.id}>
                        <strong>
                            "{quote.quote}"
                        </strong>
                        <p>- {quote.author}</p>
                    </li>
                ))}
            </ul>
        </div>
    )

}