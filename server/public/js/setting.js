// author: Loi Tong

// keep track of the currently logged-in player
let currentUsername = null;

// load saved settings when the page opens
loadSettings();

// event handlers for the save button and username checkbox
document.querySelector('#save-btn').addEventListener('click', saveSettings);
document.querySelector('#change-username').addEventListener('change', changeUsername);

// pre-fill saved settings
async function loadSettings() {

    // use the existing API in app.js to check who is logged in
    let response = await fetch('/api/me');
    let player = await response.json();

    // store the current username, null if playing as a guest
    currentUsername = player.username;

    // retrieve saved settings or use default values if none exist
    let animal = localStorage.animal || "fox";
    let biome = localStorage.biome || "desert";
    let difficulty = localStorage.difficulty || "easy";

    // display the username or Guest in the text input
    document.querySelector('#username').value = currentUsername || "Guest";

    // pre-select the saved animal radio button
    document.querySelector(`input[name="animal"][value="${animal}"]`).checked = true;

    // set the dropdown to the saved biome
    document.querySelector('#biome').value = biome;

    // pre-select the saved difficulty radio button
    document.querySelector(`input[name="difficulty"][value="${difficulty}"]`).checked = true;

    // disable username changes for guests
    document.querySelector('#change-username').disabled = !currentUsername;
}

// enable or disable username input
function changeUsername() {

    // enable the text input when the checkbox is checked
    document.querySelector('#username').disabled =
        !document.querySelector('#change-username').checked;
}

// save updated settings
async function saveSettings() {

    // use the new username if the checkbox is checked
    // otherwise keep the current username
    let username = document.querySelector('#change-username').checked
        ? document.querySelector('#username').value.trim()
        : currentUsername;

    // retrieve the selected values from the form
    let animal = document.querySelector('input[name="animal"]:checked').value;
    let biome = document.querySelector('#biome').value;
    let difficulty = document.querySelector('input[name="difficulty"]:checked').value;

    // only save to the database if the player is logged in
    if (currentUsername) {

        // send the updated settings to the POST route in app.js
        let response = await fetch('/api/setting', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, animal, biome, difficulty })
        });

        // display an error message if the update was unsuccessful
        if (!response.ok) {
            document.querySelector('#save-message').innerText = "Unable to save settings";
            return;
        }

        // retrieve the updated player information from the server
        let player = await response.json();

        // update the current username and localStorage
        // in case the player changed their username
        currentUsername = player.username;
        localStorage.username = player.username;
    }

    // save settings to localStorage for both guests and logged-in players
    // these values will be loaded when the game starts
    localStorage.animal = animal;
    localStorage.biome = biome;
    localStorage.difficulty = difficulty;

    // display confirmation that the settings were saved
    document.querySelector('#save-message').innerText = "Settings saved!";
}