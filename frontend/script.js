console.log("JavaScript is working");

const form = document.getElementById("complaintForm");
const message = document.getElementById("message");
const complaintList = document.getElementById("complaintList");
const search = document.getElementById("search");


// SUBMIT COMPLAINT
form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const room = document.getElementById("room").value;
    const category = document.getElementById("category").value;
    const complaint = document.getElementById("complaint").value;

    try {

        const response = await fetch("http://localhost:3000/complaints", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                room: room,
                category: category,
                complaint: complaint
            })
        });

        const data = await response.json();

        if (response.ok) {

            message.textContent = data.message;
            message.className = "success";

            form.reset();

            loadComplaints();

        } else {

            message.textContent = data.message;
            message.className = "error";

        }

    } catch (error) {

        message.textContent = "Unable to connect to server";
        message.className = "error";

        console.log(error);
    }
});


// GET AND DISPLAY COMPLAINTS
async function loadComplaints() {

    try {

        const response = await fetch("http://localhost:3000/complaints");

        const complaints = await response.json();

        displayComplaints(complaints);

    } catch (error) {

        complaintList.innerHTML =
            "<p>Unable to load complaints.</p>";

        console.log(error);
    }
}


// DISPLAY COMPLAINTS
function displayComplaints(complaints) {

    complaintList.innerHTML = "";

    if (complaints.length === 0) {

        complaintList.innerHTML =
            "<p>No complaints submitted yet.</p>";

        return;
    }


    complaints.forEach(function (item) {

        const card = document.createElement("div");

        card.className = "complaint-card";

        card.innerHTML = `
            <h3>${item.category}</h3>

            <p><strong>Name:</strong> ${item.name}</p>

            <p><strong>Room:</strong> ${item.room}</p>

            <p><strong>Complaint:</strong> ${item.complaint}</p>

            <p><strong>Status:</strong>
                <span class="status">${item.status}</span>
            </p>

            <p><strong>Date:</strong> ${item.date}</p>
        `;

        complaintList.appendChild(card);

    });
}


// SEARCH COMPLAINTS
search.addEventListener("input", async function () {

    const searchText = search.value.toLowerCase();

    const response =
        await fetch("http://localhost:3000/complaints");

    const complaints = await response.json();

    const filteredComplaints = complaints.filter(function (item) {

        return (
            item.name.toLowerCase().includes(searchText) ||
            item.room.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText)
        );

    });

    displayComplaints(filteredComplaints);

});


// LOAD COMPLAINTS WHEN PAGE OPENS
loadComplaints();