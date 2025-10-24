function populateBreed(typeId, breedId) {
    const breeds = { Dog: ["Labrador","Beagle","Bulldog"], Cat:["Persian","Siamese","Maine Coon"]};
    const type = document.getElementById(typeId);
    const breed = document.getElementById(breedId);
    if(!type || !breed) return;
    type.addEventListener("change", ()=> {
        breed.innerHTML="<option value=''>Select Breed</option>";
        if(breeds[type.value]) breeds[type.value].forEach(b=>{
            const o=document.createElement("option"); o.value=b; o.textContent=b;
            breed.appendChild(o);
        });
    });
}

function handleCustom(selectId, inputId){
    const s=document.getElementById(selectId);
    const i=document.getElementById(inputId);
    if(!s||!i) return;
    s.addEventListener("change",()=>{i.style.display=s.value==="Other"?"block":"none";});
}

function fileToBase64(file, cb){
    const reader=new FileReader();
    reader.readAsDataURL(file);
    reader.onload=()=>cb(reader.result);
    reader.onerror=()=>alert("Image read failed");
}

// Lost Pet Form
const lostForm=document.getElementById("lostPetForm");
if(lostForm){
    populateBreed("petType","breed");
    handleCustom("color","customColor");
    handleCustom("size","customSize");

    lostForm.addEventListener("submit",(e)=>{
        e.preventDefault();
        const f=document.getElementById("image").files[0];
        if(!f) return alert("Upload image");
        fileToBase64(f,(img)=>{
            const pet={
                name:document.getElementById("petName").value,
                type:document.getElementById("petType").value,
                breed:document.getElementById("breed").value,
                color:document.getElementById("color").value==="Other"?document.getElementById("customColor").value:document.getElementById("color").value,
                size:document.getElementById("size").value==="Other"?document.getElementById("customSize").value:document.getElementById("size").value,
                gender:document.getElementById("gender").value,
                date:document.getElementById("dateLost").value,
                location:document.getElementById("lostLocation").value,
                description:document.getElementById("description").value,
                contact:document.getElementById("contactNumber").value,
                image:img
            };
            const arr=JSON.parse(localStorage.getItem("lostPets")||"[]");
            arr.push(pet);
            localStorage.setItem("lostPets",JSON.stringify(arr));
            alert("Lost Pet saved!");
            window.location.href="index.html";
        });
    });
}

// Display pets
function showPets(containerId,key){
    const c=document.getElementById(containerId);
    if(!c) return;
    const pets=JSON.parse(localStorage.getItem(key)||"[]");
    c.innerHTML="";
    pets.forEach(p=>{
        const d=document.createElement("div"); d.className="pet-card";
        d.innerHTML=`<img src="${p.image}"><h3>${p.name||''}</h3><p>Type:${p.type}</p><p>Breed:${p.breed||''}</p><p>Color:${p.color}</p><p>Size:${p.size||''}</p><p>Gender:${p.gender||''}</p><p>Date:${p.date}</p><p>Location:${p.location}</p><p>${p.description}</p>`;
        c.appendChild(d);
    });
}

showPets("lostPets","lostPets");
showPets("foundPets","foundPets");
