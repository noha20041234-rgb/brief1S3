import { getcards, getcardedit, ubdateCards,ubdateStatus,deletCard,ajouCard} from "./api.js";
const state = {
    cards: []
}
const error = document.getElementById("error");
const loading = document.getElementById("loading");
const board = document.getElementById("kanban-board");
const retry = document.getElementById("retry");



const todo = document.getElementById("todoCards");
const progress = document.getElementById("progressCards");
const done = document.getElementById("doneCards");


const btnEdit = document.getElementById("editBtn");
const btnStatus=document.getElementById("editStatus");
const btnClose = document.getElementById("closeModal");
const confirmDelete=document.getElementById("confirmDelete");
const  cancelDelete=document.getElementById("cancelDelete");
const btnAddCard=document.getElementById("nouvecart");
const btnAjou=document.getElementById("Btnajou");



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



const deleteModale=document.getElementById("deleteModal");
const form = document.getElementById("modalCard");




async function loadCards() {
    loading.classList.remove("hidden");
    error.classList.add("hidden");
    board.classList.add("hidden");
    try {
        const cards = await getcards();
        state.cards = cards;
        console.log(state.cards);
        affichage();
        loading.classList.add("hidden");
        board.classList.remove("hidden");
    } catch (err) {
        console.log("error :", err);
        loading.classList.add("hidden");
        error.classList.remove("hidden");

    }


}
loadCards();
retry.addEventListener("click", () => {
    loadCards();
});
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

function creatCard(cards, container) {
    container.innerHTML = "";
    cards.forEach(card => {

        const div = document.createElement("div");
        div.className = "bg-white p-4 rounded-xl shadow-sm border border-gray-200 mb-3";
        const titre = document.createElement("span");
        titre.textContent = card.title;

        const description = document.createElement("p");
        description.textContent = "description" + " :" + " " + card.description;

        const priority = document.createElement("p")
        priority.textContent = "priority" + " :" + " " + card.priority;

        const assignee = document.createElement("p")
        assignee.textContent = "assignee" + " :" + " " + card.assignee;

        const datedue = document.createElement("p");
        datedue.textContent = "dueDate" + ":" + " " + card.dueDate;

        const tagspice = document.createElement("div");
        card.tags.forEach(tag => {
            const spantag = document.createElement("span");
            spantag.textContent = "tag : " + " " + tag
            tagspice.appendChild(spantag);
        })
        const btnModifier = document.createElement("button");
        btnModifier.textContent = "Modifier";
        btnModifier.className = "bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium";
        btnModifier.classList.add("edit-button");
        btnModifier.dataset.id = card.id;

        
        const btnGauche = document.createElement("button");
        btnGauche.textContent = "←";
        btnGauche.className = "bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium";
        btnGauche.classList.add("left-button");
        btnGauche.dataset.id = card.id;

        const btnDroite = document.createElement("button");
        btnDroite.textContent = "→";
        btnDroite.className = "bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium";
        btnDroite.classList.add("right-button");
        btnDroite.dataset.id = card.id;
        const btnsupp = document.createElement("button");
        btnsupp.textContent = "Supprimer";
        btnsupp.className = "bg-gray-200 px-4 py-2 rounded-lg text-sm font-medium";
        btnsupp.classList.add("delete-button");
        btnsupp.dataset.id = card.id;

        container.appendChild(div);
        div.append(titre, description, priority, assignee, datedue, tagspice, btnModifier,btnsupp);
        if (card.status !== "todo") {
            div.append(btnGauche);
        }
        if (card.status !== "done"){
            div.append(btnDroite);
        }
    });
}






//affichage selon status
function affichage() {
    const todoCards = state.cards.filter(card => card.status === "todo");
    const progressCards = state.cards.filter(card => card.status === "in-progress");
    const doneCards = state.cards.filter(card => card.status === "done");
    creatCard(todoCards, todo);
    creatCard(progressCards, progress);
    creatCard(doneCards, done);
    document.getElementById("todoCount").textContent = todoCards.length;
    document.getElementById("encoursCount").textContent = progressCards.length;
    document.getElementById("terminerCount").textContent = doneCards.length;
}





//modefier
let idSupprimer=null;

