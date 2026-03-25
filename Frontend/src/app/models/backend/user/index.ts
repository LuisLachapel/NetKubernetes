export interface User {
    id: number;
    name: string;
    lastname: string
    phone: string;
    username: string;
    email: string;
   token: Token
}

interface Token{
    refresh: string;
    access: string
}