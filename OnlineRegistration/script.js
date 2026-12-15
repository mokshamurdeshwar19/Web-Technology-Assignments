
$(document).ready(function() {

    $("#registrationForm").submit(function(event) {

        let name = $("input[name='name']").val().trim();
        let email = $("input[name='email']").val().trim();
        let phone = $("input[name='phone']").val().trim();

        if (name === "" || email === "" || phone === "") {
            alert("Please fill all required fields!");
            event.preventDefault();
        } else {
            alert("Registration submitted successfully!");
        }

    });

});
