import { useEffect } from "react";
import { useUsuario } from "../contex/user-context.jsx";
import Loader from "./Loader.jsx";


export default function SessionLoad({children}){

    const { loader } = useUsuario();

    if(loader) {
        return <Loader />
    }

    return (children);
}