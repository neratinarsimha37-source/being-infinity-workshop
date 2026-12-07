
const express = require("express");

const app = express();

const port = process.env.PORT || 5050;

app.use(express.static("frontend"));
app.use(express.json());

const users = [
    {
        id: 1,
        name: "John",
        image: "john.png",
        gender: "male"
    },
    {
        id: 2,
        name: "Jane",
        image: "jane.png",
        gender: "female"
    }
];

var newId = 3;

// GET all users
app.get("/api/users", function(req, res) {

    if (users.length == 0) {
        return res.status(200).json({"message": "0 users found"});
    }

    res.status(200).json(users);
});

// GET user by ID
app.get("/api/users/:uid", function(req, res) {

    var id = Number(req.params.uid);

    var index = findIndex(id);

    if (index == -1) {
        return res.status(404).json({"message": "User not found"});
    }

    return res.status(200).json(users[index]);
});

// Find user index
function findIndex(id) {

    for (var i = 0; i < users.length; i++) {

        if (users[i].id == id) {
            return i;
        }

    }

    return -1;
}

// POST new user
app.post("/api/users", function(req, res) {

    if (!req.body.name) {
        return res.status(400).json({"message": "Name is required"});
    }

    const newUser = {
        id: newId++,
        name: req.body.name,
        image: req.body.image,
        gender: req.body.gender
    };

    users.push(newUser);

    return res.status(201).json({
        "message": "User created successfully",
        "user": newUser
    });

});

app.listen(port, function() {
    console.log("Server is running on port: http://localhost:" + port);
});
