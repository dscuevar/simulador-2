



function mostrarParametros(){
    let componente = document.getElementById("parametros");
    let componenteClientes = document.getElementById("clientes");
    let listaClass = componente.classList;
    let listaClassClientes = componenteClientes.classList;
    document.getElementById("tasaInteres").value = 15
    
    listaClass.add("activa");
    listaClassClientes.remove("activa");

}

function mostrarClientes(){
    let componente = document.getElementById("parametros");
    let componenteClientes = document.getElementById("clientes");
    let listaClass = componente.classList;
    let listaClassClientes = componenteClientes.classList;
    listaClass.remove("activa");
    listaClassClientes.add("activa");
}


guardarTasa = function (){
  tasa = recuperarInt("tasaInteres")  
  if (tasa >= 10 && tasa <= 20 ){
    alert("✔ Si es válido, tasa configurada en "+ tasa)
  } else {
  alert("La tasa debe estar entre 10% y 20%")
  }

}


function agregarCliente() {

    let cedula = document.getElementById("txtCedula").value;
    let nombre = document.getElementById("txtNombre").value;
    let apellido = document.getElementById("txtApellido").value;
    let ingresos = document.getElementById("ingresos").value;
    let egresos = document.getElementById("egresos").value;

    let tabla = document.getElementById("tablaClientes");

    tabla.innerHTML += `

        <tr>

            <td>${cedula}</td>
            <td>${nombre}</td>
            <td>${apellido}</td>
            <td>${ingresos}</td>
            <td>${egresos}</td>

            <td>
                <button class="button" onclick="actualizar(this)">
                    Actualizar
                </button>
                <button class="button" onclick="eliminarFila(this)">
                    Eliminar
                </button>
                
            </td>

        </tr>
    `;
    limpiar();
    
}


function limpiar(){
    document.getElementById("txtCedula").value = "";
    document.getElementById("txtNombre").value = "";
    document.getElementById("txtApellido").value = "";
    document.getElementById("ingresos").value = "";
    document.getElementById("egresos").value = "";
}

function buscarCliente(){
  let clienteBuscado = document.getElementById("txtCedula").value
  let tabla = document.getElementById("tablaClientes");
  let filas = tabla.children;
  
  for(let i = 0; i < filas.length; i++){

        let cedulaTabla =
            filas[i].children[0].textContent;

  if(clienteBuscado == cedulaTabla){
    alert('Ya existe un cliente con esa cedula');
    return true
    }

  }
  return false

}


function guardarCliente(){

    let existe = buscarCliente();

    if(existe == false){

        agregarCliente();
    }
}

function actualizar(boton) {


    let fila = boton.parentNode.parentNode;

    dato1 = fila.children[0].textContent;
    dato2 = fila.children[1].textContent;
    dato3 = fila.children[2].textContent;
    dato4 = fila.children[3].textContent;
    dato5 = fila.children[4].textContent;




    document.getElementById("txtCedula").value = dato1;
    document.getElementById("txtNombre").value = dato2;
    document.getElementById("txtApellido").value = dato3;
    document.getElementById("ingresos").value = dato4;
    document.getElementById("egresos").value = dato5;

eliminarFila(boton)
}





function eliminarFila(boton) {

    let fila = boton.parentNode.parentNode;

    fila.remove();
}

