const URL = "https://localhost:7054/api/";

export function login(user, pass) { //funcion que se llama login y que recibe dos parametros: user y pass
    let datos = { user: user, pass: pass }; //inicializamos un objeto llamado datos que tiene dos propiedades: user y pass
    return fetch(URL + "autenticacion", { //URL + nombre de la ruta (Seteada anteriormente en C#)
        method: "POST", //metodo de la peticion (puede ser GET, POST, PUT, DELETE, etc.)
        body: JSON.stringify(datos), //cuerpo de la peticion es un string con los datos en formato JSON
        headers: { //Como se van a enviar los datos en formato JSON, se debe especificar en los headers
            "Content-Type": "application/json",
        },
    })
        .then(data => data.text()) //convertimos la respuesta a texto
}