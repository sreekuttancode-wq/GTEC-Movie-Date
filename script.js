


const scriptURL = "https://script.google.com/macros/s/AKfycbxvSCx2b2VbIFz6rPSJTMGQEI8dVW1Bs8mKtDcPiVNfFmHKZisoUXlwFi4AAPV9b371-Q/exec";

const form = document.getElementById("registrationForm");
const status = document.getElementById("status");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("name").value;
    const course = document.getElementById("course").value;
    const section = document.getElementById("section").value;
    const screenshot = document.getElementById("screenshot").files[0];

    if (!screenshot) {
        status.textContent = "Please upload your screenshot.";
        return;
    }

    if (!screenshot.type.startsWith("image/")) {
        status.textContent = "Please select an image.";
        return;
    }

    if (screenshot.size > 5 * 1024 * 1024) {
        status.textContent = "Image must be below 5 MB.";
        return;
    }

    status.textContent = "Submitting...";

    const reader = new FileReader();

    reader.onload = async function() {

        const base64 = reader.result.split(",")[1];

        const data = {
            name: name,
            course: course,
            section: section,
            screenshotName: screenshot.name,
            screenshotMimeType: screenshot.type,
            screenshotBase64: base64
        };

        try {

            await fetch(scriptURL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8"
                },
                body: JSON.stringify(data)
            });

            status.textContent = "";

            form.style.display = "none";

            document.getElementById("successMessage").style.display = "block";

        } catch (error) {

            status.textContent = "Submission failed. Try again.";
            console.error(error);

        }
    };

    reader.onerror = function() {
        status.textContent = "Unable to read screenshot.";
    };

    reader.readAsDataURL(screenshot);

});


