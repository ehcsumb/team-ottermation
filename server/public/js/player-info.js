// author:  Eric Holm


// event handlers
document.addEventListener('DOMContentLoaded', populatePlayerInfo);
document.querySelector('#login-btn').addEventListener('click', showLoginModal);
document.querySelector('#logout-btn').addEventListener('click', logout);
// the modal is further down the page, so wait for it to load
document.addEventListener('DOMContentLoaded', function () {
    document.querySelector('#login-submit').addEventListener('click', login);
});

//

function populatePlayerInfo(event){
    // console.log(`${populatePlayerInfo.name} (${event.type}): starting`);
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

// show login modal
function showLoginModal(event) {
    const loginModal = bootstrap.Modal.getOrCreateInstance(document.querySelector('#login-modal'));
    document.querySelector('#login-error').innerText = "";
    loginModal.show();
}

// login user to start session
async function login(event) {
    let username = document.querySelector('#login-username').value.trim();

    let response = await fetch('/api/players/' + encodeURIComponent(username), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({})
    });

    let player = await response.json();

    // store player info in localStorage
    window.localStorage.username = player.username;
    window.localStorage.animal = player.animal;
    window.localStorage.biome = player.biome;
    window.localStorage.difficulty = player.difficulty;

    // set username to the game
    GameApi.username = player.username;

    document.querySelector('#player-name').innerText = player.username;
    // hide the modal
    bootstrap.Modal.getInstance(document.querySelector('#login-modal')).hide();
}

// end the session and go back to guest
async function logout(event) {
    await fetch('/api/logout', { method: 'POST' });
    // go back to using gueste info
    setGuestInfo();
    // erase game name
    GameApi.username = null;

    // document.querySelector('#player-name').innerText = window.localStorage.username;
    populatePlayerInfo();
}
