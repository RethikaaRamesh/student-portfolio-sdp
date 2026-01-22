function animateValue(id, start, end, duration) {
  let range = end - start;
  let current = start;
  let increment = end > start ? 1 : -1;
  let stepTime = Math.abs(Math.floor(duration / range));

  let obj = document.getElementById(id);
  let timer = setInterval(function () {
    current += increment;
    obj.textContent = current;
    if (current == end) {
      clearInterval(timer);
    }
  }, stepTime);
}

animateValue("projects", 0, 12, 1500);
animateValue("certificates", 0, 8, 1500);
animateValue("skills", 0, 15, 1500);


// CONTACT FORM LOGIC
document.addEventListener("DOMContentLoaded", () => {

  const contactForm = document.getElementById("contactForm");
  if (!contactForm) return;

  const msg = document.getElementById("contactMsg");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const purpose = document.querySelector('input[name="purpose"]:checked');
    const message = document.getElementById("message").value;

    if (!purpose) {
      msg.style.color = "red";
      msg.innerText = "Please select the contact purpose";
      return;
    }

    const contactData = {
      name,
      email,
      purpose: purpose.value,
      message
    };

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
    contacts.push(contactData);
    localStorage.setItem("contacts", JSON.stringify(contacts));

    msg.style.color = "#22d3ee";
    msg.innerText = "✅ Message sent successfully";

    contactForm.reset();
  });
});
// CONTACT MESSAGE DISPLAY
document.addEventListener("DOMContentLoaded", () => {

  const contactForm = document.getElementById("contactForm");
  const messageBox = document.getElementById("messageBox");
  const msg = document.getElementById("contactMsg");

  if (!contactForm) return;

  function loadMessages() {
    messageBox.innerHTML = "";
    const messages = JSON.parse(localStorage.getItem("contacts")) || [];

    messages.forEach(m => {
      messageBox.innerHTML += `
        <div class="msg-card">
          <p><strong>${m.name}</strong> (${m.purpose})</p>
          <p>${m.message}</p>
          <small>${m.email}</small>
        </div>
      `;
    });
  }

  contactForm.addEventListener("submit", e => {
    e.preventDefault();

    const purpose = document.querySelector('input[name="purpose"]:checked');
    if (!purpose) {
      msg.style.color = "red";
      msg.innerText = "Please select purpose";
      return;
    }

    const data = {
      name: name.value,
      email: email.value,
      purpose: purpose.value,
      message: message.value
    };

    const messages = JSON.parse(localStorage.getItem("contacts")) || [];
    messages.push(data);
    localStorage.setItem("contacts", JSON.stringify(messages));

    msg.style.color = "#22d3ee";
    msg.innerText = "✅ Message sent";

    contactForm.reset();
    loadMessages();
  });

  loadMessages();
});
