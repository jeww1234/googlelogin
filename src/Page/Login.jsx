import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useUserStore } from "../store/useUserStore";

const Login = () => {
  const navigate = useNavigate();

  const {setUserInfo} = useUserStore();

  const handleLoginS = (response) => {
    console.log("login");
    const userCredential = response.credential;
    const user = jwtDecode(userCredential); // JWT 토큰 디코딩
    setUserInfo(user);
    navigate("/diary");
  };

  const handleLoginF = (error) => {
    console.error("로그인 실패:", error);
  };

  return (
    <div>
      <img src="/logo.png" alt="logo" style={{ width: "300px" }} />
      <GoogleLogin onSuccess={handleLoginS} onError={handleLoginF} useOneTap></GoogleLogin>
    </div>
  );
};

export default Login;
