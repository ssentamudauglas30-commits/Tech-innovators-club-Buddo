// 1. EVENTS PAGE: Filter event cards by category
function filterItems(category) {
  // Get all event cards on the page
  var cards = document.querySelectorAll('.filter-card');

  // Loop through each card one by one
  for (var i = 0; i < cards.length; i++) {
    var cardCategory = cards[i].getAttribute('data-category');

    // Show the card if 'all' is clicked OR if the category matches
    if (category === 'all' || cardCategory === category) {
      cards[i].style.display = 'block';
    } else {
      cards[i].style.display = 'none';
    }
  }
}

// 2. HOME PAGE: Recommend a squad based on user interest
function recommendTrack() {
  // Get the value chosen in the dropdown
  var interest = document.getElementById('interestSelect').value;
  var resultBox = document.getElementById('recommendationResult');

  // Check the choice and display a matching message
  if (interest === 'coding') {
    resultBox.innerText = "Recommended Squad: Web & App Builders! You'll love building real websites and apps.";
  } else if (interest === 'design') {
    resultBox.innerText = "Recommended Squad: Digital Media! Perfect for UI/UX design and branding.";
  } else if (interest === 'speaking') {
    resultBox.innerText = "Recommended Squad: IT Fundamentals! Great for innovation challenges and pitching.";
  } else {
    resultBox.innerText = "Please choose an interest from the list first!";
  }
}

// 3. CONTACT PAGE: Show a confirmation message when the form is submitted
function handleContactForm(event) {
  // Stop the page from refreshing when Submit is clicked
  event.preventDefault();

  // Get the user's name and selected squad
  var name = document.getElementById('studentName').value;
  var squad = document.getElementById('squadChoice').value;
  var feedback = document.getElementById('formFeedback');

  // Show a personalized thank-you message
  feedback.style.color = "green";
  feedback.innerText = "Thank you, " + name + "! Your application for the " + squad + " squad has been received.";

  // Clear the form fields
  document.getElementById('clubForm').reset();
}