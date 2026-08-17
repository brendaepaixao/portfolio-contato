const form = document.querySelector("#contact-form");

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const subjectInput = document.querySelector("#subject");
const messageInput = document.querySelector("#message");

const feedback = document.querySelector("#form-feedback");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const phoneError = document.querySelector("#phone-error");
const subjectError = document.querySelector("#subject-error");
const messageError = document.querySelector("#message-error");

// Máscara do telefone
phoneInput.addEventListener("input", function () {
    let phoneValue = phoneInput.value.replace(/\D/g, "");

    if (phoneValue.length > 11) {
        phoneValue = phoneValue.slice(0, 11);
    }

    if (phoneValue.length > 6) {
        phoneInput.value =
            `(${phoneValue.slice(0, 2)}) ${phoneValue.slice(2, 7)}-${phoneValue.slice(7)}`;
    } else if (phoneValue.length > 2) {
        phoneInput.value =
            `(${phoneValue.slice(0, 2)}) ${phoneValue.slice(2)}`;
    } else {
        phoneInput.value = phoneValue;
    }
});

// Envio do formulário
form.addEventListener("submit", function (event) {
    event.preventDefault();

    feedback.textContent = "";
    feedback.className = "";

    let isValid = true;

    // Nome
    if (nameInput.value.trim() === "") {
        nameInput.classList.add("is-invalid");
        nameError.textContent = "O nome é obrigatório.";
        isValid = false;
    } else if (nameInput.value.trim().length < 3) {
        nameInput.classList.add("is-invalid");
        nameError.textContent =
            "O nome deve ter pelo menos 3 caracteres.";
        isValid = false;
    } else {
        nameInput.classList.remove("is-invalid");
        nameInput.classList.add("is-valid");
        nameError.textContent = "";
    }

    // E-mail
    if (emailInput.value.trim() === "") {
        emailInput.classList.add("is-invalid");
        emailError.textContent = "O e-mail é obrigatório.";
        isValid = false;
    } else if (!emailInput.validity.valid) {
        emailInput.classList.add("is-invalid");
        emailError.textContent = "Digite um e-mail válido.";
        isValid = false;
    } else {
        emailInput.classList.remove("is-invalid");
        emailInput.classList.add("is-valid");
        emailError.textContent = "";
    }

    // Telefone
    const phoneValue = phoneInput.value.replace(/\D/g, "");

    if (phoneValue.length !== 11) {
        phoneInput.classList.add("is-invalid");
        phoneError.textContent =
            "Digite um telefone válido com DDD (11 dígitos).";
        isValid = false;
    } else {
        phoneInput.classList.remove("is-invalid");
        phoneInput.classList.add("is-valid");
        phoneError.textContent = "";
    }

    // Assunto
    if (subjectInput.value.trim() === "") {
        subjectInput.classList.add("is-invalid");
        subjectError.textContent = "O assunto é obrigatório.";
        isValid = false;
    } else if (subjectInput.value.trim().length < 3) {
        subjectInput.classList.add("is-invalid");
        subjectError.textContent =
            "O assunto deve ter pelo menos 3 caracteres.";
        isValid = false;
    } else {
        subjectInput.classList.remove("is-invalid");
        subjectInput.classList.add("is-valid");
        subjectError.textContent = "";
    }

    // Mensagem
    if (messageInput.value.trim() === "") {
        messageInput.classList.add("is-invalid");
        messageError.textContent = "A mensagem é obrigatória.";
        isValid = false;
    } else if (messageInput.value.trim().length < 10) {
        messageInput.classList.add("is-invalid");
        messageError.textContent =
            "A mensagem deve ter pelo menos 10 caracteres.";
        isValid = false;
    } else {
        messageInput.classList.remove("is-invalid");
        messageInput.classList.add("is-valid");
        messageError.textContent = "";
    }

    // Se tudo estiver correto
    if (isValid) {
        feedback.textContent = "Mensagem enviada com sucesso!";
        feedback.className = "alert alert-success mt-3";

        form.reset();

        nameInput.classList.remove("is-valid");
        emailInput.classList.remove("is-valid");
        phoneInput.classList.remove("is-valid");
        subjectInput.classList.remove("is-valid");
        messageInput.classList.remove("is-valid");
    }
});