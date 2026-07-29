const container = document.getElementById("cards-container");
const search = document.getElementById("search");

let users = [];

fetch("users.json")
    .then(response => response.json())
    .then(data => {
        users = data;
        displayUsers(users);
    });

function displayUsers(data){

    container.innerHTML = "";

    data.forEach(user => {

        container.innerHTML += `
        
        <div class="card">

            <img src="${user.image}">

            <h2>${user.name}</h2>

            <p class="job">${user.job}</p>

            <p class="description">
                ${user.description}
            </p>

            <button>Read More</button>

        </div>
        
        `;

    });

}

search.addEventListener("keyup", function(){

    const value = search.value.toLowerCase();

    const filtered = users.filter(user =>

        user.name.toLowerCase().includes(value) ||

        user.job.toLowerCase().includes(value) ||

        user.description.toLowerCase().includes(value)

    );

    displayUsers(filtered);

});