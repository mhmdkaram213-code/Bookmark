var productBookmarkNameInput=document.getElementById('bookmarkName');
var productWebsiteURLInput=document.getElementById('websiteURL');
var searchInput=document.getElementById('searchInput');
var allProduct
if (localStorage.getItem('myProductContainer')==null) {
    allProduct=[];
}
else{
    allProduct=JSON.parse(localStorage.getItem('myProductContainer'));
    displayProducts();
}
function submitProduct() {
    if (validAllInput(productBookmarkNameInput)&&
        validAllInput(productWebsiteURLInput)) 
    {
        var product={
        name:productBookmarkNameInput.value,
        website:productWebsiteURLInput.value
    }
    allProduct.push(product);
    console.log(allProduct);
    localStorage.setItem('myProductContainer',JSON.stringify(allProduct));
    displayProducts();
    clearProduct();
}
}
//-------------Cartona Products in HTML--------------------
function displayProducts() {
    var cartona=''
    for (var i = 0; i < allProduct.length; i++) {
        cartona+=`<tr>
                <td>${[i+1]}</td>
                <td>${allProduct[i].name}</td>
                <td><button onclick='visitProduct(${i})' class="btn text-white px-3 btn-visit"><i class="fa-solid fa-eye pe-4"></i>Visit</button></td>
                <td><button onclick='deleteProduct(${i})' class="btn bg-danger text-white btn-delete px-3 "><i class="fa-solid fa-trash-can pe-4"></i>Delete</button></td>
                </tr>`
    }
    document.getElementById('myData').innerHTML=cartona
}
//-------------Clear Products--------------------
function clearProduct() {
    productBookmarkNameInput.value=null;
    productWebsiteURLInput.value=null;
    productBookmarkNameInput.classList.remove('is-valid', 'is-invalid');
    productWebsiteURLInput.classList.remove('is-valid', 'is-invalid');
}
//-------------Delete Products--------------------
function deleteProduct(index) {
    allProduct.splice(index,1);
    localStorage.setItem('myProductContainer',JSON.stringify(allProduct));
    displayProducts()
}
//-------------Visit Products--------------------
function visitProduct(index) {
    var url=allProduct[index].website;
    // if (!url.startsWith('http://') && !url.startsWith('https://')) The condition adds https:// if the user writes, for example, google.com only.
    //{
    //     url = 'https://' + url;
    // }
    window.open(url, '_blank');
}
//-------------Search Products--------------------
function searchProduct() {
    var term=searchInput.value;
    cartona=''
    for (var i = 0; i < allProduct.length; i++) {
        if (allProduct[i].name.toLowerCase().includes(term.toLowerCase())==true) {
           cartona+=`<tr>
                <td>${[i+1]}</td>
                <td>${allProduct[i].name}</td>
                <td><button onclick='visitProduct(${i})' class="btn text-white px-3 btn-visit"><i class="fa-solid fa-eye pe-4"></i>Visit</button></td>
                <td><button onclick='deleteProduct(${i})' class="btn bg-danger text-white btn-delete px-3 "><i class="fa-solid fa-trash-can pe-4"></i>Delete</button></td>
                </tr>`
        }
    }
    document.getElementById('myData').innerHTML=cartona
}
''.toLowerCase
//-------------Validate Products-------------------
function validAllInput(element) {
    var val=element.value;
    var id=element.id;
    var regex={
        bookmarkName:/^[A-Z][a-z0-9]{2,}$/,
        websiteURL:/^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/
    }
    if (regex[id].test(val)==true) {
        element.classList.add('is-valid');
        element.classList.remove('is-invalid');
        element.nextElementSibling.classList.replace('d-block','d-none');
        return true;
    }
    else{
        element.classList.add('is-invalid');
        element.classList.remove('is-valid');
        element.nextElementSibling.classList.replace('d-none','d-block');
        return false;
    }
}