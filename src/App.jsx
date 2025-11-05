import { useState } from 'react'
import * as API from './services/data'

export function App() {
  const [teacher, setTeacher] = useState({ usuario: '', pass: '' })
  async function handleSubmit(e) {
    e.preventDefault();
    const response = await API.login(teacher.usuario, teacher.pass);
    if (response !== "OK") {
      alert("Credenciales inválidas");
    } else {
      alert("Login exitoso");
    }
  }
  return (
    <>
      <h1>Iniciar Sesion</h1>
      <form id="formulario" onSubmit={handleSubmit}>
        Usuario<input type="text" id="user" onChange={event => setTeacher({ ...teacher, usuario: event.target.value })} /><br />
        Contraseña<input type="password" id="pass" onChange={event => setTeacher({ ...teacher, pass: event.target.value })} /><br />
        <input type="submit" value="Iniciar Sesion" />
      </form>
    </>
  )
}

