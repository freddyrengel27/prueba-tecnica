import React, {useState, useMemo, useEffect} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";


import { getLocal, saveLocal, clearLocal } from "../utils/localStore.js";
import { set } from "zod";
import Swal from "sweetalert2";


const UserContext = React.createContext();

export const UserProvider = (props) => {

    const navigate = useNavigate()
    const [userInfo, setUserInfo] = useState(null);
    const [stateSesion, setStateSesion] = useState(false);
    const [loader, setLoader] = useState(true);


    useEffect(() =>{
        if(getLocal("token")){
            session(getLocal("token"))
            return
        }
        setLoader(false);
    }, []);

    const session = async (token) => {
        try {
            setLoader(true);
            const {data} = await axios.get(import.meta.env.VITE_APP_HOST_API + "users/me", {
                headers: {
                    Authorization: token
                }
            });
            await setUserInfo(data);
            setStateSesion(true);
            setLoader(false);
            navigate("/houses");
        } catch (error) {
            Swal.fire({
                icon: "error",
                title: "La sesión ha expirado, por favor inicie sesión nuevamente"    
              });
            clearLocal("token");
            setStateSesion(false);
            setUserInfo(null);
            setLoader(false);
            navigate("/login")
        }
    }


    const logout = () =>{
        clearLocal("token");
        setStateSesion(false)
        setUserInfo(null)
        navigate("/login")
    };

    const values = {
        userInfo,
        session,
        stateSesion,
        logout,
        loader
    }

    return(<UserContext.Provider value={values} {...props} />) 
};

export const useUsuario = () =>{
    const userOpitions = React.useContext(UserContext);
    if(!userOpitions) throw new Error("NO hay contexto");
    return userOpitions
};