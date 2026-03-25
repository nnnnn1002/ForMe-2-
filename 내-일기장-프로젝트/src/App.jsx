import { useState } from 'react'
import './App.css'

function App() {
  const [name, setName] = useState('') // 이름 저장

  const handleStart = () => {
    if (name.trim().length < 2) {
      alert("이름은 2글자 이상 입력해주세요! 😊")
      return
    }
    alert(`${name}님, 환영합니다! 이제 일기를 써볼까요?`)
    // 다음 단계에서 '달력 화면'으로 넘어가게 할 거예요.
  }

  return (
    <div className="container">
      <h1> For Me </h1>
      <p> 이름만 쓰고 바로 시작해요!</p>
      
      <div className="login-box">
        <input 
          type="text" 
          placeholder="이름을 입력하세요" 
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button onClick={handleStart}>시작하기</button>
      </div>
    </div>
  )
}

export default App