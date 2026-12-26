
const form = document.querySelector('#opportunity-form');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const title = document.querySelector('#title').value.trim();
  const category = document.querySelector('#category').value;
  const organization = document.querySelector('#organization').value.trim();
  const description = document.querySelector('#description').value.trim();
  const location = document.querySelector('#location').value.trim();
  const deadline = document.querySelector('#deadline').value;
  const link = document.querySelector('#link').value.trim();

  if (
    !title ||
    !category ||
    !organization ||
    !description ||
    !location ||
    !deadline ||
    !link
  ) {
    alert('Please fill in all fields.');
    return;
  }

  const today = new Date();
  const todayString =
    today.getFullYear() + '-' +
    String(today.getMonth() + 1).padStart(2, '0') + '-' +
    String(today.getDate()).padStart(2, '0');

  if (deadline <= todayString) {
    alert('Please select a future deadline.');
    return;
  }

  if (!link.startsWith('http')) {
    alert('Please enter a valid application link.');
    return;
  }

  const opportunity = {
    id: Date.now(),
    title: title,
    category: category,
    organization: organization,
    description: description,
    location: location,
    deadline: deadline,
    link: link,
    status: 'pending'
  };

  const opportunities = JUHub.getOpportunities();

  opportunities.push(opportunity);

  const saved = JUHub.saveOpportunities(opportunities);

  if (saved) {
    alert('Opportunity submitted successfully! Waiting for admin approval.');
    form.reset();
  } else {
    alert('Unable to save the opportunity. Please try again.');
  }
});
