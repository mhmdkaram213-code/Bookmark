var productNameInput = document.getElementById('productName');
var productPriceInput = document.getElementById('productPrice');
var productImageInput = document.getElementById('productImage');
var productCategoryInput = document.getElementById('productCategory');
var productDescInput = document.getElementById('productDesc');
var updateBtn = document.getElementById('updateBtn');
var addBtn = document.getElementById('addBtn');
var myIndex

var allProduct
if (localStorage.getItem('productsContainer')===null) { //zebon gded
    allProduct=[]; 
}
else{ //zebon 3dem
    allProduct=JSON.parse(localStorage.getItem('productsContainer')); 
    displayProducts(allProduct);
}
function addProduct() { 

    if (validAllInput(productNameInput)&&
        validAllInput(productPriceInput)&&
        validAllInput(productCategoryInput)&&
        validAllInput(productDescInput)) 
    {
        var product={
        name:productNameInput.value,
        price:productPriceInput.value,
        imgSrc:`images/${productImageInput.files[0]?.name}`,
        category:productCategoryInput.value,
        desc:productDescInput.value
    }
    allProduct.push(product);
    console.log(allProduct);
    localStorage.setItem('productsContainer' , JSON.stringify(allProduct))
    displayProducts(allProduct);
    clearProduct();
} 
    }
     


//-------------Cartona Products in HTML--------------------
function displayProducts(arr) {
    var cartona=''
    for (var i = 0; i < arr.length; i++) {
        cartona+=`<tr>
                <td>${arr[i].name}</td>
                <td>${arr[i].price}</td>
                <td><img src="${arr[i].imgSrc}" alt=""></td>
                <td>${arr[i].category}</td>
                <td>${arr[i].desc}</td>
                <td><button onclick="getFormForUpdate(${i})" class="btn btn-warning btn-sm">Update</button></td>
                <td><button onclick="deleteProduct(${i})" class="btn btn-danger btn-sm">Delete</button></td>
                </tr>`
    }
    document.getElementById('tableData').innerHTML=cartona
}

//-------------Clear Products--------------------
function clearProduct() {
    productNameInput.value=null;
    productPriceInput.value=null;
    productImageInput.value=null;
    productCategoryInput.value=null;
    productDescInput.value=null;
}

//-------------Delete Products--------------------
function deleteProduct(productIndex) {
    allProduct.splice(productIndex,1);
    localStorage.setItem('productsContainer' , JSON.stringify(allProduct))
    displayProducts(allProduct);
}

//-------------Search Products--------------------
function searchProduct(term) {
    var matchedProducts=[];
    for (var i = 0; i < allProduct.length; i++) {  
        if (allProduct[i].name.toLowerCase().includes(term.toLowerCase())==true) {
            matchedProducts.push(allProduct[i])
        }
    }
    displayProducts(matchedProducts);
}

//-------------Get Form For Update Products--------------------
function getFormForUpdate(index) {
    myIndex=index
    addBtn.classList.replace('d-block' , 'd-none');
    updateBtn.classList.replace('d-none' ,'d-block');
    productNameInput.value=allProduct[index].name;
    productPriceInput.value=allProduct[index].price;
    productCategoryInput.value=allProduct[index].category;
    productDescInput.value=allProduct[index].desc;
}

//-------------Update Products-------------------
function updateProduct() {
    allProduct[myIndex].name =productNameInput.value;
    allProduct[myIndex].price=productPriceInput.value;
    allProduct[myIndex].category=productCategoryInput.value;
    allProduct[myIndex].desc=productDescInput.value;
    if (productImageInput.files.length>0) {
        allProduct[myIndex].imgSrc=`images/${productImageInput.files[0].name}`
    }
    displayProducts(allProduct)
    localStorage.setItem('productsContainer' , JSON.stringify(allProduct));
    updateBtn.classList.replace('d-block' , 'd-none');
    addBtn.classList.replace('d-none' ,'d-block');
    clearProduct()
}

//-------------Validate Products-------------------
function validAllInput(element) {
    var val=element.value;
    var id =element.id;
    var regex={
        productName: /^[A-Z][a-z]{3,5}$/,
        productPrice: /^[1-9][0-9]{3,5}$/,
        productCategory: /^(Tv|Screens|LaptopS|Mobiles)$/,
        productDesc: /^.{6,20}$/
    }
    if (regex[id].test(val)==true) {
        element.classList.add('is-valid')
        element.classList.remove('is-invalid')
        element.nextElementSibling.classList.replace('d-block','d-none')
        return true
    }
    else{
        element.classList.add('is-invalid')
        element.classList.remove('is-valid')
        element.nextElementSibling.classList.replace('d-none','d-block')
        return false
    }
}



// function validName() {
//     var regexName=/^[A-Z][a-z]{3,5}$/;
//     var productName=productNameInput.value;
//     var alertName=document.getElementById('alertName');
//     if (regexName.test(productName)==true) {
//         console.log('match');
//         productNameInput.classList.add('is-valid')
//         productNameInput.classList.remove('is-invalid')
//         alertName.classList.replace('d-block','d-none')
//         return true
//     }
//     else {
//         console.log('no match');
//         productNameInput.classList.remove('is-valid')
//         productNameInput.classList.add('is-invalid')
//         alertName.classList.replace('d-none','d-block')
//         return false
//     }
// }
// function validPrice() {
//     var regexPrice=/^[1-9][0-9]{3,5}$/;
//     var productPrice=productPriceInput.value;
//     var alertPrice=document.getElementById('alertPrice');
//     if (regexPrice.test(productPrice)==true) {
//         console.log('match');
//         productPriceInput.classList.add('is-valid')
//         productPriceInput.classList.remove('is-invalid')
//         alertPrice.classList.replace('d-block','d-none')
//         return true
//     }
//     else {
//         console.log('no match');
//         productPriceInput.classList.remove('is-valid')
//         productPriceInput.classList.add('is-invalid')
//         alertPrice.classList.replace('d-none','d-block')
//         return false
//     }
// }