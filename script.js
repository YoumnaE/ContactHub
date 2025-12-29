var Name = document.getElementById("Name");
var phoneNumber = document.getElementById("phone");
var email = document.getElementById("email");
var address = document.getElementById("address");
var group = document.getElementById("group");
var notes = document.getElementById("notes");
var favorite = document.getElementById("favorite");
var emergency = document.getElementById("emergency");
var contactList = [];
var addBtn= document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var searchBar = document.getElementById("searchBar");
var favoriteContacts = [];
var emergencyContacts = [];
var regex= {
        Name:{
            value:/^[A-Za-z](2,20)/,
            isValid: false
        },
        email:{
            value: /[^@ \t\r\n]+@[^@ \t\r\n]+\.[^@ \t\r\n]+/,
            isValid: false
        } 
    }

if (localStorage.getItem("contactList") != null){
    contactList = JSON.parse(localStorage.getItem("contactList"));
    displayContact(contactList)
}
if (localStorage.getItem("favoriteContacts") != null) {
    favoriteContacts = JSON.parse(localStorage.getItem("favoriteContacts"));
    displayFavorites(favoriteContacts);
}

if (localStorage.getItem("emergencyContacts") != null) {
    emergencyContacts = JSON.parse(localStorage.getItem("emergencyContacts"));
    displayEmergency(emergencyContacts);
}

function addContact(){
    var contact = {
        contactName: Name.value,
        phoneNumber: phoneNumber.value,
        email: email.value,
        address: address.value,
        group: group.value,
        notes: notes.value,
        favorite: favorite.checked,
        emergency: emergency.checked,
    }
    contactList.push(contact);
    localStorage.setItem("contactList", JSON.stringify(contactList))
    displayContact(contactList);
    if (contact.favorite) {
        favoriteContacts.push(contact);
    }
    if (contact.emergency) {
        emergencyContacts.push(contact);
    }
    clear()

    const modal = bootstrap.Modal.getInstance(
        document.getElementById('exampleModal')
    );
    modal.hide();
}

function clear(){
    contactName.value= null;
    phoneNumber.value= null;
    email.value= null;
    address.value= null;
    group.value= null;
    notes.value= null;
    favorite.checked= null;
    emergency.checked= null;
}

function displayContact(list){
    var cartona =``;
    for(var i=0;i<list.length;i++){
        cartona += `<div class="col-md-6">
                            <div class="rounded-4 p-3 bg-white shadow-sm ">
                                <div class="d-flex align-items-center">
                                    <span class="avatar-width d-flex align-items-center justify-content-center bg-main rounded-4 text-white fw-bold">Y</span>
                                    <div class="ms-3">
                                        <h5 class="fw-bold fs-7">${list[i].contactName}</h5>
                                        <span class="text-secondary fs-7"><i class="fa-solid fa-phone text-primary bg-primary-subtle rounded-2 p-2 fs-8"></i> ${list[i].phoneNumber}</span>
                                    </div>
                                </div>
                                <p class="text-secondary fs-7 mt-3"><i class="fa-solid fa-envelope text-main bg-primary-subtle rounded-2 p-2 fs-8"></i> ${list[i].email}</p>
                                <p class="text-secondary fs-7 mt-3"><i class="fa-solid fa-location-dot text-success bg-success-subtle rounded-2 p-2 fs-8"></i> ${list[i].address}</p>
                                <span class="text-success bg-success-subtle rounded-2 p-2 fs-8 fw-bold">${list[i].group}</span>
                                <span class="${contactList[i].emergency ? "" : "d-none"} text-danger bg-danger-subtle rounded-2 p-2 fs-8 fw-bold">Emergency</span>
                                <div class="contact-card-footer mt-3 pt-3 d-flex justify-content-between">
                                    <div>
                                        <button class="rounded-3 text-success bg-success-subtle border-0"><i class="fa-solid fa-phone "></i></button>
                                        <button class="rounded-3 text-main bg-primary-subtle border-0"><i class="fa-solid fa-envelope"></i></button>
                                    </div>
                                    <div>
                                        <button onclick="selectFavorite(${i})" class="rounded-3 text-secondary bg-transparent border-0"><i class="${contactList[i].favorite ? "text-warning fa-solid":"fa-regular"}  fa-star"></i></button>
                                        <button onclick="selectEmergency(${i})" class="rounded-3 text-secondary bg-transparent border-0"><i class="${contactList[i].emergency ? "text-danger fa-solid fa-heart-pulse":"fa-regular fa-heart"}"></i></button>
                                        <button onclick="updateContact(${i})" data-bs-toggle="modal" data-bs-target="#exampleModal" class="rounded-3 text-secondary bg-transparent border-0"><i class="fa-solid fa-pen"></i></button>
                                        <button  data-bs-toggle="modal" data-bs-target="#Modal2" class="rounded-3 text-secondary bg-transparent border-0"><i class="fa-solid fa-trash"></i></button>
                                    </div>
                                </div>
                            </div>
                        </div>`
    }
    document.getElementById("myData").innerHTML = cartona
    updateCards()
    displayFavorites(favoriteContacts)
    displayEmergency(emergencyContacts)
}

