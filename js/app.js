// Content display element
const content = document.getElementById("content");

// Section mapping to HTML files
const sections = {
  "module-4a-title": "content/module-4a-title.html",
  "4a/intro": "content/4a/intro.html",
  "4a/concepts": "content/4a/concepts.html",
  "4a/concepts/income-statement-flow": "content/4a/concepts/income-statement-flow.html",
  "4a/concepts/gross-net-margins": "content/4a/concepts/gross-net-margins.html",
  "4a/concepts/trend-ratio-analysis": "content/4a/concepts/trend-ratio-analysis.html",
  "4a/concepts/cost-structure-drivers": "content/4a/concepts/cost-structure-drivers.html",
  "4a/concepts/acf-reporting-lines": "content/4a/concepts/acf-reporting-lines.html",
  "4a/tools": "content/4a/tools.html",
  "4a/tools/financial-flow-margin": "content/4a/tools/financial-flow-margin.html",
  "4a/tools/trend-ratio-monitoring": "content/4a/tools/trend-ratio-monitoring.html",
  "4a/tools/cost-structure-growth": "content/4a/tools/cost-structure-growth.html",
  "4a/tools/activity-based-cost": "content/4a/tools/activity-based-cost.html",
  "4a/tools/tool1": "content/4a/tools/tool1.html",
  "4a/tools/tool2": "content/4a/tools/tool2.html",
  "4a/practice": "content/4a/practice.html",
  "4a/practice/exercise": "content/4a/practice/exercise.html",
  "4a/practice/solutions": "content/4a/practice/solutions.html",
  "4a/practice/quiz": "content/4a/practice/quiz.html",
  "4a/wrap": "content/4a/wrap.html",
  "module-4b-title": "content/module-4b-title.html",
  "4b/intro": "content/4b/intro.html",
  "4b/concepts": "content/4b/concepts.html",
  "4b/concepts/cash-flow-structure": "content/4b/concepts/cash-flow-structure.html",
  "4b/concepts/profit-to-operating-cash": "content/4b/concepts/profit-to-operating-cash.html",
  "4b/concepts/working-capital-cycle": "content/4b/concepts/working-capital-cycle.html",
  "4b/concepts/liquidity-monitoring": "content/4b/concepts/liquidity-monitoring.html",
  "4b/tools": "content/4b/tools.html",
  "4b/tools/cash-flow-categories": "content/4b/tools/cash-flow-categories.html",
  "4b/tools/operating-cash-calculator": "content/4b/tools/operating-cash-calculator.html",
  "4b/tools/working-capital-lever-map": "content/4b/tools/working-capital-lever-map.html",
  "4b/tools/liquidity-quick-check": "content/4b/tools/liquidity-quick-check.html",
  "4b/practice": "content/4b/practice.html",
  "4b/practice/exercise": "content/4b/practice/exercise.html",
  "4b/practice/solutions": "content/4b/practice/solutions.html",
  "4b/practice/quiz": "content/4b/practice/quiz.html",
  "4b/tools": "content/4b/tools.html",
  "4b/tools/tool1": "content/4b/tools/tool1.html",
  "4b/tools/tool2": "content/4b/tools/tool2.html",
  "4b/practice": "content/4b/practice.html",
  "4b/practice/exercise": "content/4b/practice/exercise.html",
  "4b/practice/solutions": "content/4b/practice/solutions.html",
  "4b/practice/quiz": "content/4b/practice/quiz.html",
  "4b/wrap": "content/4b/wrap.html"
};

// Click handlers for navigation items
document.querySelectorAll(".sidebar li[data-section]").forEach(item => {
  item.addEventListener("click", (e) => {
    // Stop event from bubbling to parent elements
    e.stopPropagation();
    loadSection(item.dataset.section);
  });
});

// Click handlers for module titles
document.querySelectorAll(".module-title[data-section]").forEach(title => {
  title.addEventListener("click", (e) => {
    e.stopPropagation();
    loadSection(title.dataset.section);
  });
});

// Load section content
function loadSection(section) {
  if (!sections[section]) {
    content.innerHTML = "<p>Content not found.</p>";
    return;
  }
  
  // Add timestamp to force fresh load every time
  const timestamp = new Date().getTime();
  const url = sections[section] + "?v=" + timestamp;
  
  fetch(url, { 
    cache: "no-store",
    headers: {
      'Cache-Control': 'no-cache, no-store, must-revalidate',
      'Pragma': 'no-cache',
      'Expires': '0'
    }
  })
    .then(response => {
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      return response.text();
    })
    .then(html => { 
      content.innerHTML = html; 
    })
    .catch((error) => { 
      console.error('Error loading content:', error);
      content.innerHTML = "<p>Error loading content. Please try again.</p>"; 
    });
}

// Quiz functionality
function showQuizResult(quizId, isCorrect) {
  const resultDiv = document.getElementById(quizId + "-result");
  if (isCorrect) {
    resultDiv.innerHTML = "<p><strong style='color: green;'>✓ Correct!</strong></p>";
    resultDiv.style.display = "block";
    return;
  }
  resultDiv.innerHTML = "<p><strong style='color: red;'>✗ Incorrect.</strong> Please review the material and try again.</p>";
  resultDiv.style.display = "block";
}
