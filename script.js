let cart =[]

let userinput = document.getElementById('input').value


function addItem(){
let userinput = document.getElementById('input').value
if (userinput.trim() ===''){
    alert('kindly,fill the input')
}else{
    cart.push(userinput)
    displayItem()
    input.value =''
}
}


function deleteAllItem(){
      let check= confirm('Are you sure you want to delete')
if (check==true){
    cart=[]
    displayItem()
}else{
    displayItem()
    }
}

function deleteFirstItem(){
     let check= confirm('Are you sure you want to delete')
    if (cart.length===0){
        alert("There's nothing to delete")
    }else if(check==true){
      cart.shift(display)
    displayItem()
    }
    else{
    displayItem()
    }

    }


function deleteLastItem(){
     let check= confirm('Are you sure you want to delete')
     if (check==true){
    cart.pop(display)
    displayItem()
      } else {
        displayItem()
      }
}

function addToFirstItem(){
let userinput = document.getElementById('input').value

    cart.unshift(userinput)
    input.value
    displayItem()
}
function addToLastItem(){
let userinput = document.getElementById('input').value

    cart.push(userinput)
    input.value
   displayItem()
}
function displayItem(){
    document.getElementById('display').innerHTML=''
    for(let index =0; index < cart.length; index++){
        document.getElementById('display').innerHTML += `<p> ${index +1}  ${cart[index]}</p><button onclick ="removeItem(${index})">Delete Item</button>`;

    }
}
function removeItem(i){
    let check= confirm('Are you sure you want to delete')
     if (check==true){

        cart.splice(i,1)
        displayItem()
 }else{
        displayItem()
    }
}
    // if(cart.length <1){
    //     alert('Nothing to delete here')
   

// mordern function
// const addItem= () =>{

// }



