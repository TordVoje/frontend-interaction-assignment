$(document).ready(function () {
    function updateContactInfo() {
        let email = prompt("Enter your email:");
        while (!email.includes("@") || !email.includes(".")) {
            email = prompt("Invalid email. Please enter a valid email address:");
        }

        let telephone_number = prompt("Enter your phone number:");
        while (!/^\d+$/.test(telephone_number)) {
            telephone_number = prompt("Invalid number. Please enter a valid phone number (digits only):");
        }

        let address = prompt("Enter your address:");

        let contactParagraphs = $("#contact p");
        if (contactParagraphs.length >= 3) {
            $(contactParagraphs[0]).text("From: " + email);
            $(contactParagraphs[1]).text("Contact: " + telephone_number);
            $(contactParagraphs[2]).text("Address: " + address);
        }

        console.log(`From: ${email}\nContact: ${telephone_number}\nAddress: ${address}`);
    }

    $("#updateContact").click(updateContactInfo);
});
