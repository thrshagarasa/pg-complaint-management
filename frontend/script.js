const API_URL = "http://localhost:3000/complaints";


// GET ALL COMPLAINTS
async function loadComplaints() {

    try {

        const response = await fetch(API_URL);

        const complaints = await response.json();

        displayComplaints(complaints);

    } catch (error) {

        console.log("Error loading complaints:", error);

        showMessage(
            "Unable to connect to server.",
            "error"
        );
    }
}


// DISPLAY COMPLAINTS
function displayComplaints(complaints) {

    const complaintList =
        document.getElementById("complaintList");

    complaintList.innerHTML = "";


    if (complaints.length === 0) {

        complaintList.innerHTML =
            "<p>No complaints found.</p>";

        return;
    }


    complaints.forEach(function (complaint) {

        const div =
            document.createElement("div");

        div.className = "complaint-card";


        div.innerHTML = `

            <h3>
                ${complaint.name}
            </h3>

            <p>
                <strong>Room:</strong>
                ${complaint.room}
            </p>

            <p>
                <strong>Category:</strong>
                ${complaint.category}
            </p>

            <p>
                <strong>Complaint:</strong>
                ${complaint.complaint}
            </p>

            <p>
                <strong>Date:</strong>
                ${complaint.date}
            </p>

            <p>
                <strong>Status:</strong>
                <span class="status">
                    ${complaint.status}
                </span>
            </p>

            <button
                onclick="viewDetails(${complaint.id})">
                View Details
            </button>

            <button
                onclick="editComplaint(${complaint.id})">
                Edit
            </button>

            <button
                onclick="changeStatus(${complaint.id})">
                Update Status
            </button>

            <button
                onclick="deleteComplaint(${complaint.id})">
                Delete
            </button>

        `;


        complaintList.appendChild(div);

    });
}


// SUBMIT COMPLAINT
document
    .getElementById("complaintForm")
    .addEventListener("submit", async function (event) {

        event.preventDefault();


        const name =
            document.getElementById("name").value.trim();

        const room =
            document.getElementById("room").value.trim();

        const category =
            document.getElementById("category").value;

        const complaint =
            document.getElementById("complaint").value.trim();


        if (!name || !room || !category || !complaint) {

            showMessage(
                "Please fill all the details.",
                "error"
            );

            return;
        }


        try {

            const response = await fetch(API_URL, {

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


            const data =
                await response.json();


            if (!response.ok) {

                showMessage(
                    data.message,
                    "error"
                );

                return;
            }


            showMessage(
                data.message,
                "success"
            );


            document
                .getElementById("complaintForm")
                .reset();


            loadComplaints();


        } catch (error) {

            console.log(error);

            showMessage(
                "Unable to connect to server.",
                "error"
            );
        }

    });


// VIEW INDIVIDUAL DETAILS
async function viewDetails(id) {

    try {

        const response =
            await fetch(`${API_URL}/${id}`);

        const complaint =
            await response.json();


        if (!response.ok) {

            showMessage(
                complaint.message,
                "error"
            );

            return;
        }


        const details =
            document.getElementById("details");


        details.innerHTML = `

            <div class="details-box">

                <h2>Complaint Details</h2>

                <p>
                    <strong>Name:</strong>
                    ${complaint.name}
                </p>

                <p>
                    <strong>Room:</strong>
                    ${complaint.room}
                </p>

                <p>
                    <strong>Category:</strong>
                    ${complaint.category}
                </p>

                <p>
                    <strong>Description:</strong>
                    ${complaint.complaint}
                </p>

                <p>
                    <strong>Date:</strong>
                    ${complaint.date}
                </p>

                <p>
                    <strong>Status:</strong>
                    ${complaint.status}
                </p>

            </div>

        `;

    } catch (error) {

        console.log(error);

    }
}


// UPDATE COMPLAINT INFORMATION
async function editComplaint(id) {

    const name =
        prompt("Enter resident name:");

    if (name === null) return;


    const room =
        prompt("Enter room number:");

    if (room === null) return;


    const category =
        prompt(
            "Enter category:\nElectricity, Plumbing, Water Supply, Internet, Housekeeping, Maintenance, Other"
        );

    if (category === null) return;


    const complaint =
        prompt("Enter complaint description:");

    if (complaint === null) return;


    if (
        !name.trim() ||
        !room.trim() ||
        !category.trim() ||
        !complaint.trim()
    ) {

        showMessage(
            "All fields are required.",
            "error"
        );

        return;
    }


    try {

        const response =
            await fetch(`${API_URL}/${id}`, {

                method: "PUT",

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


        const data =
            await response.json();


        showMessage(
            data.message,
            response.ok ? "success" : "error"
        );


        loadComplaints();


    } catch (error) {

        console.log(error);

    }
}


// UPDATE STATUS
async function changeStatus(id) {

    const status =
        prompt(
            "Enter status:\nPending\nIn Progress\nResolved"
        );


    if (status === null) return;


    if (
        status !== "Pending" &&
        status !== "In Progress" &&
        status !== "Resolved"
    ) {

        showMessage(
            "Invalid status. Use Pending, In Progress, or Resolved.",
            "error"
        );

        return;
    }


    try {

        const response =
            await fetch(
                `${API_URL}/${id}/status`,
                {

                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        status: status
                    })

                }
            );


        const data =
            await response.json();


        showMessage(
            data.message,
            response.ok ? "success" : "error"
        );


        loadComplaints();


    } catch (error) {

        console.log(error);

    }
}


// DELETE COMPLAINT
async function deleteComplaint(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this complaint?"
        );


    if (!confirmDelete) return;


    try {

        const response =
            await fetch(`${API_URL}/${id}`, {

                method: "DELETE"

            });


        const data =
            await response.json();


        showMessage(
            data.message,
            response.ok ? "success" : "error"
        );


        loadComplaints();


    } catch (error) {

        console.log(error);

    }
}


// SEARCH / FILTER
document
    .getElementById("search")
    .addEventListener("input", async function () {

        const searchText =
            this.value.toLowerCase();


        try {

            const response =
                await fetch(API_URL);

            const complaints =
                await response.json();


            const filtered =
                complaints.filter(function (complaint) {

                    return (

                        complaint.name
                            .toLowerCase()
                            .includes(searchText)

                        ||

                        complaint.room
                            .toLowerCase()
                            .includes(searchText)

                        ||

                        complaint.category
                            .toLowerCase()
                            .includes(searchText)

                        ||

                        complaint.complaint
                            .toLowerCase()
                            .includes(searchText)

                        ||

                        complaint.status
                            .toLowerCase()
                            .includes(searchText)

                    );

                });


            displayComplaints(filtered);


        } catch (error) {

            console.log(error);

        }

    });


// MESSAGE
function showMessage(message, type) {

    const messageBox =
        document.getElementById("message");

    messageBox.innerHTML = message;

    messageBox.className = type;

}


// INITIAL LOAD
loadComplaints();