board.addEventListener("click", (event) => {
    const id = event.target.dataset.id;
    
    if (event.target.classList.contains("edit-button")) {
        btnEdit.classList.remove("hidden");
       btnStatus.classList.add("hidden");

                edit(id);
    }
     if (event.target.classList.contains("left-button")) {
        editStatus(id);
    }

    if (event.target.classList.contains("right-button")) {
        editStatus(id);
    }if(event.target.classList.contains("delete-button")){
        idSupprimer=id;
        deleteModale.classList.remove("hidden");

    }
})




async function edit(id) {
    try {
        const dataid = await getcardedit(id);


        document.getElementById("cardId").value = dataid.id;

        titr.value = dataid.title;
        descri.value = dataid.description;
        tags.value = dataid.tags;
        priority.value = dataid.priority;
        assignee.value = dataid.assignee;
        status.value = dataid.status;
        dateDue.value = dataid.dueDate;
        


        openMdale();

    } catch (error) {
        console.log(error);
    }

}





function openMdale() {
    form.classList.remove("hidden");
}


btnClose.addEventListener("click", () => {
    form.classList.add("hidden");
})
cancelDelete.addEventListener("click",()=>{
    deleteModale.classList.add("hidden");
})

btnEdit.addEventListener("click", async (event) => {
    event.preventDefault();

    // validation 
    const valide = validation();
    if (!valide) {
        return;
    }


    const id = document.getElementById("cardId").value;


    const ubdateCard = {
        title: titr.value.trim(),
        description: descri.value.trim(),
        tags: tagValues,
        priority: priority.value,
        assignee: assignee.value.trim(),
        status: status.value,
        dueDate: dateDue.value,
    };
    btnEdit.disabled = true;
    btnEdit.textContent = "Envoi...";


    console.log(id);
    console.log(ubdateCard);


    try {
        await ubdateCards(id, ubdateCard);

        await loadCards();
        form.classList.add("hidden");
        btnEdit.classList.add("hidden");
    } catch (error) {
        console.log(error);
    } finally {
        btnEdit.disabled = false;
        btnEdit.textContent = "Edit";
    }
});

function validation() {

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
    } if (valide) {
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



async function editStatus(id) {
    try {
        const dataid = await getcardedit(id);


        document.getElementById("cardId").value = dataid.id;

        titr.value = dataid.title;
        descri.value = dataid.description;
        tags.value = dataid.tags;
        priority.value = dataid.priority;
        assignee.value = dataid.assignee;
        status.value = dataid.status;
        dateDue.value = dataid.dueDate;
        btnEdit.classList.add("hidden");
        btnStatus.classList.remove("hidden");
        btnAjou.classList.add("hidden");


        openMdale();

    } catch (error) {
        console.log(error);
    }

}
btnStatus.addEventListener("click",async()=>{
    
     if (status.value === "") {
        statusError.textContent = "Status obligatoire";
        return;
    }
    const id = document.getElementById("cardId").value;
    btnStatus.disabled=true;
    try{
        await ubdateStatus(id,status.value);
        await loadCards();
        form.classList.add("hidden")

    }catch(error){
        console.log(error);

    }finally{
        btnStatus.disabled=false;
    }


})
confirmDelete.addEventListener("click",async()=>{
    cancelDelete.disabled=true;
    try{
        await deletCard(idSupprimer);
        await loadCards();
        deleteModale.classList.add("hidden");

    }catch(error){
        console.log(error);

    }finally{
        cancelDelete.disabled=false;
    }


})
 btnAddCard.addEventListener("click",()=>{
    btnAjou.classList.remove("hidden");
    btnEdit.classList.add("hidden");
    btnStatus.classList.add("hidden");
    openMdale();
    

 })

 btnAjou.addEventListener("click",AddnewCart)


 async function AddnewCart(event) {
    event.preventDefault();
    if(!validation()){
        return
    }

    const newCart = {
        title: titr.value.trim(),
        description: descri.value.trim(),
        tags: tagValues,
        priority: priority.value,
        assignee: assignee.value.trim(),
        status: status.value,
        dueDate: dateDue.value,
    };
    try{
        await ajouCard(newCart);
        await loadCards();
        form.classList.add("hidden");
        btnAjou.classList.add("hidden")


    }catch(error){
        console.log(error)

    }
    
     
    
    
 }