document.querySelector("#contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    const form = e.target;
    const FullName = form.name.value;
    const Email = form.email.value;
    const Phone = form.phone.value;
    const message = form.message.value;

    const formData = {
        FullName,
        Email,
        Phone,
        message
    };

    if (!FullName || !Email || !Phone || !message) { 
        alert("Please fill in all fields.");
        return;
    }

    // Basic validation for Full Name format
    if (!/^[a-zA-Z\s]+$/.test(FullName)) {
        alert("Please enter a valid name.");
        return;
    }

    // Basic validation for Email format
    if (!/^\S+@\S+\.\S+$/.test(Email)) {
        alert("Please enter a valid email address.");
        return;
    }

    // Proceed with form submission or further processing
    // console.log("Form Data:", formData);
    // console.log(formData)

//  console.log("Full Name:", FullName);
//  console.log("Email:", Email);
//  console.log("Phone:", Phone);
//  console.log("Message:", message);
});