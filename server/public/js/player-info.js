// author:  Eric Holm


// event handlers
document.addEventListener('DOMContentLoaded', populatePlayerInfo)

//

function populatePlayerInfo(event){
    console.log(`${populatePlayerInfo.name} (${event.type}): starting`);
    // check if username in local storage
    if(!window.localStorage.username) {
        // load guest info
        setGuestInfo();
    }
    // set to player info panel
    let nameSpan = document.querySelector('#player-name');
    nameSpan.innerText = window.localStorage.username; 


}

// set default guest info to localStorage
function setGuestInfo() {
    window.localStorage.username = "Guest";
    window.localStorage.animal = "fox";
    window.localStorage.biome = "desert";
    window.localStorage.difficulty = "easy";
}

