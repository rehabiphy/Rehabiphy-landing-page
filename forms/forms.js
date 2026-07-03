const modal = document.getElementById("modalOverlay");
const modalContent = document.getElementById("modalContent");
const closeModal = document.getElementById("closeModal");



let currentForm = "";
let currentStep = 1;
let currentPhysioStep = 1;

const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbygOPgCjPxzOlg29FhgUYnTkjCDAzQz7OL3axjOC-PeI23sWOJG15c5Gg_rpCj_N3JN/exec";



let foundingData = {

    fullName: "",

    email: "",

    phone: "",

    age: "",

    gender: "",

    height: "",

    weight: "",

    recoveryGoal: "",

    affectedArea: "",

    duration: "",

    previousPhysio: "",

    source: "",

    notes: ""

};

let physioData = {

    fullName: "",

    email: "",

    phone: "",

    age: "",

    gender: "",

    city: "",

    state: "",

    qualification: "",

    experience: "",

    practiceType: "",

    specialization: "",

    notes: "",

    consultationMode:"",

    currentlyPracticing:"",

    linkedin:"",

    notes:""

};


function renderFoundingForm(){

    if(currentStep === 1){

        modalContent.innerHTML = `

        <div class="form-header">

            <span class="form-tag">
                FOUNDING MEMBER
            </span>

            <h2>
                Become A Founding User
            </h2>

            <p>
                Help us shape India's next-generation rehabilitation ecosystem.
            </p>

        </div>

        <div class="progress-wrapper">

            <div class="progress-bar">

                <div class="progress-fill" style="width:25%"></div>

            </div>

            <span>Step 1 of 4</span>

        </div>

        <form class="founding-form">

            <div class="form-group">

                <label>Full Name</label>

                <input
                    id="fullName"
                    value="${foundingData.fullName}"
                    type="text"
                    placeholder="Enter your full name">

            </div>

            <div class="form-group">

                <label>Email Address</label>

                <input
                    id="email"
                    value="${foundingData.email}"
                    type="email"
                    placeholder="Enter your email">

            </div>

            <div class="form-group">

                <label>Phone Number</label>

                <input
                    id="phone"
                    value="${foundingData.phone}"
                    type="tel"
                    placeholder="+91">

            </div>

            <div class="form-actions">


    <button
        type="button"
        class="form-btn"
        onclick="nextStep()">

        Continue →

    </button>

</div>

        </form>

        `;

    }

 else if(currentStep === 2){

    modalContent.innerHTML = `

        <div class="form-header">

            <span class="form-tag">
                FOUNDING MEMBER
            </span>

            <h2>
                About Yourself
            </h2>

            <p>
                Tell us a little about yourself.
            </p>

        </div>

        <div class="progress-wrapper">

            <div class="progress-bar">

                <div class="progress-fill"
                     style="width:50%"></div>

            </div>

            <span>Step 2 of 4</span>

        </div>

        <form class="founding-form">

            <div class="form-group">

                <label>Age</label>

                <input
                    id="age"
                    type="number"
                    value="${foundingData.age}"
                    placeholder="Enter your age">

            </div>

            <div class="form-group">

                <label>Gender</label>

                <select id="gender" class="form-select">

                    <option>Select Gender</option>

                    <option>Male</option>

                    <option>Female</option>

                    <option>Other</option>

                </select>

            </div>

            <div class="form-group">

                <label>Height (cm)</label>

                <input
                    id="height"
                    type="number"
                    value="${foundingData.height}"
                    placeholder="Height">

            </div>

            <div class="form-group">

                <label>Weight (kg)</label>

                <input
                    id="weight"
                    type="number"
                    value="${foundingData.weight}"
                    placeholder="Weight">

            </div>

         <div class="form-actions">   
    <button
        type="button"
        class="form-btn secondary-btn"
        onclick="previousStep()">

        ← Back

    </button>

            <button
                type="button"
                class="form-btn"
                onclick="nextStep()">

                Continue →

            </button>

        </div>

        </form>

    `;

}

else if(currentStep === 3){

    modalContent.innerHTML = `

    <div class="form-header">

        <span class="form-tag">
            FOUNDING MEMBER
        </span>

        <h2>
            Recovery Profile
        </h2>

        <p>
            Help us understand your rehabilitation journey.
        </p>

    </div>

    <div class="progress-wrapper">

        <div class="progress-bar">

            <div class="progress-fill" style="width:75%"></div>

        </div>

        <span>Step 3 of 4</span>

    </div>

    <form class="founding-form">

        <div class="form-group">

            <label>Primary Recovery Goal</label>

            <input
                id="recoveryGoal"
                type="text"
                value="${foundingData.recoveryGoal}"
                placeholder="e.g. Knee Pain Recovery">

        </div>

        <div class="form-group">

            <label>Which body part is affected?</label>

            <input
                id="affectedArea"
                type="text"
                value="${foundingData.affectedArea}"
                placeholder="e.g. Lower Back">

        </div>

        <div class="form-group">

            <label>How long have you been experiencing this?</label>

            <select id="duration" class="form-select">

                <option>Select Duration</option>
                <option>Less than 1 month</option>
                <option>1-3 months</option>
                <option>3-6 months</option>
                <option>More than 6 months</option>

            </select>

        </div>

        <div class="form-group">

            <label>Have you taken Physiotherapy before?</label>

            <select id="previousPhysio" class="form-select">

                <option>Select</option>
                <option>Yes</option>
                <option>No</option>

            </select>

        </div>

       <div class="form-actions">

    <button
        type="button"
        class="form-btn secondary-btn"
        onclick="previousStep()">

        ← Back

    </button>

    <button
        type="button"
        class="form-btn"
        onclick="nextStep()">

        Continue →

    </button>

</div>

    </form>

    `;

}

else if(currentStep === 4){

    modalContent.innerHTML = `

    <div class="form-header">

        <span class="form-tag">
            FINAL STEP
        </span>

        <h2>
            Almost There!
        </h2>

        <p>
            A few final questions before you join.
        </p>

    </div>

    <div class="progress-wrapper">

        <div class="progress-bar">

            <div class="progress-fill" style="width:100%"></div>

        </div>

        <span>Step 4 of 4</span>

    </div>

    <form class="founding-form">

        <div class="form-group">

            <label>How did you hear about Rehabiphy?</label>

            <select id="source" class="form-select">

                <option>Select</option>
                <option>Instagram</option>
                <option>LinkedIn</option>
                <option>Friend</option>
                <option>Google</option>
                <option>Other</option>

            </select>

        </div>

        <div class="form-group">

            <label>Anything you'd like to share?</label>

            <textarea
                id="notes"
                class="form-textarea"
                placeholder="Optional...">${foundingData.notes}</textarea>

        </div>

        <div class="form-actions">

    <button
        type="button"
        class="form-btn secondary-btn"
        onclick="previousStep()">

        ← Back

    </button>

    <button
        type="button"
        class="form-btn"
        onclick="submitFoundingForm()">

        Join Early Access →

    </button>

</div>

    </form>

    `;

}

}

