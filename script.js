let cart =[]

let userinput = document.getElementById('input').value


function addItem(){
let userinput = document.getElementById('input').value
if (userinput.trim() ==''){
    alert('kindly,fill the input')
}else{
    cart.push(userinput)
    input.value =''

    document.getElementById('display').innerHTML=''
    for(let index =0; index < cart.length; index++){
        document.getElementById('display') .innerHTML += `<p> ${index +1}  ${cart[index]}</p>`
    }

}
}


function deleteAllItem(){
    cart=[]
    document.getElementById('display').innerHTML=''
    for(let index =0; index < cart.length; index++){
        document.getElementById('display') .innerHTML += `<p> ${index +1}  ${cart[index]}</p>`
    }
}
function deleteFirstItem(){
    cart.shift(display)
    document.getElementById('display').innerHTML=''
    for(let index =0; index < cart.length; index++){
        document.getElementById('display') .innerHTML += `<p> ${index +1}  ${cart[index]}</p>`
    }
}

function deleteLastItem(){
    cart.pop(display)
    document.getElementById('display').innerHTML=''
    for(let index =0; index < cart.length; index++){
        document.getElementById('display') .innerHTML += `<p> ${index +1}  ${cart[index]}</p>`
    }
}

function addToFirstItem(){
let userinput = document.getElementById('input').value

    cart.unshift(userinput)
    input.value
    document.getElementById('display').innerHTML=''
    for(let index =0; index < cart.length; index++){
        document.getElementById('display') .innerHTML += `<p> ${index +1}  ${cart[index]}</p>`
    }
}
function addToLastItem(){
let userinput = document.getElementById('input').value

    cart.push(userinput)
    input.value
    document.getElementById('display').innerHTML=''
    for(let index =0; index < cart.length; index++){
        document.getElementById('display') .innerHTML += `<p> ${index +1}  ${cart[index]}</p>`
    }
}
// mordern function
// const addItem= () =>{

// }