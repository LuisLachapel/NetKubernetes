import { Action } from "@ngrx/store";
import { PropertyCreateRequest, PropertyResponse } from "./save.models";


export enum Types{
    CREATE = '[Property] Create: Start',
    CREATE_SUCCESS = '[Property] Create: Success',
    CREATE_ERROR = '[Property] Create: Error',

    READ = '[Property] Read',
    READ_SUCCESS = '[Property] Read: Success',
    READ_ERROR = '[Property] Read: Error'

}

export class Read implements Action {
    readonly type = Types.READ;
    constructor(){}
}

export class ReadSuccess implements Action {
    readonly type = Types.READ_SUCCESS;
    constructor(public properties: PropertyResponse[]){}

    
}

export class ReadError implements Action {
    readonly type = Types.READ_ERROR;
    constructor(public error: string){}

    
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