function renderPhysioForm(){

    if(currentPhysioStep === 1){

        modalContent.innerHTML = `

<div class="form-header">

    <span class="form-tag">
        PHYSIOTHERAPIST
    </span>

    <h2>
        Join As A Founding Physiotherapist
    </h2>

    <p>
        Help transform rehabilitation care across India.
    </p>

</div>

<div class="progress-wrapper">

    <div class="progress-bar">

        <div class="progress-fill"
             style="width:25%"></div>

    </div>

    <span>Step 1 of 4</span>

</div>

<form class="founding-form">

    <div class="form-group">

        <label>Full Name</label>

        <input
            id="physioFullName"
            type="text"
            placeholder="Enter your full name"
            value="${physioData.fullName}">

    </div>

    <div class="form-group">

        <label>Email Address</label>

        <input
            id="physioEmail"
            type="email"
            placeholder="Enter your email"
            value="${physioData.email}">

    </div>

    <div class="form-group">

        <label>Phone Number</label>

        <input
            id="physioPhone"
            type="tel"
            placeholder="+91"
            value="${physioData.phone}">

    </div>

    <div class="form-actions">

        <button
            type="button"
            class="form-btn secondary-btn"
            onclick="closePopup()">

            Cancel

        </button>

        <button
            type="button"
            class="form-btn"
            onclick="nextPhysioStep()">

            Continue →

        </button>

    </div>

</form>

`;

    }

    else if(currentPhysioStep === 2){

        modalContent.innerHTML = `

<div class="form-header">

    <span class="form-tag">
        PHYSIOTHERAPIST
    </span>

    <h2>
        Personal Details
    </h2>

    <p>
        Tell us a little about yourself.
    </p>

</div>

<div class="progress-wrapper">

    <div class="progress-bar">

        <div class="progress-fill"
             style="width:50%"></div>

    </div>

    <span>Step 2 of 4</span>

</div>

<form class="founding-form">

    <div class="form-group">

        <label>Age</label>

        <input
            id="physioAge"
            type="number"
            placeholder="Enter your age"
            value="${physioData.age}">

    </div>

    <div class="form-group">

        <label>Gender</label>

        <select
            id="physioGender"
            class="form-select">

            <option value="">Select Gender</option>

            <option value="Male"
                ${physioData.gender==="Male"?"selected":""}>
                Male
            </option>

            <option value="Female"
                ${physioData.gender==="Female"?"selected":""}>
                Female
            </option>

            <option value="Other"
                ${physioData.gender==="Other"?"selected":""}>
                Other
            </option>

        </select>

    </div>

    <div class="form-group">

        <label>City</label>

        <input
            id="physioCity"
            type="text"
            placeholder="Enter your city"
            value="${physioData.city}">

    </div>

    <div class="form-group">

        <label>State</label>

        <input
            id="physioState"
            type="text"
            placeholder="Enter your state"
            value="${physioData.state}">

    </div>

    <div class="form-actions">

        <button
            type="button"
            class="form-btn secondary-btn"
            onclick="previousPhysioStep()">

            ← Back

        </button>

        <button
            type="button"
            class="form-btn"
            onclick="nextPhysioStep()">

            Continue →

        </button>

    </div>

</form>

`;

    }

    else if(currentPhysioStep === 3){

        modalContent.innerHTML = `

<div class="form-header">

    <span class="form-tag">
        PHYSIOTHERAPIST
    </span>

    <h2>
        Professional Information
    </h2>

    <p>
        Tell us about your professional background.
    </p>

</div>

<div class="progress-wrapper">

    <div class="progress-bar">

        <div class="progress-fill"
             style="width:75%"></div>

    </div>

    <span>Step 3 of 4</span>

</div>

<form class="founding-form">

    <div class="form-group">

        <label>Highest Qualification</label>

        <select
            id="physioQualification"
            class="form-select">

            <option value="">Select Qualification</option>

            <option value="BPT"
                ${physioData.qualification==="BPT"?"selected":""}>
                BPT
            </option>

            <option value="MPT"
                ${physioData.qualification==="MPT"?"selected":""}>
                MPT
            </option>

            <option value="PhD"
                ${physioData.qualification==="PhD"?"selected":""}>
                PhD
            </option>

            <option value="Other"
                ${physioData.qualification==="Other"?"selected":""}>
                Other
            </option>

        </select>

    </div>

    <div class="form-group">

        <label>Years of Experience</label>

        <input
            id="physioExperience"
            type="number"
            placeholder="Years of experience"
            value="${physioData.experience}">

    </div>

    <div class="form-group">

        <label>Practice Type</label>

        <select
            id="physioPracticeType"
            class="form-select">

            <option value="">Select Practice Type</option>

            <option value="Clinic"
                ${physioData.practiceType==="Clinic"?"selected":""}>
                Clinic
            </option>

            <option value="Hospital"
                ${physioData.practiceType==="Hospital"?"selected":""}>
                Hospital
            </option>

            <option value="Home Visits"
                ${physioData.practiceType==="Home Visits"?"selected":""}>
                Home Visits
            </option>

            <option value="Online"
                ${physioData.practiceType==="Online"?"selected":""}>
                Online
            </option>

        </select>

    </div>

    <div class="form-group">

        <label>Primary Specialization</label>

        <input
            id="physioSpecialization"
            type="text"
            placeholder="e.g. Sports Physiotherapy"
            value="${physioData.specialization}">

    </div>

    <div class="form-actions">

        <button
            type="button"
            class="form-btn secondary-btn"
            onclick="previousPhysioStep()">

            ← Back

        </button>

        <button
            type="button"
            class="form-btn"
            onclick="nextPhysioStep()">

            Continue →

        </button>

    </div>

</form>

`;

    }

    else if(currentPhysioStep === 4){

        modalContent.innerHTML = `

<div class="form-header">

    <span class="form-tag">

        PHYSIOTHERAPIST

    </span>

    <h2>

        Almost Done

    </h2>

    <p>

        A few final questions before joining Rehabiphy.

    </p>

</div>

<div class="progress-wrapper">

    <div class="progress-bar">

        <div class="progress-fill"
             style="width:100%"></div>

    </div>

    <span>

        Step 4 of 4

    </span>

</div>

<form class="founding-form">

<div class="form-group">

<label>

Preferred Consultation Mode

</label>

<select
id="physioConsultationMode"
class="form-select">

<option value="">Select</option>

<option value="Clinic"
${physioData.consultationMode==="Clinic"?"selected":""}>

Clinic

</option>

<option value="Home Visit"
${physioData.consultationMode==="Home Visit"?"selected":""}>

Home Visit

</option>

<option value="Online"
${physioData.consultationMode==="Online"?"selected":""}>

Online

</option>

<option value="All"
${physioData.consultationMode==="All"?"selected":""}>

All

</option>

</select>

</div>


<div class="form-group">

<label>

Currently Practicing?

</label>

<select
id="physioPracticing"
class="form-select">

<option value="">Select</option>

<option value="Yes"
${physioData.currentlyPracticing==="Yes"?"selected":""}>

Yes

</option>

<option value="No"
${physioData.currentlyPracticing==="No"?"selected":""}>

No

</option>

</select>

</div>


<div class="form-group">

<label>

LinkedIn Profile (Optional)

</label>

<input

id="physioLinkedIn"

type="url"

placeholder="https://linkedin.com/in/..."

value="${physioData.linkedin}"

>

</div>


<div class="form-group">

<label>

Anything you'd like to share?

</label>

<textarea

id="physioNotes"

class="form-textarea"

placeholder="Tell us more...">${physioData.notes}</textarea>

</div>


<div class="form-actions">

<button

type="button"

class="form-btn secondary-btn"

onclick="previousPhysioStep()">

← Back

</button>

<button

type="button"

class="form-btn"

onclick="submitPhysioForm()">

Join Rehabiphy →

</button>

</div>

</form>

`;

    }

}


