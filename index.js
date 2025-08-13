const dropArea = document.querySelector("#drop-area");
const inputFile = document.querySelector("#input-file");

const imageError = document.querySelector("#image-error");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const githubError = document.querySelector("#github-error");

const unUploadedAvtar = document.querySelector("#design-form-unfilled");
const uploadedAvtar = document.querySelector("#design-form-filling");
const form = document.querySelector("#detail-container");

const formUI = document.querySelector("#form-content");
const ticketUI = document.querySelector("#ticket-content");
const ticketAvtar = document.querySelector("#ticket-avtar");
const ticketEmail = document.querySelector("#ticket-email");
const ticketUserName = document.querySelector("#ticket-username");
const ticketUserName2 = document.querySelector("#ticket-name");
const ticketGitHubName = document.querySelector("#ticket-github-name");
const ticketNumber = document.querySelector("#ticket-number");

var formData = {
    fullName: "",
    emailAddress: "",
    githubUserName: "",
    avtarImg: "",
};

// **********************************************
// *****************Form Submit**************
// **********************************************

form.addEventListener("submit", (e) => {
  e.preventDefault();

  if(!nameValidate() || !emailValidate() || !githubValidate()){
    return false;
  }

  formData = {
      fullName: document.querySelector("#full-name").value,
      emailAddress: document.querySelector("#email").value,
      githubUserName: document.querySelector("#github").value,
      avtarImg: uploadedAvtar.children[0].src,
    };
    
    ticketEmail.textContent = formData.emailAddress;
    ticketUserName.textContent = formData.fullName;
    ticketUserName2.textContent = formData.fullName;
    ticketGitHubName.textContent = formData.githubUserName;
    ticketAvtar.src = formData.avtarImg;
    ticketNumber.textContent =`#${Math.floor(10000 + Math.random() * 90000)}`;

    formUI.classList.remove("flex");
    formUI.classList.add("hidden");
    ticketUI.classList.remove("hidden");
    ticketUI.classList.add("flex");
    form.reset();
});


function emailValidate(){
    var email = emailError.children[1].value;

    if(email.length == 0){
        emailError.children[1].classList.remove("outline-Neutral500");
        emailError.children[1].classList.add("outline-Orange700");
        emailError.children[2].classList.remove("hidden");
        emailError.children[2].classList.add("flex");
        return false;
    }
    if(!email.match(/^[a-zA-Z\._\-[0-9]*[@][a-zA-Z]*[\.][a-z]{2,4}$/)){
        emailError.children[1].classList.remove("outline-Neutral500");
        emailError.children[1].classList.add("outline-Orange700");
        emailError.children[2].classList.remove("hidden");
        emailError.children[2].classList.add("flex");
        return false;
    }

    emailError.children[1].classList.remove("outline-Orange700");
    emailError.children[1].classList.add("outline-Neutral500");
    emailError.children[2].classList.remove("flex");
    emailError.children[2].classList.add("hidden");
    return true;
}

function nameValidate(){
    if(nameError.children[1].value.length == 0){
        nameError.children[1].classList.remove("outline-Neutral500");
        nameError.children[1].classList.add("outline-Orange700");
        nameError.children[2].classList.remove("hidden");
        nameError.children[2].classList.add("flex");
        return false;
    }

    nameError.children[1].classList.remove("outline-Orange700");    
    nameError.children[1].classList.add("outline-Neutral500");
    nameError.children[2].classList.remove("flex");
    nameError.children[2].classList.add("hidden");
    return true;
}

function githubValidate(){
    if(githubError.children[1].value.length == 0){
        githubError.children[1].classList.remove("outline-Neutral500");
        githubError.children[1].classList.add("outline-Orange700");
        githubError.children[2].classList.remove("hidden");
        githubError.children[2].classList.add("flex");
        return false;
    }

    githubError.children[1].classList.remove("outline-Orange700");    
    githubError.children[1].classList.add("outline-Neutral500");
    githubError.children[2].classList.remove("flex");
    githubError.children[2].classList.add("hidden");
    return true;
}

nameError.children[1].addEventListener("keyup", nameValidate);
emailError.children[1].addEventListener("keyup", emailValidate);
githubError.children[1].addEventListener("keyup", githubValidate);

// **********************************************
// *****************IMage Upload**************
// **********************************************
function UploadImageHandler(){
    const fileInput = this;
        
    if (inputFile.files.length > 0) {
        const file = fileInput.files[0];
        
        console.log("size  " +file.size);
        console.log("type  " +file.type);

        // Validate File Type (e.g., allow only images)
        const allowedTypes = ['image/jpg', 'image/png'];
        if (!allowedTypes.includes(file.type)) {

            imageError.children[0].classList.add("hidden");
            imageError.children[1].classList.add("hidden");
            imageError.children[2].classList.remove("hidden");
            imageError.children[3].classList.remove("hidden");

            inputFile.value = null; // Clear the selected file
            return false;
        }

        // Validate File Size (e.g., limit to 500KB)
        const maxSize = 500 * 1024; // 500 KB in bytes
        if (file.size > maxSize) {

            imageError.children[0].classList.add("hidden");
            imageError.children[1].classList.add("hidden");
            imageError.children[2].classList.remove("hidden");
            imageError.children[3].classList.remove("hidden");
            
            fileInput.value = null; // Clear the selected file
            return false;
        }
        
        imageError.children[0].classList.remove("hidden");
        imageError.children[1].classList.remove("hidden");
        imageError.children[2].classList.add("hidden");
        imageError.children[3].classList.add("hidden");

        let imgLink = URL.createObjectURL(inputFile.files[0]);
        uploadedAvtar.children[0].src=`${imgLink}`;
        console.log("img link  " +imgLink);

        unUploadedAvtar.classList.remove("flex");
        unUploadedAvtar.classList.add("hidden");
        uploadedAvtar.classList.remove("hidden");
        uploadedAvtar.classList.add("flex");
        return true;
    }
    
    imageError.children[0].classList.add("hidden");
    imageError.children[1].classList.add("hidden");
    imageError.children[2].classList.remove("hidden");
    imageError.children[3].classList.remove("hidden");
    return false;
}

// upload by selecting from floders
inputFile.addEventListener("change", UploadImageHandler);

// drag and drop
dropArea.addEventListener("dragover", (e) => {
    e.preventDefault();
});
dropArea.addEventListener("drop", (e) => {
    inputFile.files = e.dataTransfer.files;
    UploadImageHandler();
});

// **********************************************
// **********remove and change button************
// **********************************************