'use client';
import {createContext,useContext,useState} from 'react';
type Draft=Record<string,any>;
const Context=createContext<{draft:Draft;setDraft:React.Dispatch<React.SetStateAction<Draft>>}|null>(null);
export default function Provider({children}:{children:React.ReactNode}){const [draft,setDraft]=useState<Draft>({country:'BR'});return <Context.Provider value={{draft,setDraft}}>{children}</Context.Provider>}
export function useDraft(){const c=useContext(Context);if(!c)throw Error('Provider ausente');return c;}
