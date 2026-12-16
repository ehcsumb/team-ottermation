# CST336 Internet Programming Group Project

## **Team 4**

Eric Holm  
David Renteria  
Loi Tong  
Khiem Vo

# **🎬 Final Project Plan: *Typing Game***

### **1\. Title of the Project**

**Typing Game**

### ---

**2\. Project Description**

**Typing Game** is a full-stack browser typing game where the player guides an animal down an endless trail by typing words. Blue words make the animal turn, and orange words make it jump over obstacles. Missing causes you to lose a heart. The game gets harder as the run goes on by adding harder words and decreasing time to type. Players can choose an animal (jackrabbit, fox or tortoise), a biome (desert, forest or snow) and a difficulty (easy, normal or hard). Each biome has its own word list. After every run, the game shows the player's score, distance, words per minute, accuracy, obstacles cleared and turns made, and a leaderboard shows the top 10 scores.

The project is built with **Node.js**, **Express** and **PostgreSQL**. The game is drawn on an **HTML5 canvas** using **external JavaScript** files. Player profiles save each user's last-used animal, biome and difficulty, and **localStorage** remembers who is signed in. Data is stored in three related SQL tables (**players**, **words** and **runs**), and the database itself rejects invalid data through `CHECK` rules.

### ---

**✅ How We Will Meet the Rubric Requirements:**

> * **Final Report Elements**  
>   We will submit a complete final report that includes:  
  1. Project title and description  
  2. Task distribution  
  3. Description of AI use (e.g., ChatGPT for help with SQL, JS logic, and layout planning)  
  4. A screenshot of the completed app  
  5. An ERD or database schema diagram

We will use the following **three PostgreSQL tables**:

> 1. **players** – holds each user and last used settings  
   * Fields: id, username, animal, biome, difficulty  
> 2. **words** –  holds the word list for each biome  
   * Fields: id, word, biome  
> 3. **runs** – holds data from previous runs  
   * Fields: id, player\_id, score, distance, wpm, accuracy, obstacles\_cleared, turns\_made, animal, biome, difficulty, played\_at  
     **Total Fields:** 20 ✔️  
> * **Form Elements (3+ Types)**  
>   The app will use:  
  1. **Text inputs** for the game and user login/signup  
  2. **Select dropdown** for biome and difficulty choice  
  3. **Radio buttons** for animal choice  
  4. **Checkboxes** for showing background image  
> * **Web Storage**  
>   We will use localStorage to remember the signed-in player between visits. When a player signs in, their username is saved so the game can attach their runs to their profile, and they don't have to sign in again next time. We will also store the player's chosen animal, biome, and difficulty (along with the "show background image" preference) so the game page can load their settings before the game starts. If no username is saved, the player plays as a guest.  
> * **Update Records with Pre-filled Forms**  
>   Settings will be pre-filled with players saved values.  Users will be allowed to update animals, difficulty, biome, and change username.  
> * **Add Records**  
>   Users will be able to add new usernames and when a run ends data for that run will be INSERT’d.  
> * **Client-side JavaScript (50+ lines)**  
>   We will include JavaScript to:  
  1. Run the game on an HTML5 canvas  
  2. Handle keyboard input, plus Enter to start and Esc to pause  
  3. Calculate run stats  
  4. Use fetch() to call our Web APIs (load words, save runs, sign in, save settings, and load the leaderboard  
  5. Validate username format (2-30 letters, numbers, or underscores), sign in, create user, save username to localStorage  
  6. Pre-fill the form with the player’s saved animal, biome, difficulty, make sure animal is selected, save changes  
  7. Change username, validate new name and show error if already exists  
  8. Load settings into the game.  Read the saved animal, biome, difficulty and “show background image” choice from localStorage before game starts  
  9. Plays as guest when no username saved  
  10. Display top 10 leaderboard by building the table from fetched data  
> * **Two Web APIs**

> Our Express server provides local Web APIs that return JSON from our PostgreSQL

1. **Words API** – returns the word list for the chosen biome plus words that work in any biome. Used when the game loads.   
   2. **Runs API** – saves a finished run's stats to the runs table  
   3. **Players API** – signs a player in (creating them if new) and returns their saved settings. Also updates their animal, biome, and difficulty.  
   4. **Leaderboard API** – returns the top 10 scores  
   5. **External API** – for background image  
> * **Professional and Consistent Design**  
>   The application will have clean, themed styling using custom CSS or Bootstrap. CSS will be placed in external files and include 50+ unique rules for layout, spacing, colors, responsiveness, and interactivity.  
> * **Target Audience**  
>   The target audience are users interested in increasing their typing skills.  Multiple difficulty levels can cater to different skill levels of different users.

### ---

**3\. Current Team Status**

Our team is working well together. All members are participating in planning and early development. Communication has been consistent, and we have divided responsibilities clearly. If any issues arise (e.g., someone becomes unresponsive), we will contact the instructor as needed.

### ---

**4\. Team Roles and Responsibilities**

| Team Member | Responsibilities |
| :---- | :---- |
| **Khiem** | **Database & Backend:** will design and create the PostgreSQL database with the players, words, and runs tables and their CHECK rules. Will build the Express server and API routes. |
| **David** | **Game Developer:** will build the Typing Runner game on an HTML5 canvas, including the endless trail, turns, jumps, obstacles, lives, increasing difficulty, and run stats (score, WPM, accuracy). Will create the base game page. |
| **Loi** | **Sign-in & Settings Pages:** will build the sign-in page with username validation and guest play, and the settings page with a pre-filled form using text, radio, select, and checkbox inputs, saved through the API and localStorage. |
| **Eric** | **Leaderboard, Integration & UI Design:** will build the leaderboard page using fetch() and the DOM, and connect the player's saved settings to the game. Will create the shared stylesheet with 50+ CSS properties for a consistent, professional look across all pages. |

All team members will contribute to writing and testing code. Everyone will participate in building at least one core function and collaborate on debugging and final report preparation.

---

### Eric Notes:

##### Description of AI use:
* Create a script ```scripts/db-start.sh``` to start a docker container to host postgres db locally during development
* Create seed data in ```dev-seed.sql``` for db
* Helped with row, col alignment of leaderboard via bootstrap classes
* Help troubleshooting login process


## Project Rubric

### Minimum Requirements

If **any** of these are missing, **20 points** are deducted.

| Requirement | Deduction |
|---|---|
| **Final report** includes: title, description, task distribution, explanation of how AI was used, database schema, and a few screenshots of the finished product | −20 pts if any missing |
| Project uses **at least three database tables** with **at least 10 fields** (combined) | |
| **JavaScript and CSS** code must be in **external files** | |
| Upload all files as a **zip file, including database records** (exported in SQL format) | |

### Feature Requirements

| Requirement | Pts |
|---|---|
| Project allows user interaction with **at least three different types of form elements** (text box, select, radio, checkbox, etc.) | 15 |
| Project uses **Web storage or Sessions** | 15 |
| Project allows users to **update existing records** in the database in a friendly way (**data is pre-filled**). Must update **at least three fields**. | 15 |
| Project allows users to **add records** to the database | 15 |
| Project has **at least 50 lines of client-side JavaScript** (e.g. form data validation, API calls, etc.) | 15 |
| Project includes **at least two local or external Web APIs**. The submission must **explain where the Fetch calls are**. | 15 |
| Project has a **nice, professional and consistent design, free of typos**. Uses at least 50 CSS properties **or** Bootstrap. | 10 |
| **Total** | **100** |

---

## Project Status

See [project-status.md](project-status.md) for the completion analysis against the rubric.
