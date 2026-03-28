import * as fromList from './save/save.reducer';
import { SaveEffects } from './save/save.effects';
import { ActionReducerMap, createFeatureSelector } from '@ngrx/store';


export interface PropertyState{
    list: fromList.ListState
}

export const reducers: ActionReducerMap<PropertyState> = {
    list: fromList.reducer
}

export const effects = [SaveEffects];

export const getPropertyState = createFeatureSelector<PropertyState>('property');