
let operacionPendiente='';

function agregar(signo)
{
    operacionPendiente=signo;

}


function calcular()
{
    
    let a=Number(document.getElementById('num1').value);
    let b=Number(document.getElementById('num2').value);
    let res=0;

    if (operacionPendiente === '+')
    {
            res=a+b;
    }else if(operacionPendiente==='-')
    {
        res=a-b;
    }else if(operacionPendiente==='*')
    {
        res=a*b;
    }else if(operacionPendiente==='/')
    {
        if (b !== 0){
            res=a/b;
        }else{
            res="No se puede dividir por 0";
        }
    }else{
        res="Elige una operacion";
    }

    document.getElementById('resultado').innerText=res;

}   


