// theme
// changing
// code

const themeChangeButton = document.getElementById("theme-change-button");
const darkModeButton = document.getElementById("darkModeButton");
const lightModeBotton = document.getElementById("lightModeButton");
themeChangeButton.onclick = function () {
  document.body.classList.toggle("light-mode");
  if (document.body.classList.contains("light-mode")) {
    darkModeButton.style.display = "inline";
    lightModeBotton.style.display = "none";
  } else {
    darkModeButton.style.display = "none";
    lightModeBotton.style.display = "inline";
  }
};

// typing
// Effect
// code

const typingText = document.getElementById("typingText");
const text = " Designer and Developer..";

function textTypingEffect(element, text, i = 0) {
  typingText.textContent += text[i];
  if (i === text.length - 1) {
    typingText.textContent = "";
    textTypingEffect(element, text);
    return;
  }
  setTimeout(() => textTypingEffect(element, text, i + 1), 120);
}
textTypingEffect(typingText, text);

//removes
// white
// spaces
// from
// textarea

function removeTextAreaWhiteSpace() {
  var myTxtArea = document.getElementById("message");
  myTxtArea.value = myTxtArea.value.replace(/^\s*|\s*$/g, "");
}
removeTextAreaWhiteSpace();

// Contact Form Email Functionality
function sendEmail(event) {
  event.preventDefault();
  
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const subject = document.getElementById('subject').value;
  const message = document.getElementById('message').value;
  
  if (!name || !email || !subject || !message) {
    alert('Please fill in all fields');
    return;
  }
  
  // Create mailto link
  const mailtoLink = `mailto:rakeshmaragani339@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
  
  // Open email client
  window.location.href = mailtoLink;
  
  // Clear form
  document.getElementById('name').value = '';
  document.getElementById('email').value = '';
  document.getElementById('subject').value = '';
  document.getElementById('message').value = '';
  
  alert('Email client opened. Please send the email from your email application.');
}

// Scroll Animation

window.addEventListener("scroll", reveal);

function reveal() {
  const windowheight = window.innerHeight;
  const revealpoint = 50;

  const reveals = document.querySelectorAll(".reveal");
  for (var i = 0; i < reveals.length; i++) {
    const revealtop = reveals[i].getBoundingClientRect().top;

    if (revealtop < windowheight - revealpoint) {
      reveals[i].classList.add("active");
    } else {
      reveals[i].classList.remove("active");
    }
  }
}
