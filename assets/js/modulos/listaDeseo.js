const tableLista = document.querySelector("#tableListaDeseo tbody");
document.addEventListener('DOMContentLoaded', function() {
    getListaDeseo()
})

function getListaDeseo() {
    const url = base_url + 'principal/listaDeseo';
    const http = new XMLHttpRequest();
    http.open('POST', url, true)
    http.send(JSON.stringify(listaDeseo));
    http.onreadystatechange = function() {
       if (this.readyState == 4 && this.status == 200) {
        const res = JSON.parse(this.responseText);
        let html = '';
        res.forEach(producto =>{
            html += `<tr>
                    <td>
                    <img class="img-thumbnail rounded-circle" src="${producto.imagen}" alt="" width="100">
                    </td>
                    <td>${producto.nombre}</td>
                    <td>${producto.precio}</td>
                    <td>${producto.cantidad}</td>
                    <td>
                    <button class="btn btn-danger btnEliminarDeseo" type="button" prod="${producto.id}" ><i class="fas fa-trash"></i></button>
                    <button class="btn btn-info" type="button"><i class="fas fa-cart-plus"></i></button>
                    </td>
                    </tr>
                    `;
        });
        tableLista.innerHTML = html;
        btnEliminarDeseo(); 
        } 
    }
}
function btnEliminarDeseo() {
    let listaEliminar = document.querySelectorAll('.btnEliminarDeseo');
    for (let i = 0; i < listaEliminar.length; i++) {
        listaEliminar[1].addEventListener('click', function() {
            let idProducto = listaEliminar[i].getAttribute('prod');
            alert(idProducto);
        })
    }
}