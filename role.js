
function goToPage() {

    let selectedRole = document.querySelector(
        'input[name="role"]:checked'
    );

    if (selectedRole.value === "customer") {
        window.location.href = "home.html";
    }

    else if (selectedRole.value === "admin") {
        window.location.href =
        "admin.html";
    }

}
