const baseDeDatosCloud = [
    { nombre: "Amazon EC2", tipo: "IaaS", estado: "Activo", costo: 35.00 },
    { nombre: "Google Drive Enterprise", tipo: "SaaS", estado: "Activo", costo: 12.50 },
    { nombre: "Heroku App Server", tipo: "PaaS", estado: "Inactivo", costo: 0.00 },
    { nombre: "Azure Virtual Machines", tipo: "IaaS", estado: "Activo", costo: 40.00 }
];

const cargarServicios=()=>{
    const contenedor=document.getElementById("contenedor-servicios");

    contenedor.innerHTML="";

    baseDeDatosCloud.forEach((datos)=>{
        if(datos.estado==="Activo"){
            contenedor.innerHTML+=`<div class="card">
                <h5> <p>Nombre: </p> ${datos.nombre}
                <p>Tipo: <div class="tipo">${datos.tipo}</div>
                <p>Estado: </p> <div class="activo">${datos.estado}</div>
                <p>Costo: </p> ${datos.costo} </h5>
                </div>`;
        }
        else{
            contenedor.innerHTML+=`<div class="card">
                <h5> <p>Nombre: </p> ${datos.nombre}
                <p>Tipo: </p> <div class="tipo">${datos.tipo}</div>
                <p>Estado: </p> <div class="inactivo">${datos.estado}</div>
                <p>Costo: </p> ${datos.costo} </h5>
                </div>`;
        }
    });
};