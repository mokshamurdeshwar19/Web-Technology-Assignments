
document.getElementById("registrationForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const form = this;
    const data = new FormData(form);

    const escapeHTML = (value) => {
        const div = document.createElement("div");
        div.textContent = value;
        return div.innerHTML;
    };

    const details = [
        ["Full Name", data.get("name")],
        ["Email Address", data.get("email")],
        ["Phone Number", data.get("phone")],
        ["Date of Birth", data.get("dob")],
        ["Gender", data.get("gender")],
        ["Course Applied For", data.get("course")],
        ["Address", data.get("address")]
    ];

    document.querySelector(".container").innerHTML = `
        <div class="success-icon">✓</div>

        <h1 class="success-title">Application Submitted!</h1>

        <p class="success-message">
            Your application has been submitted successfully.
            Thank you for registering!
        </p>

        <div class="details-box">
            <h2>Application Details</h2>

            ${details.map(([label, value]) => `
                <div class="detail-row">
                    <strong>${label}</strong>
                    <span>${escapeHTML(value || "")}</span>
                </div>
            `).join("")}
        </div>

        <button onclick="window.print()">Print Application</button>
        <button onclick="window.location.reload()">Back to Form</button>
    `;
});
