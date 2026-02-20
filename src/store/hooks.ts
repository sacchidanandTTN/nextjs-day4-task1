"use client"
import { TypedUseSelectorHook,useDispatch,useSelector } from "react-redux";

import { RootState,AppDisptach } from "./index";

export const useAppDispatch = ()=>useDispatch<AppDisptach>();
export const useAppSelector:TypedUseSelectorHook<RootState> = useSelector;
