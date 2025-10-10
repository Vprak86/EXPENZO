import React, { useState } from 'react'

const Login = () => {
    const [userName, setUserName] = useState("");
    const [pass, setPass] = useState("");
    function checkUser(){

    }

  return (
    <main>
      <form onSubmit={checkUser} >
        <div class="input-container">
          <input
            type="text"
            placeholder="UserName"
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Password"
            value={pass}
            onChange={(e) => setPass(e.target.value)}
          />
        </div>
        <div>
          <button>Login</button>
        </div>
      </form>
    </main>
  )
}

export default Login