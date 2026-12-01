let cart =[]
let getItem =JSON.parse(localStorage.getItem('cart'))
let userinput = document.getElementById('input').value


function addItem(){
let userinput = document.getElementById('input').value
if (userinput.trim() ===''){
    alert('kindly,fill the input')
}else{
    cart.push(userinput)
    localStorage.setItem('info',JSON.stringify(cart))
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
    localStorage.setItem('info',JSON.stringify(cart))
    displayItem()
    }
}

function deleteFirstItem(){
     let check= confirm('Are you sure you want to delete')
    if (cart.length===0){
        alert("There's nothing to delete")
    }else if(check==true){
      cart.shift(display)
      localStorage.setItem('info',JSON.stringify(cart))
    displayItem()
    }
    else{
        localStorage.setItem('info',JSON.stringify(cart))
    displayItem()
    }

    }


function deleteLastItem(){
     let check= confirm('Are you sure you want to delete')
     if (check==true){
    cart.pop()
    localStorage.setItem('info',JSON.stringify(cart))
    displayItem()
      } else {
    localStorage.setItem('info',JSON.stringify(cart))
        displayItem()
      }
}

function addToFirstItem(){
let userinput = document.getElementById('input').value

    cart.unshift()
    input.value
    localStorage.setItem('info',JSON.stringify(cart))

    displayItem()
}
function addToLastItem(){
let userinput = document.getElementById('input').value

    cart.push(userinput)
    input.value
    localStorage.setItem('info',JSON.stringify(cart))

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
    localStorage.setItem('info',JSON.stringify(i,1))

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



// 1. Load saved cart from localStorage, or start with an empty array
/*let cart = JSON.parse(localStorage.getItem('info')) || [];
const inputField = document.getElementById('input');
const displayArea = document.getElementById('display');

// Render saved items immediately when the page loads
displayItem();

function saveAndRender() {
    localStorage.setItem('info', JSON.stringify(cart));
    displayItem();
}

function addItem() {
    let userinput = inputField.value.trim();
    if (userinput === '') {
        alert('Kindly fill the input');
        return;
    }
    cart.push(userinput);
    inputField.value = '';
    saveAndRender();
}

function addToFirstItem() {
    let userinput = inputField.value.trim();
    if (userinput === '') {
        alert('Kindly fill the input');
        return;
    }
    cart.unshift(userinput);
    inputField.value = '';
    saveAndRender();
}

function addToLastItem() {
    addItem(); // Does the exact same thing as addItem()
}

function deleteFirstItem() {
    if (cart.length === 0) {
        alert("There's nothing to delete");
        return;
    }
    if (confirm('Are you sure you want to delete the first item?')) {
        cart.shift();
        saveAndRender();
    }
}

function deleteLastItem() {
    if (cart.length === 0) {
        alert("There's nothing to delete");
        return;
    }
    if (confirm('Are you sure you want to delete the last item?')) {
        cart.pop();
        saveAndRender();
    }
}

function deleteAllItem() {
    if (cart.length === 0) {
        alert("There's nothing to delete");
        return;
    }
    if (confirm('Are you sure you want to delete all items?')) {
        cart = [];
        saveAndRender();
    }
}

function removeItem(index) {
    if (confirm('Are you sure you want to delete this item?')) {
        cart.splice(index, 1);
        saveAndRender();
    }
}

function displayItem() {
    displayArea.innerHTML = '';
    for (let index = 0; index < cart.length; index++) {
        displayArea.innerHTML += `
            <div>
                <p>${index + 1}. ${cart[index]}</p>
                <button type="button" onclick="removeItem(${index})">Delete Item</button>
            </div>
        `;
    }
}
*/