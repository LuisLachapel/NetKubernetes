import { createSelector } from "@ngrx/store";
import {getPropertyState, PropertyState} from '../index';
import { ListState } from "./save.reducer";

export const getListState = createSelector(
    getPropertyState,
    (state: PropertyState) => state.list
)

export const getLoading = createSelector(
    getListState, (state: ListState) => state.loading
)

export const getProperties = createSelector(
    getListState, (state: ListState) => state.properties

)