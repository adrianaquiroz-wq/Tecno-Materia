let mesaje='';


function calcular_edad()
{
    let a=Number(document.getElementById("edad").value);
    if (a>=18)
    {
        mesaje='Es mayor de edad';
    }else{
        mesaje = 'Es menor de edad';
    }

    document.getElementById('edadcito').innerText=mesaje;

}