import { getcards,getcardedit,ubdateCards } from "./api.js";
const state={
    cards:[]
}
async function loadCards() {
    try{
         const cards=await getcards();
         state.cards=cards;
         console.log(state.cards);
         affichage();
    }catch(error){
        console.log("error :", error)
    }

    
}
loadCards();

// async function loadCards() {
//     state.loading = true;      
//     state.error = null;        
//     affichage();

//     try {
//         state.cards = await getcards();
//     } catch (error) {
//         state.error = "Impossible de charger les cartes";
//     }

//     state.loading = false;     
//     affichage();
// }

let tagValues = [];
function creatCard(cards,container) {
  

    cards.forEach(card => {
        const div = document.createElement("div");
        div.className = "bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-3";
        const titre=document.createElement("span");
        titre.textContent=card.title;

        const description = document.createElement("p");
        description.textContent = "description" + " :" + " " + card.description;
        
        const priority=document.createElement("p")
        priority.textContent="priority"+ " :"  +" "+    card.priority;
    
        const assignee =document.createElement("p")
        assignee.textContent="assignee"+ " :"  +" "+    card.assignee;
        
        const datedue = document.createElement("p");
        datedue.textContent = "dueDate" + ":" + " " + card.dueDate;
        
        const tagspice = document.createElement("div");
        card.tags.forEach(tag => {
            const spantag = document.createElement("span");
            spantag.textContent = "tag : " + " " + tag
            tagspice.appendChild(spantag);
        })
        const btnModifier=document.createElement("button");
        btnModifier.textContent="Modifier";
        btnModifier.className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium";
        btnModifier.classList.add("edit-button");
        btnModifier.dataset.id=card.id;
        
    
        container.appendChild(div);
        div.append(titre,description,priority,assignee,datedue,tagspice,btnModifier);
    });
}
const todo = document.getElementById("todoCards");
const progress = document.getElementById("progressCards");
const done = document.getElementById("doneCards");





//affichage selon status
function  affichage(){
    const todoCards = state.cards.filter(card => card.status === "todo");
    const progressCards = state.cards.filter(card => card.status === "in-progress");
    const doneCards = state.cards.filter(card => card.status === "done");
    creatCard(todoCards,todo);
    creatCard(progressCards,progress);
    creatCard(doneCards,done);
}

const btnEdit=document.getElementById("editBtn");
const btnClose=document.getElementById("closeModal");

//modefier
const board=document.getElementById("kanban-board");

board.addEventListener("click",(event)=>{
    const btnm = event.target.classList.contains("edit-button");
    
    if(btnm){
        const id=event.target.dataset.id;
        // console.log(id);
        edit(id);
        
      
    }
})

const titr = document.getElementById("inputTetre");
const descri = document.getElementById("description");
const priority = document.getElementById("priority");
const assignee = document.getElementById("assignee");
const status = document.getElementById("status");
const dateDue = document.getElementById("dueDate");
const tags = document.getElementById("tags");

const titleError = document.getElementById("titleError");
const descriptionError = document.getElementById("descError");
const pError = document.getElementById("prioritError");
const assiError = document.getElementById("assenError");
const statusError = document.getElementById("statError");
const dudateError = document.getElementById("dateError");


async function edit(id) {
   try{
     const dataid=await getcardedit(id);


     document.getElementById("cardId").value=dataid.id;

     titr.value=dataid.title;
     descri.value=dataid.description;
     tags.value=dataid.tags;
     priority.value=dataid.priority;
     assignee.value=dataid.assignee;
     status.value=dataid.status;
     dateDue.value=dataid.dueDate;

    
    openMdale();

   }catch(error){
    console.log(error);
   }
    
}


const form = document.getElementById("modalCard");


function openMdale() {
    form.classList.remove("hidden");
}


btnClose.addEventListener("click",()=>{
    form.classList.add("hidden");
})

btnEdit.addEventListener("click",async(event)=>{
    event.preventDefault();
    
    const ubdateCard={
        idCard:document.getElementById("cardId").value,
        title:titr.value,
        description:descri.value,
        tags:tags.value,
        priority:priority.value,
        assignee:assignee.value,
        status:status.value,
        dueDate:dateDue.value,
    };
    const valide=validation();

    
    if(!valide){
        return
    }
    
    try{
         await ubdateCards(ubdateCard.idCard,ubdateCard);
         
         loadCards();

          form.classList.add("hidden");
        

    }catch(error){
        console.log(error);
    }
})

function validation (){
    
    titleError.textContent = "";
    descriptionError.textContent = "";
    pError.textContent = "";
    assiError.textContent = "";
    statusError.textContent = "";
    dudateError.textContent = "";

    let valide = true;
    const titleRegex = /^[a-zA-ZÀ-ÿ0-9\s'-]+$/;
    const assignRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const selectdate = new Date(dateDue.value);


    if (titr.value.trim() === "") {
        titleError.textContent = "Title obligatoire";
        valide = false;
    } else if (!titleRegex.test(titr.value.trim())) {
        titleError.textContent = "Title contient des caractères invalides";
        valide = false;

    }


    if (descri.value.trim() === "") {
        descriptionError.textContent = "Description obligatoire";
        valide = false;
    } else if (descri.value.trim().length < 10 || descri.value.trim().length > 300) {
        descriptionError.textContent = "Description doit contenir entre 10 et 300 caractères";
        valide = false;
    }


    if (priority.value === "") {
        pError.textContent = "Priority obligatoire";
        valide = false;
    }


    if (assignee.value.trim() === "" || !assignRegex.test(assignee.value.trim())) {
        assiError.textContent = "Assignee obligatoire";
        valide = false;
    }


    if (status.value === "") {
        statusError.textContent = "Status obligatoire";
        valide = false;
    }


    if (dateDue.value === "") {
        dudateError.textContent = "Due date obligatoire";
        valide = false;


    } else if (selectdate < today) {
        dudateError.textContent = "Date ne peut pas être dans le passé";
        valide = false;
    }if (valide) {
    tagValues = [];

    const allTags = tags.value.split(",");

    for (let tag of allTags) {
        if (tag.trim() !== "") {
            tagValues.push(tag.trim());
        }
    }
}
    
return valide;

}
