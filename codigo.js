function enviarMensaje() {
    const nombre = document.getElementById('nombre').value;
    const email = document.getElementById('email').value;
    const mensaje = document.getElementById('mensaje').value;
    
    if (nombre && email && mensaje) {
        alert('Su mensaje fue enviado correctamente!');
    } else {
        alert('Complete todos los campos');
    }
}