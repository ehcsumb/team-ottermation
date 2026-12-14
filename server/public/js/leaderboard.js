// author: Eric Holm
// last updated: 2026-12-03

// events
document.addEventListener('DOMContentLoaded', updateLeaderboardList);
document.querySelector('#refresh-leaderboard-btn').addEventListener('click', updateLeaderboardList);
document.addEventListener('runsaved', updateLeaderboardList);
// TODO: listen for finished game, update leaderboard


// functions
async function updateLeaderboardList(event) {
    console.log(`${updateLeaderboardList.name} (${event.type}): starting`);
    let leaders;
    try {
        const res = await fetch('api/leaderboard');
        const data = await res.json();
        console.log(data);
        leaders = data;
    } catch (error) {
        console.error('Could not fetch leaderboard data from api', error);
        return;
    }

    let leaderboardList = document.querySelector('#leaderboard-list');
    leaderboardList.innerHTML = ''; // clear old rows so refreshing doesn't duplicate them

    // header for leaderboard columns
    let header = document.createElement('div');
    header.classList.add('leader-header', 'row', 'fw-bold');

    let trophyHeader = document.createElement('div');
    trophyHeader.classList.add('col-1');
    header.append(trophyHeader);
    let nameHeader = document.createElement('div');
    nameHeader.classList.add('col-4');
    nameHeader.innerText = 'Name';
    header.append(nameHeader);
    let scoreHeader = document.createElement('div');
    scoreHeader.classList.add('col-3');
    scoreHeader.innerText = 'Score';
    header.append(scoreHeader);
    let wpmHeader = document.createElement('div');
    wpmHeader.classList.add('col-2');
    wpmHeader.innerText = 'WPM';
    header.append(wpmHeader);
    let accuracyHeader = document.createElement('div');
    accuracyHeader.classList.add('col-2');
    accuracyHeader.innerText = 'Acc %';
    header.append(accuracyHeader);
    leaderboardList.append(header);

    // loop through leaderboard items
    for(let [index, leader] of leaders.entries()) {
        let row = document.createElement('div');
        row.classList.add('leader-row', 'row');
        // individual metrics
        let trophy = document.createElement('div');
        trophy.classList.add('trophy', 'col-1');
        row.append(trophy);
        let name = document.createElement('div');
        name.classList.add('leader-name', 'col-4', 'text-truncate');
        name.innerText = leader.username;
        row.append(name);
        let score = document.createElement('div');
        score.classList.add('leader-score', 'col-3');
        score.innerText = leader.score;
        row.append(score);
        let wpm = document.createElement('div');
        wpm.classList.add('leader-wpm', 'col-2');
        wpm.innerText = leader.wpm
        row.append(wpm);
        let accuracy = document.createElement('div');
        accuracy.classList.add('leader-accuracy', 'col-2');
        accuracy.innerText = leader.accuracy;
        row.append(accuracy);

        // add extra clss depending on index
        if(index == 0) {
            row.classList.add('leader-1')
        } else if (index == 1) {
            row.classList.add('leader-2')
        } else if (index == 2) {
            row.classList.add('leader-3')
        }
    
    
        // append to list
        leaderboardList.append(row);
    }
}