function openModal(type){

    currentForm = type;
    currentStep = 1;

    modal.classList.add("active");

    document.body.style.overflow="hidden";

    if(type==="founding"){

      renderFoundingForm();
    }

    else if(type==="physio"){

    currentPhysioStep = 1;

    renderPhysioForm();

}

}

function nextStep(){

    saveCurrentStep();

    currentStep++;

    renderFoundingForm();

}

function saveCurrentStep(){

    if(currentStep===1){

        foundingData.fullName =
            document.getElementById("fullName").value;

        foundingData.email =
            document.getElementById("email").value;

        foundingData.phone =
            document.getElementById("phone").value;

    }

    else if(currentStep===2){

        foundingData.age =
            document.getElementById("age").value;

        foundingData.gender =
            document.getElementById("gender").value;

        foundingData.height =
            document.getElementById("height").value;

        foundingData.weight =
            document.getElementById("weight").value;

    }

    else if(currentStep===3){

        foundingData.recoveryGoal =
            document.getElementById("recoveryGoal").value;

        foundingData.affectedArea =
            document.getElementById("affectedArea").value;

        foundingData.duration =
            document.getElementById("duration").value;

        foundingData.previousPhysio =
            document.getElementById("previousPhysio").value;

    }

    else if(currentStep===4){

        foundingData.source =
            document.getElementById("source").value;

        foundingData.notes =
            document.getElementById("notes").value;

    }

}

