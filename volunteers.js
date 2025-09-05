// IT3240 - Week 07

// Helper function to find an HTML element by id
const findById = function (id) { return document.getElementById(id); };

// Declare an empty array for the names
let volunteerArray = [];

// Display volunteers in a numbered list (Last, First format)
const displayVolunteers = function () {
    console.log("displayVolunteers(): rendering; count=", volunteerArray.length);
    const listEl = findById('volunteer-list-area');
    if (!listEl) {
        console.log("displayVolunteers(): volunteer-list-area element not found");
        return;
    }
    let html = "";
    for (let i = 0; i < volunteerArray.length; i++) {
        // volunteerArray[i] is "Last, First"
        html += (i + 1) + ". " + volunteerArray[i] + "\n";
    }
    listEl.value = html;
};

// Add a volunteer in "Last, First" format
const addVolunteer = function () {
    const first = findById("first-name-input").value.trim();
    const last = findById("last-name-input").value.trim();
    if (first === "" || last === "") {
        console.log("addVolunteer(): both names required");
        findById("first-name-input").focus();
        return;
    }
    const volunteerString = last + ", " + first;
    volunteerArray.push(volunteerString);
    console.log("addVolunteer(): added", volunteerString, " count=", volunteerArray.length);
    displayVolunteers();
    findById("first-name-input").value = "";
    findById("last-name-input").value = "";
    findById("first-name-input").focus();
};

// Delete a specific volunteer by matching "Last, First" string
const deleteVolunteer = function () {
    const first = findById("first-name-input").value.trim();
    const last = findById("last-name-input").value.trim();
    if (!first || !last) {
        console.log("deleteVolunteer(): both names required");
        findById("first-name-input").focus();
        return;
    }
    const target = last + ", " + first;
    let idx = -1;
    for (let i = 0; i < volunteerArray.length; i++) {
        if (volunteerArray[i].toLowerCase() === target.toLowerCase()) {
            idx = i;
            break;
        }
    }
    if (idx === -1) {
        console.log("deleteVolunteer(): not found");
    } else {
        volunteerArray.splice(idx, 1);
        console.log("deleteVolunteer(): removed index", idx);
    }
    displayVolunteers();
    findById("first-name-input").value = "";
    findById("last-name-input").value = "";
    findById("first-name-input").focus();
};

// Clear all volunteers
const clearVolunteers = function () {
    console.log("clearVolunteers(): clearing all");
    volunteerArray.length = 0;
    displayVolunteers();
    findById("first-name-input").focus();
};

// Sort volunteers alphabetically by last name, then first name
const sortVolunteers = function () {
    console.log("sortVolunteers(): sorting");
    // Sort by last name, then first name
    volunteerArray.sort(function(a, b) {
        // Split "Last, First" into [last, first]
        const [aLast, aFirst] = a.split(',').map(s => s.trim());
        const [bLast, bFirst] = b.split(',').map(s => s.trim());
        const lastCmp = aLast.localeCompare(bLast, undefined, { sensitivity: "base" });
        if (lastCmp !== 0) return lastCmp;
        return aFirst.localeCompare(bFirst, undefined, { sensitivity: "base" });
    });
    displayVolunteers();
};

// Wire up buttons to functions when the page loads
window.onload = function () {
    findById("add-button").onclick = addVolunteer;
    findById("delete-button").onclick = deleteVolunteer;
    findById("clear-button").onclick = clearVolunteers;
    findById("sort-button").onclick = sortVolunteers;
    findById("first-name-input").focus();
};