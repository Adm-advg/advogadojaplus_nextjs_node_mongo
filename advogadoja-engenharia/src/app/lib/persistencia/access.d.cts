export function publicConfig():{mode:string,url?:string,key?:string};
export function member(authorization:string|null|undefined):Promise<boolean>;
export function published(domain:string,key:string):Promise<boolean>;
export function deny():Error & {status:number,code:string};
export function script():string;
