// Firebase configuration
var firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "YOUR_PROJECT.firebaseapp.com",
    databaseURL: "https://YOUR_PROJECT.firebaseio.com",
    projectId: "YOUR_PROJECT",
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);

// Reference database
var database = firebase.database();

document.getElementById("contactForm").addEventListener("submit", submitForm);

function submitForm(e) {
    e.preventDefault();

    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var number = document.getElementById("number").value;

    database.ref("contacts").push({
        name: name,
        email: email,
        number: number
    });

    alert("Data submitted successfully!");
}
