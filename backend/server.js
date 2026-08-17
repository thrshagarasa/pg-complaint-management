const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../frontend")));

let complaints = [];


// SUBMIT COMPLAINT
app.post("/complaints", (req, res) => {

    const { name, room, category, complaint } = req.body;

    if (!name || !room || !category || !complaint) {
        return res.status(400).json({
            message: "Please fill all the fields"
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

    res.status(201).json({
        message: "Complaint submitted successfully",
        complaint: newComplaint
    });
});


// GET ALL COMPLAINTS
app.get("/complaints", (req, res) => {
    res.json(complaints);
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

    res.json(complaint);
});


// UPDATE COMPLAINT
app.put("/complaints/:id", (req, res) => {

    const id = Number(req.params.id);

    const complaintData = complaints.find(
        item => item.id === id
    );

    if (!complaintData) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    const {
        name,
        room,
        category,
        complaint
    } = req.body;

    if (!name || !room || !category || !complaint) {
        return res.status(400).json({
            message: "Please fill all the fields"
        });
    }

    complaintData.name = name;
    complaintData.room = room;
    complaintData.category = category;
    complaintData.complaint = complaint;

    res.json({
        message: "Complaint updated successfully",
        complaint: complaintData
    });
});


// UPDATE STATUS
app.put("/complaints/:id/status", (req, res) => {

    const id = Number(req.params.id);

    const complaintData = complaints.find(
        item => item.id === id
    );

    if (!complaintData) {
        return res.status(404).json({
            message: "Complaint not found"
        });
    }

    const { status } = req.body;

    const validStatuses = [
        "Pending",
        "In Progress",
        "Resolved"
    ];

    if (!validStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid status"
        });
    }

    complaintData.status = status;

    res.json({
        message: "Status updated successfully",
        complaint: complaintData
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

    res.json({
        message: "Complaint deleted successfully"
    });
});


// START SERVER
app.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});