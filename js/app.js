let contador=3;
const pedidos=[];
const vehiculos=[
    {id:"VH-1",capacidad:500,puedeFragil:true,puedePesada:false,autonomia:25,esPesado:false},
    {id:"VH-2",capacidad:1200,puedeFragil:false,puedePesada:true,autonomia:40,esPesado:true},
    {id:"VH-3",capacidad:800,puedeFragil:true,puedePesada:true,autonomia:60,esPesado:true},
    {id:"VH-4",capacidad:300,puedeFragil:true,puedePesada:false,autonomia:15,esPesado:false}
];

function inicializarPedidos(){
    pedidos.push({id:1,direccion:"Zona 10",tipo:"Frágil",distancia:12});
    pedidos.push({id:2,direccion:"Mixco",tipo:"Pesada",distancia:30});
}

function renderPedidos(){
    const tbody=document.getElementById("listaPedidos");
    tbody.innerHTML="";
    pedidos.forEach(p=>{
        const fila=document.createElement("tr");
        fila.innerHTML="<td>"+p.id+"</td><td>"+p.direccion+"</td><td>"+p.tipo+"</td><td>"+p.distancia+" km</td>";
        tbody.appendChild(fila);
    });
}

function simularPostPedido(direccion,tipo,distancia){
    const nuevo={id:contador,direccion:direccion,tipo:tipo,distancia:parseFloat(distancia)};
    pedidos.push(nuevo);
    contador++;
    return {ok:true,pedido:nuevo};
}

function obtenerReglaAvanzadaActiva(indice){
    if(indice<2)return false;
    return pedidos[indice-1].tipo==="Pesada" && pedidos[indice-2].tipo==="Pesada";
}

function simularGetVehiculosAsignacion(){
    const indice=pedidos.length-1;
    const pedido=pedidos[indice];
    const reglaAvanzada=obtenerReglaAvanzadaActiva(indice);

    let candidatos=vehiculos.filter(v=>v.autonomia>=pedido.distancia);

    if(pedido.tipo==="Frágil")candidatos=candidatos.filter(v=>v.puedeFragil);
    if(pedido.tipo==="Pesada")candidatos=candidatos.filter(v=>v.puedePesada);

    if(reglaAvanzada)candidatos=candidatos.filter(v=>!v.esPesado);

    if(candidatos.length===0){
        return {ok:false,mensaje:"No hay vehículo para el pedido "+pedido.id};
    }

    return {ok:true,pedido,vehiculo:candidatos[0]};
}

function mostrarNotificacion(texto){
    const noti=document.getElementById("notificacion");
    noti.textContent=texto;
    noti.classList.remove("oculto");

    setTimeout(()=>{noti.classList.add("mostrar");},50);

    setTimeout(()=>{
        noti.classList.remove("mostrar");
        setTimeout(()=>noti.classList.add("oculto"),400);
    },3000);
}

document.getElementById("btnAgregar").addEventListener("click",function(){
    const direccion=document.getElementById("direccion").value.trim();
    const tipo=document.getElementById("tipoCarga").value;
    const distancia=document.getElementById("distancia").value;

    if(direccion===""||distancia===""){
        alert("Complete todos los campos.");
        return;
    }

    const respuesta=simularPostPedido(direccion,tipo,distancia);
    if(respuesta.ok){
        renderPedidos();
        mostrarNotificacion("Pedido agregado.");
        document.getElementById("direccion").value="";
        document.getElementById("distancia").value="";
    }
});

document.getElementById("btnAsignar").addEventListener("click",function(){
    const respuesta=simularGetVehiculosAsignacion();
    if(!respuesta.ok){
        mostrarNotificacion("⚠ "+respuesta.mensaje);
        return;
    }
    mostrarNotificacion("✔ Pedido "+respuesta.pedido.id+" asignado a "+respuesta.vehiculo.id);
});

inicializarPedidos();
renderPedidos();
