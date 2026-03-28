import { Action } from "@ngrx/store";
import { PropertyCreateRequest, PropertyResponse } from "./save.models";


export enum Types{
    CREATE = '[Property] Create: Start',
    CREATE_SUCCESS = '[Property] Create: Success',
    CREATE_ERROR = '[Property] Create: Error'

}

export class Create implements Action {
    readonly type = Types.CREATE;
    constructor(public property: PropertyCreateRequest){}
}


export class CreateSuccess implements Action {
    readonly type = Types.CREATE_SUCCESS;
    constructor(public property: PropertyResponse){}
}

export class CreateError implements Action {
    readonly type = Types.CREATE_ERROR;
    constructor(public error: string){}
}

export type All = Create | CreateSuccess | CreateError;