async function submitFoundingForm(){

    saveCurrentStep();

    try{

        const response = await fetch(WEB_APP_URL,{

            method:"POST",

            body: JSON.stringify({

    type:"founding",

    fullName:foundingData.fullName,

    email:foundingData.email,

    phone:foundingData.phone,

    age:foundingData.age,

    gender:foundingData.gender,

    height:foundingData.height,

    weight:foundingData.weight,

    goal:foundingData.recoveryGoal,

    area:foundingData.affectedArea,

    duration:foundingData.duration,

    previousPhysio:foundingData.previousPhysio,

    source:foundingData.source,

    notes:foundingData.notes

})

        });

        const result = await response.json();

        if(result.success){

            showSuccess();

        }

        else{

            alert("Something went wrong.");

        }

    }

    catch(error){

        console.error(error);

        alert("Unable to connect to server.");

    }

}

async function submitPhysioForm(){

    saveCurrentPhysioStep();

    try{

        await fetch(WEB_APP_URL,{

            method:"POST",

            mode:"no-cors",

            body:JSON.stringify({

                type:"physio",

                fullName:physioData.fullName,

                email:physioData.email,

                phone:physioData.phone,

                age:physioData.age,

                gender:physioData.gender,

                city:physioData.city,

                state:physioData.state,

                qualification:physioData.qualification,

                experience:physioData.experience,

                practiceType:physioData.practiceType,

                specialization:physioData.specialization,

                consultationMode:physioData.consultationMode,

                currentlyPracticing:physioData.currentlyPracticing,

                linkedin:physioData.linkedin,

                notes:physioData.notes

            })

        });

        showSuccess();

    }

    catch(error){

        console.error(error);

        alert("Unable to connect to server.");

    }

}

