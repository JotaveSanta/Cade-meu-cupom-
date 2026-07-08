function calculardesconto(){
    let valor = document.getElementById("valordacompra").value;
    let mercado = document.getElementById("selecionarcupom").value;
    let cupom = document.getElementById("cupom").value;
    console.log(mercado)

    if(mercado == "Carrefour"){
        if(cupom == "CARREFOUR10"){
            let desconto = 90*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom CARREFOUR10 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "CARREFOUR20"){
            let desconto = 80*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom CARREFOUR20 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "CARREFOUR30"){
            let desconto = 70*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom CARREFOUR30 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else{
            alert("Cupom não reconhecido nesse mercado.")
        }
    }

    if(mercado == "Walmart"){
        if(cupom == "WALMART10"){
            let desconto = 90*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom WALMART10 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "WALMART20"){
            let desconto = 80*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom WALMART20 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "WALMART30"){
            let desconto = 70*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom WALMART30 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else{
            alert("Cupom não reconhecido nesse mercado.")
        }
    }

    if(mercado == "Walmart"){
        if(cupom == "WALMART10"){
            let desconto = 90*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom WALMART10 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "WALMART20"){
            let desconto = 80*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom WALMART20 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "WALMART30"){
            let desconto = 70*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom WALMART30 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else{
            alert("Cupom não reconhecido nesse mercado.")
        }
    }

     if(mercado == "Asun"){
        if(cupom == "ASUN10"){
            let desconto = 90*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom ASUN10 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "ASUN20"){
            let desconto = 80*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom ASUN20 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "ASUN30"){
            let desconto = 70*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom ASUN30 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else{
            alert("Cupom não reconhecido nesse mercado.")
        }
    }

     if(mercado == "Rissul"){
        if(cupom == "RISSUL10"){
            let desconto = 90*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom RISSUL10 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "RISSUL20"){
            let desconto = 80*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom RISSUL20 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else if(cupom == "RISSUL30"){
            let desconto = 70*valor/100
            console.log(desconto)
            document.getElementById("caixa").innerText = 'Com seu cupom RISSUL30 sua compra ficou:'
            document.getElementById("caixa2").innerText = "R$"+(desconto)
        }
        else{
            alert("Cupom não reconhecido nesse mercado.")
        }
    }


}