
const API_URL = "https://mind-metric-ml-project-2026.onrender.com";

const form = document.getElementById("predictionForm");
const predictBtn = document.getElementById("predictBtn");
const errorMessage = document.getElementById("errorMessage");
const resultSection = document.getElementById("resultSection");

form.addEventListener("submit", async function (event) {

    event.preventDefault();

    errorMessage.hidden = true;
    resultSection.hidden = true;

    // Collect input values
    const inputData = {
        age: Number(document.getElementById("age").value),

        gender: document.getElementById("gender").value,

        country: document.getElementById("country").value.trim(),

        academic_level: document.getElementById("academic_level").value,

        most_used_platform:
            document.getElementById("most_used_platform").value,

        purpose_of_use:
            document.getElementById("purpose_of_use").value,

        avg_daily_usage_hours:
            Number(document.getElementById("avg_daily_usage_hours").value),

        daily_unlocks:
            Number(document.getElementById("daily_unlocks").value),

        study_hours:
            Number(document.getElementById("study_hours").value),

        physical_activity_hours:
            Number(document.getElementById("physical_activity_hours").value),

        sleep_hours_per_night:
            Number(document.getElementById("sleep_hours_per_night").value),

        stress_level:
            document.getElementById("stress_level").value
    };

    // Loading state
    predictBtn.disabled = true;
    predictBtn.innerHTML = "⏳ Generating Prediction...";

    try {

        // Send data to FastAPI
        const response = await fetch(`${API_URL}/predict`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(inputData)
        });

        const result = await response.json();

        // Handle backend validation errors
        if (!response.ok) {

            const detail = result.detail;

            if (Array.isArray(detail)) {
                throw new Error(
                    detail.map(item =>
                        `${item.loc.join(".")}: ${item.msg}`
                    ).join("\n")
                );
            }

            throw new Error(
                typeof detail === "string"
                    ? detail
                    : "Prediction request failed."
            );
        }

        // Display prediction
        document.getElementById("scoreValue").textContent =
            result.predicted_mental_health_score;

        resultSection.hidden = false;

        resultSection.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    } catch (error) {

        errorMessage.textContent =
            "Error: " + error.message;

        errorMessage.hidden = false;

        console.error("Prediction error:", error);

    } finally {

        predictBtn.disabled = false;
        predictBtn.innerHTML =
            "<span>✦</span> Predict Mental Health Score";
    }

});

// Reset form
document.getElementById("resetBtn").addEventListener("click", function () {

    form.reset();

    resultSection.hidden = true;
    errorMessage.hidden = true;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
