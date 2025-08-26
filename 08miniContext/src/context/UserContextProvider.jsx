import React from "react";
import UserContext from "./UserContext.js";
import { useState } from "react";
const UserContextProvider = ({children})=>{
    //children is a genric name to any of the object or element or a variable or anyhting u pass to this function and u want to access it globally
   const [user,setUser] = useState(null)
    return(
        //user is given to get the details setUser to upload the details in the login.jsx
    <>
        <UserContext.Provider value={{user, setUser}}>
            {children}
        </UserContext.Provider>
    </>
   )
   
}

export default UserContextProvider