import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as userApi from '../api/userApi.js';

const AuthContext = createContext(null);

const TOKEN_KEY = 'userapi_token'

export function AuthProvider({ children }){
    const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(Boolean(localStorage.getItem(TOKEN_KEY)));

    useEffect(() => {
        if(!token){
            setUser(null);
            setLoading(false);
            return;
        }

        let cancelled = false;
        
    })
}

export function useAuth(){
    const context = createContext(AuthContext);
    if(!context){
        throw new Error('context is missing');
    }

    return context;
}