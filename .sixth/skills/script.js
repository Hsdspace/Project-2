$(document).ready(function() {
    $('#registrationForm').on('submit', function(e) {
        e.preventDefault();
        
        $('.error').text('');
        let isValid = true;

        const name = $('#name').val().trim();
        if (name === "") {
            $('#nameError').text("Name is required");
            isValid = false;
        }

        const email = $('#email').val().trim();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            $('#emailError').text("Please enter a valid email address");
            isValid = false;
        }

        const mobile = $('#mobile').val().trim();
        const mobileRegex = /^[0-9]{10}$/;
        if (!mobileRegex.test(mobile)) {
            $('#mobileError').text("Mobile number must be exactly 10 digits");
            isValid = false;
        }

        if ($('#course').val() === "") {
            $('#courseError').text("Please select a course");
            isValid = false;
        }

        if (!$('input[name="gender"]:checked').val()) {
            $('#genderError').text("Please select your gender");
            isValid = false;
        }

        if (isValid) {
            const formData = {
                name: name,
                email: email,
                mobile: mobile,
                course: $('#course').val(),
                gender: $('input[name="gender"]:checked').val()
            };

            
            console.log("Form Data Submitted:", formData);

            $('#registrationForm').fadeOut(300, function() {
                $('#successMessage').fadeIn();
            });
        }
    });
});