function previousStep(){

    if(currentStep > 1){

        currentStep--;

        renderFoundingForm();

    }

}

function nextPhysioStep(){

    saveCurrentPhysioStep();

    if(currentPhysioStep < 4){

        currentPhysioStep++;

        renderPhysioForm();

    }

}

function previousPhysioStep(){

    saveCurrentPhysioStep();

    if(currentPhysioStep > 1){

        currentPhysioStep--;

        renderPhysioForm();

    }

}

function saveCurrentPhysioStep(){

    if(currentPhysioStep === 1){

        physioData.fullName =
            document.getElementById("physioFullName").value;

        physioData.email =
            document.getElementById("physioEmail").value;

        physioData.phone =
            document.getElementById("physioPhone").value;

    }

    else if(currentPhysioStep === 2){

        physioData.age =
            document.getElementById("physioAge").value;

        physioData.gender =
            document.getElementById("physioGender").value;

        physioData.city =
            document.getElementById("physioCity").value;

        physioData.state =
            document.getElementById("physioState").value;

    }

    else if(currentPhysioStep === 3){

    physioData.qualification =
        document.getElementById("physioQualification").value;

    physioData.experience =
        document.getElementById("physioExperience").value;

    physioData.practiceType =
        document.getElementById("physioPracticeType").value;

    physioData.specialization =
        document.getElementById("physioSpecialization").value;

}
    else if(currentPhysioStep===4){

    physioData.consultationMode =
        document.getElementById("physioConsultationMode").value;

    physioData.currentlyPracticing =
        document.getElementById("physioPracticing").value;

    physioData.linkedin =
        document.getElementById("physioLinkedIn").value;

    physioData.notes =
        document.getElementById("physioNotes").value;

}

}

function showSuccess(){

    modalContent.innerHTML = `

    <div class="modal-placeholder">

        <h2>🎉 Welcome to Rehabiphy</h2>

        <p>

            Thank you for joining Rehabiphy.

            We'll contact you shortly.

        </p>

    </div>

    `;

}


function closePopup(){

    modal.classList.remove("active");

    document.body.style.overflow="";

}


closeModal.addEventListener("click",closePopup);


modal.addEventListener("click",(e)=>{

    if(e.target===modal){

        closePopup();

    }

});