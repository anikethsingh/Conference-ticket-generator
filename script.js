const formsbt = document.querySelector(".ticket-form");
const secure = document.querySelector(".secure");

const formname = document.querySelector("#name");

const formemail = document.querySelector("#email");

const formgithub = document.querySelector("#github");
const avatar = document.querySelector("#avatar");
const uploadbtn = document.querySelector(".upload-box");
const coding = document.querySelector(".coding h2");

let username = "";
let useremail = "";
let usergithub = "";

formsbt.addEventListener("submit", (e) => {
  e.preventDefault();

  if (
    !avatar.files[0] ||
    formname.value.trim() === "" ||
    formemail.value.trim() === "" ||
    formgithub.value.trim() === ""
  ) {
    alert("Please fill all fields");

    return;
  }

  const imgi = avatar.files[0];
  if (!imgi) {
    alert("pls upload the img ");
    return;
  }
  if (imgi.size > 5000000) {
    alert("file size is to large");
    return;
  }
  if (
    imgi.type === "image/gif" ||
    imgi.type === "image/webp" ||
    imgi.type === "application/pdf"
  ) {
    alert("Invalid img selection");
    return;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(formemail.value)) {
    alert("Please enter valid email");

    return;
  }

  username = formname.value;

  useremail = formemail.value;

  usergithub = formgithub.value;

  console.log(username);
  console.log(useremail);
  console.log(usergithub);

  formsbt.style.display = "none";
  uploadbtn.style.display = "none";
  coding.innerText = `Congrats,${username}! your ticket is ready`;
  secure.innerText = `We've emailed your ticket to
${useremail} and will send
updates in the run up to the event.`;
});
