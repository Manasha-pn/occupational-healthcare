function showMessage() {

    alert(
        "Occupational Healthcare improves employee safety and wellness."
    )

}

/* Contact Form */

const form = document.querySelector("form")

form.addEventListener("submit", function(event) {

    event.preventDefault()

    alert("Message Sent Successfully!")

})