function deleteContact(index){
    removeFromArray(favoriteContacts, contactList[index]);
    removeFromArray(emergencyContacts, contactList[index]);

    contactList.splice(index,1);
    localStorage.setItem("contactList", JSON.stringify(contactList));
    localStorage.setItem("favoriteContacts", JSON.stringify(favoriteContacts));
    localStorage.setItem("emergencyContacts", JSON.stringify(emergencyContacts))

    displayContact(contactList);

    const modal = bootstrap.Modal.getInstance(
        document.getElementById('Modal2')
    );
    modal.hide();
}

function selectFavorite(index){
    contactList[index].favorite = !contactList[index].favorite;

    if (contactList[index].favorite) {
        if (!isInArray(favoriteContacts, contactList[index])) {
            favoriteContacts.push(contactList[index]);
        }
    } else {
        removeFromArray(favoriteContacts, contactList[index]);
    }

    localStorage.setItem("favoriteContacts", JSON.stringify(favoriteContacts));
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayContact(contactList);
    updateCards();
}

function selectEmergency(index){
    contactList[index].emergency = !contactList[index].emergency;

    if (contactList[index].emergency) {
        if (!isInArray(emergencyContacts, contactList[index])) {
            emergencyContacts.push(contactList[index]);
        }
    } else {
        removeFromArray(emergencyContacts, contactList[index]);
    }

    localStorage.setItem("emergencyContacts", JSON.stringify(emergencyContacts));
    localStorage.setItem("contactList", JSON.stringify(contactList));
    displayContact(contactList);
    updateCards();
}

function isInArray(arr, item) {
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] === item) return true;
    }
    return false;
}

function removeFromArray(arr, item) {
    for (var i = 0; i < arr.length; i++) {
        if (arr[i] === item) {
            arr.splice(i, 1);
            break;
        }
    }
}
function updateCards(){
    document.getElementById("total").innerHTML = `
        <span class="text-secondary fs-7">TOTAL</span>
        <h3 class="fw-bold">${contactList.length}</h3>
    `;

    document.getElementById("favoriteTotal").innerHTML = `
        <span class="text-secondary fs-7">FAVORITES</span>
        <h3 class="fw-bold">${favoriteContacts.length}</h3>
    `;

    document.getElementById("emergencyTotal").innerHTML = `
        <span class="text-secondary fs-7">EMERGENCY</span>
        <h3 class="fw-bold">${emergencyContacts.length}</h3>
    `;

    document.getElementById("numberOfContacts").innerHTML = contactList.length;
}

