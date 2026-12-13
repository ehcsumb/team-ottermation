// Author: Khiem Vo (Database & Backend)
// GameApi: the game's link to the server. game.js uses fetchWords() and saveRun();
// the rest is for the future sign-in page and settings menu.
(function () {
  const canvas = document.getElementById("gameCanvas");
  const api = (path, body) =>
    fetch("/api" + path, body && { 
      method: "POST", 
      headers: { "Content-Type": "application/json" }, 
      body: JSON.stringify(body) 
    }).then((res) => { 
      if (!res.ok) throw new Error(`API ${res.status} on ${path}`); 
      return res.json(); 
    });

  window.GameApi = {
    username: localStorage.getItem("username"), // null = guest
    fetchWords: () => api("/words?biome=" + (canvas.dataset.biome || "")),
    saveRun(stats) {
      const { animal, biome, difficulty } = canvas.dataset;
      return api("/runs", { ...stats, animal, biome, difficulty, username: this.username });
    },
    signIn(name) { // returns the player's saved { animal, biome, difficulty }
      this.username = name;
      localStorage.setItem("username", name);
      return api("/players/" + encodeURIComponent(name), {});
    },
    saveSettings(settings) { return api("/players/" + encodeURIComponent(this.username), settings); },
    fetchLeaderboard: () => api("/leaderboard")
  };
})();