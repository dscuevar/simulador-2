



function mostrarParametros(){
    let componente = document.getElementById("parametros");
    let componenteClientes = document.getElementById("clientes");
    let componenteCredito = document.getElementById("credito");
    let listaClass = componente.classList;
    let listaClassClientes = componenteClientes.classList;
    let listaClassCredito = componenteCredito.classList;

    
    listaClass.add("activa");
    listaClassClientes.remove("activa");
    listaClassCredito.remove("activa")

    document.getElementById("tasaInteres").value = 15

}

function mostrarClientes(){
    let componente = document.getElementById("parametros");
    let componenteClientes = document.getElementById("clientes");
    let componenteCredito = document.getElementById("credito");
    let listaClass = componente.classList;
    let listaClassClientes = componenteClientes.classList;
    let listaClassCredito = componenteCredito.classList;

    
    listaClass.remove("activa");
    listaClassClientes.add("activa");
    listaClassCredito.remove("activa")

}

function mostrarCredito(){
    let componente = document.getElementById("parametros");
    let componenteClientes = document.getElementById("clientes");
    let componenteCredito = document.getElementById("credito");
    let listaClass = componente.classList;
    let listaClassClientes = componenteClientes.classList;
    let listaClassCredito = componenteCredito.classList;

    
    listaClass.remove("activa");
    listaClassClientes.remove("activa");
    listaClassCredito.add("activa")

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


function buscarClienteCredito(){
  let clienteBuscado = document.getElementById("buscarCedulaCredito").value
  let tabla = document.getElementById("tablaClientes");
  let buscado = document.getElementById("datosClienteCredito");
  let filas = tabla.children;
  
  
  for(let i = 0; i < filas.length; i++){

        let cedulaTabla =
            filas[i].children[0].textContent;

  if(clienteBuscado == cedulaTabla){
    

    dato1 = filas[i].children[0].textContent;
    dato2 = filas[i].children[1].textContent;
    dato3 = filas[i].children[2].textContent;
    dato4 = filas[i].children[3].textContent;
    dato5 = filas[i].children[4].textContent;

    
    buscado.innerHTML = `

        <table>
        <thead>
            <tr>
            <th>Cédula</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Ingresos</th>
            <th>Egresos</th>
            </tr>
        </thead>
        <tbody>
        <tr>

            <td>${dato1}</td>
            <td>${dato2}</td>
            <td>${dato3}</td>
            <td id="ingresosCredito">${dato4}</td>
            <td id="egresosCredito">${dato5}</td> 
        </tr>
        </tbody>
        </table>
        `
    document.getElementById("buscarCedulaCredito").value = "";

    return true
    }
  }
  alert("cliente no encontrado")

  return false
  

}


function calcularCredito() {
    let ingresos = parseFloat(document.getElementById("ingresosCredito").textContent);
    let egresos = parseFloat(document.getElementById("egresosCredito").textContent);
    let monto = parseFloat(document.getElementById("montoCredito").value);
    let plazo = parseFloat(document.getElementById("plazoCredito").value);
    let tasa = parseFloat(document.getElementById("tasaInteres").value);

    // Calcular disponible
    let disponible = calcularDisponible(ingresos, egresos);

    // Capacidad
    let capacidad = calcularCapacidadPago(disponible);
    document.getElementById("capacidad").innerText = 'Capacidad de pago: '+ capacidad;

    // Interés
    let interes = calcularInteresSimple(monto, tasa, plazo);

    // Total
    let total = calcularTotalPagar(monto, interes);
    document.getElementById("total").innerText = 'Total a pagar: '+ total;

    // Cuota
    let cuota = calcularCuotaMensual(total, plazo);
    document.getElementById("cuota").innerText = 'Cuota mensual: '+ cuota.toFixed(2);    


}

function aprobar(capacidad, cuota){
    let ingresos = parseFloat(document.getElementById("ingresosCredito").textContent);
    let egresos = parseFloat(document.getElementById("egresosCredito").textContent);
    let monto = parseFloat(document.getElementById("montoCredito").value);
    let plazo = parseFloat(document.getElementById("plazoCredito").value);
    let tasa = parseFloat(document.getElementById("tasaInteres").value);

    // Calcular disponible
    let disponible = calcularDisponible(ingresos, egresos);
    let aprobado = aprobarCredito(capacidad, cuota);

    let result = "";

    if(aprobado == false){

        result = "Credito Aprobado";

    } else {

        result = "Credito No Aprobado";
    }

    document.getElementById("resultado").innerText =
        'Resultado del crédito: ' + result;
}


function aprobar(){

    let ingresos =
        parseFloat(document.getElementById("ingresosCredito").textContent);

    let egresos =
        parseFloat(document.getElementById("egresosCredito").textContent);

    let monto =
        parseFloat(document.getElementById("montoCredito").value);

    let plazo =
        parseFloat(document.getElementById("plazoCredito").value);

    let tasa =
        parseFloat(document.getElementById("tasaInteres").value);

    let disponible =
        calcularDisponible(ingresos, egresos);

    let capacidad =
        calcularCapacidadPago(disponible);

    let interes =
        calcularInteresSimple(monto, tasa, plazo);

    let total = calcularTotalPagar(monto, interes);

    let cuota =
        calcularCuotaMensual(total, plazo);

    let aprobado =
        aprobarCredito(capacidad, cuota);

    let result = "";

    if(aprobado){

        resultado.innerText =
            "Resultado del crédito: Crédito Aprobado";

        resultado.className = "aprobado";

    } else {

        resultado.innerText =
            "Resultado del crédito: Crédito No Aprobado";

        resultado.className = "rechazado";
    }

    
}