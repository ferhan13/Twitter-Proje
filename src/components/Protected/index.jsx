import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { auth } from "../../firebase";


const Protected = () => {
  const [isAuth, setIsAuth] = useState();


  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
       setIsAuth(user ? true : false);
       
    });
  }, []);
  
  console.log(auth);
  

  if (isAuth === false) {
    return <Navigate to="/" replace />;
  }
  return <Outlet />;
}

export default Protected;
