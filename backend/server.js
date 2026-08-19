const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let complaints = [];


// HOME
app.get("/", (req, res) => {
    res.send("PG Complaint Management Server is running");
});


// CREATE COMPLAINT
app.post("/complaints", (req, res) => {

    const {
        name,
        room,
        category,
        complaint
    } = req.body;

    if (!name || !room || !category || !complaint) {
        return res.status(400).json({
            message: "Please provide all required details"
        });
    }

    const newComplaint = {
        id: Date.now(),
        name: name,
        room: room,
        category: category,
        complaint: complaint,
        status: "Pending",
        date: new Date().toLocaleString()
    };

    complaints.push(newComplaint);

    console.log("New Complaint:");
    console.log(newComplaint);

    res.status(201).json({
        message: "Complaint submitted successfully",
        complaint: newComplaint
    });
});


// GET ALL COMPLAINTS
app.get("/complaints", (req, res) => {

    res.status(200).json(complaints);

});


// GET ONE COMPLAINT
app.get("/complaints/:id", (req, res) => {

    const id = Number(req.params.id);

    const complaint = complaints.find(
        item => item.id === id
    );

    if (!complaint) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    res.status(200).json(complaint);
});


// UPDATE COMPLAINT INFORMATION
app.put("/complaints/:id", (req, res) => {

    const id = Number(req.params.id);

    const complaint = complaints.find(
        item => item.id === id
    );

    if (!complaint) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    const {
        name,
        room,
        category,
        complaint: description
    } = req.body;

    if (!name || !room || !category || !description) {
        return res.status(400).json({
            message: "Please provide all required details"
        });
    }

    complaint.name = name;
    complaint.room = room;
    complaint.category = category;
    complaint.complaint = description;

    res.status(200).json({
        message: "Complaint updated successfully",
        complaint: complaint
    });
});


// UPDATE COMPLAINT STATUS
app.put("/complaints/:id/status", (req, res) => {

    const id = Number(req.params.id);

    const complaint = complaints.find(
        item => item.id === id
    );

    if (!complaint) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    const newStatus = req.body.status;

    const validStatuses = [
        "Pending",
        "In Progress",
        "Resolved"
    ];

    if (!validStatuses.includes(newStatus)) {
        return res.status(400).json({
            message: "Invalid status"
        });
    }

    complaint.status = newStatus;

    console.log("Status Updated:");
    console.log(complaint);

    res.status(200).json({
        message: "Status updated successfully",
        complaint: complaint
    });
});


// DELETE COMPLAINT
app.delete("/complaints/:id", (req, res) => {

    const id = Number(req.params.id);

    const index = complaints.findIndex(
        item => item.id === id
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    complaints.splice(index, 1);

    res.status(200).json({
        message: "Complaint deleted successfully"
    });
});


// START SERVER
app.listen(3000, () => {

    console.log(
        "Server started on http://localhost:3000"
    );

});