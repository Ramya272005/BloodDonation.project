const form = document.getElementById("donorForm");
const donorList = document.getElementById("donorList");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const bloodGroup = document.getElementById("bloodGroup").value;
    const contact = document.getElementById("contact").value;

    if (age < 18) {
        alert("Donor must be at least 18 years old.");
        return;
    }

    const li = document.createElement("li");
    li.innerHTML = `
        <strong>${name}</strong><br>
        Age: ${age}<br>
        Blood Group: ${bloodGroup}<br>
        Contact: ${contact}
    `;

    donorList.appendChild(li);
    form.reset();
});
