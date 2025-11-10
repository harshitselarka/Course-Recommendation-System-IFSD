// backend.js

// Simulated course data
const courseDatabase = {
    web: [
      "HTML, CSS, and JavaScript Fundamentals",
      "React and Node.js Full Stack Development",
      "Responsive Web Design",
    ],
    data: [
      "Python for Data Science",
      "Data Analysis with Pandas",
      "Machine Learning Basics",
    ],
    ai: [
      "Introduction to Artificial Intelligence",
      "Deep Learning with TensorFlow",
      "Computer Vision Fundamentals",
    ],
    cyber: [
      "Ethical Hacking Basics",
      "Network Security",
      "Cyber Threat Intelligence",
    ],
    cloud: [
      "Cloud Computing with AWS",
      "Microsoft Azure Fundamentals",
      "Google Cloud Platform Essentials",
    ],
  };
  
  // Simulated backend function
  function getRecommendations(interest) {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (courseDatabase[interest]) {
          resolve(courseDatabase[interest]);
        } else {
          reject("No courses found for this category.");
        }
      }, 500); // simulate network delay
    });
  }
  