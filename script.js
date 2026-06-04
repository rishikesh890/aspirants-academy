console.log("Website Loaded Successfully");
const form = document.getElementById("enquiryForm");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        course: document.getElementById("course").value,
        mobile: document.getElementById("mobile").value
    };

    try {

        await fetch(
            "https://script.google.com/macros/s/AKfycbxRY9n1-mhm-lD_uaO6OHM_KTKcHqX01otI_jxoy4f8ElXOQvtn0lJiBTy0EBZmI5sg/exec",
            {
                method: "POST",
                body: JSON.stringify(data)
            }
        );

        alert("Thank you! We will contact you soon.");

        form.reset();

    } catch (error) {

        alert("Something went wrong.");

        console.error(error);

    }

});