const list= document.getElementById("users");

async function getUser() {
    try {
        const response = await fetch ("https://jsonplaceholder.typicode.com/users");
        if (!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const users = await response.json();
        users.forEach((user) => {
            const li= document.createElement("li");
            li.innerHTML= `<strong>${user.name}</strong> | ${user.email}`;
            list.appendChild(li);
        });
    } catch(error){
        console.error('There was a problem fetching the data:', error);
    }
}

getUser()