function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function openModal(program) {
  document.getElementById("programName").textContent = program;
  document.getElementById("selectedProgram").value = program;
  document.getElementById("programModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("programModal").style.display = "none";
}

document.getElementById("signupForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const program = document.getElementById("selectedProgram").value;

  alert(`Thank you, ${name}! We'll contact you about the "${program}" program at ${email}.`);
  
  closeModal();
});
