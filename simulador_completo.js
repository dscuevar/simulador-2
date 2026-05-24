
let creditos = [

    {
        cedula: "1712345678",
        nombre: "Juan",
        apellido: "Pérez",
        monto: 3000,
        tasa: 15,
        plazo: 12,
        cuota: 287.50
    },

    {
        cedula: "1723456789",
        nombre: "María",
        apellido: "Gómez",
        monto: 5000,
        tasa: 14,
        plazo: 24,
        cuota: 237.50
    },

    {
        cedula: "1734567890",
        nombre: "Carlos",
        apellido: "Ramírez",
        monto: 1500,
        tasa: 16,
        plazo: 6,
        cuota: 290.00
    }

];

let encontrados = [];

let VIP = [];

let montoMax = 0;

function mostrarSeccion(idSeccion){

    document.getElementById("parametros")
        .classList.remove("activa");

    document.getElementById("clientes")
        .classList.remove("activa");

    document.getElementById("credito")
        .classList.remove("activa");

    document.getElementById("historial")
        .classList.remove("activa");

    document.getElementById("acercaDe")
        .classList.remove("activa");

    document.getElementById(idSeccion)
        .classList.add("activa");

    if(idSeccion == "historial"){
        pintarCreditos(creditos)
    }

}



guardarTasa = function (){
  tasa = recuperarInt("tasaInteres")  
  if (tasa >= 10 && tasa <= 20 ){
    alert("✔ Si es válido, tasa configurada en "+ tasa)
  } else {
  alert("La tasa debe estar entre 10% y 20%")
  }

}

guardarMonto = function (){
  montoMax = recuperarInt("montoMax")  
  if (montoMax > 0){
    alert("✔ Si es válido, monto configurado en "+ montoMax)
  } else {
  alert("El monto debe ser mayor a 0 USD")
  }

}



function agregarCliente() {

    let cedula = document.getElementById("txtCedula").value;
    let nombre = document.getElementById("txtNombre").value;
    let apellido = document.getElementById("txtApellido").value;
    let ingresos = document.getElementById("ingresos").value;
    let egresos = document.getElementById("egresos").value;
    let telefono = document.getElementById("telefono").value;


    let tabla = document.getElementById("tablaClientes");

    tabla.innerHTML += `

        <tr>

            <td>${cedula}</td>
            <td>${nombre}</td>
            <td>${apellido}</td>
            <td>${ingresos}</td>
            <td>${egresos}</td>
            <td>${telefono}</td>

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
    document.getElementById("telefono").value = "";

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
    dato6 = fila.children[5].textContent;




    document.getElementById("txtCedula").value = dato1;
    document.getElementById("txtNombre").value = dato2;
    document.getElementById("txtApellido").value = dato3;
    document.getElementById("ingresos").value = dato4;
    document.getElementById("egresos").value = dato5;
    document.getElementById("telefono").value = dato6;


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
            <th id="cedulaH">Cédula</th>
            <th id="nombreH">Nombre</th>
            <th id="apellidoH">Apellido</th>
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

    if (monto <= montoMax){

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

    } else {
        alert("Monto superior al disponible")
    }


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

        document.getElementById("botonesAsignar").innerHTML = 
        `   <button id="btnAsignarCredito" onclick="asignar()">
            Asignar crédito
            </button>
        `

        let credito = {

            cedula: dato1,
            nombre: dato2,
            apellido: dato3,

            monto: monto,
            tasa: tasa,
            plazo: plazo,
            cuota: cuota

        };

        creditos.push(credito);



    } else {

        resultado.innerText =
            "Resultado del crédito: Crédito No Aprobado";

        resultado.className = "rechazado";
        document.getElementById("botonesAsignar").innerHTML = ""

        
    }

    
}

function pintarCreditos(arreglo){

    let tabla =
        document.getElementById("tablaCreditos");

    tabla.innerHTML = "";

    for(let i = 0; i < arreglo.length; i++){

        let credito = arreglo[i];

        tabla.innerHTML += `

        <tr>

            <td>${credito.cedula}</td>
            <td>${credito.nombre}</td>
            <td>${credito.apellido}</td>
            <td>${credito.monto}</td>
            <td>${credito.tasa} %</td>
            <td>${credito.plazo} meses</td>
            <td>${Number(credito.cuota).toFixed(2)}</td>

            <td>
                <button onclick="eliminarCredito(${i})">
                    Eliminar
                </button>
            </td>

        </tr>
        `;
    }
}




function buscarCreditos(cedula){

    let encontrados = [];

    for(let i = 0; i < creditos.length; i++){

        if(creditos[i].cedula == cedula){

            encontrados.push(creditos[i]);
        }
    }

    return encontrados;
}

function buscarCreditosCliente(){

    let cedula =
        document.getElementById("buscarCedulaListado").value;

    let encontrados =
        buscarCreditos(cedula);

    pintarCreditos(encontrados);
}

function buscarCreditosVIP(){

    let VIP =
        buscarVIP();

    pintarCreditos(VIP);
}

function buscarVIP(monto){

    let VIP = [];

    for(let i = 0; i < creditos.length; i++){

        if(creditos[i].monto >= 5000){

            VIP.push(creditos[i]);
        }
    }

    return VIP;
}


function asignarCredito(){

    let cuota = parseFloat(
        document.getElementById("cuota")
            .textContent
            .replace("Cuota mensual: ", "")
    );

    cuota = Number(cuota.toFixed(2));

    let credito = {

        cedula: dato1,
        nombre: dato2,
        apellido: dato3,

        monto:
            parseFloat(document.getElementById("montoCredito").value),

        tasa:
            parseFloat(document.getElementById("tasaInteres").value),

        plazo:
            parseFloat(document.getElementById("plazoCredito").value),

        cuota: cuota

    };

    creditos.push(credito);

    pintarCreditos(creditos);
}

function eliminarCredito(indice){

    creditos.splice(indice, 1);

    encontrados.splice(indice, 1);

    pintarCreditos(creditos);
}
