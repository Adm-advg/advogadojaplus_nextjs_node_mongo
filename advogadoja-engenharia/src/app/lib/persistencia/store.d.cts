export const ids:string[];
export function validate(id:string,d:unknown):unknown;
export function createStore(root?:string,data?:string,backup?:string):{read(id:string):Promise<{id:string,revisao:string,dados:unknown}>,write(id:string,expected:string,d:unknown):Promise<{id:string,revisao:string}>,backups(id:string):Promise<string[]>,restore(id:string,name:string,expected:string):Promise<{id:string,revisao:string}>};