function displayFavorites(list){
    var cartona =``;
    for(var i=0;i<list.length;i++){
        cartona += `<div class="choose-contact d-flex align-items-center justify-content-between m-3 px-3 py-2 rounded-3">
                            <div class="d-flex align-items-center gap-3">
                                <div class="rounded-4 bg-main p-3 d-flex justify-content-center align-items-center shadow w-adj text-white">Y</div>
                                <div>
                                    <p class="m-0">${list[i].contactName}</p>
                                    <p class="text-secondary fs-8">${list[i].phoneNumber}</p>
                                </div>
                            </div>
                            <button class="rounded-3 text-success bg-success-subtle border-0"><i class="fa-solid fa-phone "></i></button>
                        </div>`
    }
    document.getElementById("favoriteData").innerHTML = cartona
}

function displayEmergency(list){
    var cartona =``;
    for(var i=0;i<list.length;i++){
        cartona += `<div class="choose-contact d-flex align-items-center justify-content-between m-3 px-3 py-2 rounded-3">
                            <div class="d-flex align-items-center gap-3">
                                <div class="rounded-4 bg-main p-3 d-flex justify-content-center align-items-center shadow w-adj text-white">Y</div>
                                <div>
                                    <p class="m-0">${list[i].contactName}</p>
                                    <p class="text-secondary fs-8">${list[i].phoneNumber}</p>
                                </div>
                            </div>
                            <button class="rounded-3 text-danger bg-danger-subtle border-0"><i class="fa-solid fa-phone "></i></button>
                        </div>`
    }
    document.getElementById("emergencyData").innerHTML = cartona
}

var updatedIndex;
function updateContact(index){
    updatedIndex = index;
    Name.value= contactList[index].contactName;
    phoneNumber.value= contactList[index].phoneNumber;
    email.value= contactList[index].email;
    address.value= contactList[index].address;
    group.value= contactList[index].group;
    notes.value= contactList[index].notes;
    favorite.checked= contactList[index].favorite;
    emergency.checked= contactList[index].emergency;

    updateBtn.classList.remove('d-none');
    addBtn.classList.add('d-none');
}
updateBtn.onclick = function(){
    contactList[updatedIndex].contactName =Name.value;
    contactList[updatedIndex].phoneNumber =phoneNumber.value;
    contactList[updatedIndex].email =email.value;
    contactList[updatedIndex].address =address.value;
    contactList[updatedIndex].group =group.value;
    contactList[updatedIndex].notes =notes.value;
    contactList[updatedIndex].favorite =favorite.checked;
    contactList[updatedIndex].emergency =emergency.checked;
    updateBtn.classList.add('d-none');
    addBtn.classList.remove('d-none');

    removeFromArray(favoriteContacts, contactList[updatedIndex]);
    removeFromArray(emergencyContacts, contactList[updatedIndex]);

    if (contactList[updatedIndex].favorite) {
        favoriteContacts.push(contactList[updatedIndex]);
    }
    if (contactList[updatedIndex].emergency) {
        emergencyContacts.push(contactList[updatedIndex]);
    }

    localStorage.setItem("contactList", JSON.stringify(contactList));
    localStorage.setItem("favoriteContacts", JSON.stringify(favoriteContacts));
    localStorage.setItem("emergencyContacts", JSON.stringify(emergencyContacts));
    displayContact(contactList);

    const modal = bootstrap.Modal.getInstance(
        document.getElementById('exampleModal')
    );
    modal.hide();
}

function validateInput(element){
    if(regex[element.id].value.test(element.value)==true){
        element.nextElementSibling.classList.add("d-none")
        element.classList.add("is-valid")
        element.classList.remove("is-invalid")
    }else{
        element.nextElementSibling.classList.remove("d-none")
        element.classList.add("is-invalid")
        element.classList.remove("is-valid")
    }
}

searchBar.oninput= function(e){
    var filteredArr= [];
    for( var i = 0; i<contactList.length; i ++){
        if(contactList[i].contactName.toLowerCase().includes(e.target.value) || contactList[i].email.toLowerCase().includes(e.target.value) || contactList[i].phoneNumber.includes(e.target.value)){
            filteredArr.push(contactList[i])
        }
    }
    displayContact(filteredArr)
}