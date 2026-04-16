function tipo_cambio()
{
    let a=parseFloat(document.getElementById("bolivianitos").value);
    let operacion=a/6.97;

    document.getElementById('monto_original').innerText=a;

    document.getElementById('monto_nuevo').innerText=operacion.toFixed(2);
}