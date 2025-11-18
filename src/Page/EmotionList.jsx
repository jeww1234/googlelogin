import React from 'react'
import { useUserStore } from '../store/useUserStore'
import { useNavigate } from "react-router-dom";


const EmotionList = () => {
  const {userInfo, clearUserInfo} = useUserStore();
  const navigate = useNavigate()
  const handleOut= ()=>{
    clearUserInfo()
    navigate("/")
  }
  return (
    <div>
      <h2>감정일기 목록</h2>
      {userInfo && (
        <div>
          <p><strong>이름</strong>{userInfo.name}</p>
          <p><strong>이메일</strong>{userInfo.email}</p>
          <img src={userInfo.picture} alt="Profile" width="50" style={{borderRadius:"50%"}}/>
          <button onClick={handleOut}>로그아웃</button>
        </div>
      )}

    </div>
  )
}

export default EmotionList
