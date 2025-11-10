// frontend.js

document.getElementById("recommendBtn").addEventListener("click", async () => {
    const interest = document.getElementById("interest").value;
    const resultDiv = document.getElementById("result");
  
    if (!interest) {
      resultDiv.innerHTML = "<p>Please select your interest area!</p>";
      return;
    }
  
    resultDiv.innerHTML = "<p>Fetching recommendations...</p>";
  
    try {
      const courses = await getRecommendations(interest); // calling backend
      resultDiv.innerHTML = `
        <h3>Recommended Courses:</h3>
        <ul>${courses.map((c) => `<li>${c}</li>`).join("")}</ul>
      `;
    } catch (error) {
      resultDiv.innerHTML = `<p style="color:red;">${error}</p>`;
    }
  });
  