import { useState } from "react";
import API from "../api/api";

function Register() {
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [password,setPassword]=useState("")

  const register = async () => {

    await API.post("/user/register",{
      name,
      email,
      password
    })

    alert("Registered")
  }

  return (
    <div>

      <h2>Register</h2>

      <input
        placeholder="name"
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="email"
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        placeholder="password"
        onChange={(e)=>setPassword(e.target.value)}
      />

      <button onClick={register}>
        Register
      </button>

    </div>
  );
}

export default Register;