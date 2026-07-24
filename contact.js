// Load existing contacts
let contacts = JSON.parse(localStorage.getItem("contact_manager")) || [];

// Display all contacts
function displayContacts(filter="") {
    const list = document.getElementById("contactList");
    list.innerHTML = "";

    contacts
        .filter(c => c.name.toLowerCase().includes(filter.toLowerCase()))
        .forEach((contact, index) => {
            const div = document.createElement("div");
            div.classList.add("contact");

            div.innerHTML = `
                <div>
                    <strong>${contact.name}</strong><br>
                    ${contact.phone}<br>
                    ${contact.email}
                </div>
                <button class="delete-btn" onclick="deleteContact(${index})">Delete</button>
            `;

            list.appendChild(div);
        });
}

// Add contact
document.getElementById("addBtn").addEventListener("click", () => {
    let name = document.getElementById("name").value;
    let phone = document.getElementById("phone").value;
    let email = document.getElementById("email").value;

    if (!name || !phone || !email) {
        alert("Please fill all fields");
        return;
    }

    contacts.push({ name, phone, email });
    localStorage.setItem("contact_manager", JSON.stringify(contacts));

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("email").value = "";

    displayContacts();
});

// Delete contact
function deleteContact(index) {
    contacts.splice(index, 1);
    localStorage.setItem("contact_manager", JSON.stringify(contacts));
    displayContacts();
}

// Search contact
document.getElementById("search").addEventListener("keyup", (e) => {
    displayContacts(e.target.value);
});

// Load contacts on start
displayContacts();