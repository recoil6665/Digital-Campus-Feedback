
const form = document.getElementById("feedbackForm");
const username = document.getElementById("username");
const email = document.getElementById("email");
const topic = document.getElementById("topic");
const message = document.getElementById("message");
const agreement = document.getElementById("agreement");
const result = document.getElementById("result");
const charCount = document.getElementById("charCount");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


// Функция отображения ошибки

function showError(input, errorId, text) {
    const errorElement = document.getElementById(errorId);

    input.classList.add("invalid");
    input.classList.remove("valid");

    input.setAttribute("aria-invalid", "true");

    errorElement.textContent = text;
}


// Функция удаления ошибки

function clearError(input, errorId) {
    const errorElement = document.getElementById(errorId);

    input.classList.remove("invalid");
    input.classList.add("valid");

    input.setAttribute("aria-invalid", "false");

    errorElement.textContent = "";
}


// Проверка имени

function validateName() {
    const value = username.value.trim();

    if (value.length < 2) {
        showError(
            username,
            "nameError",
            "Введите имя (минимум 2 символа)"
        );

        return false;
    }

    clearError(username, "nameError");
    return true;
}


// Проверка email

function validateEmail() {
    const value = email.value.trim();

    if (!emailPattern.test(value)) {
        showError(
            email,
            "emailError",
            "Введите корректный email"
        );

        return false;
    }

    clearError(email, "emailError");
    return true;
}


// Проверка темы обращения

function validateTopic() {
    if (topic.value === "") {
        showError(
            topic,
            "topicError",
            "Выберите тему обращения"
        );

        return false;
    }

    clearError(topic, "topicError");
    return true;
}


// Проверка сообщения

function validateMessage() {
    const text = message.value.trim();

    if (text.length < 20) {
        showError(
            message,
            "messageError",
            "Сообщение должно содержать минимум 20 символов"
        );

        return false;
    }

    if (text.length > 500) {
        showError(
            message,
            "messageError",
            "Сообщение не должно превышать 500 символов"
        );

        return false;
    }

    clearError(message, "messageError");
    return true;
}


// Проверка согласия

function validateAgreement() {
    const errorElement = document.getElementById("agreementError");

    if (!agreement.checked) {
        errorElement.textContent =
            "Необходимо согласие на обработку данных";

        return false;
    }

    errorElement.textContent = "";
    return true;
}


// Карточка успешной отправки

function showSuccess() {
    const nameValue = username.value.trim();
    const emailValue = email.value.trim();
    const topicText = topic.options[topic.selectedIndex].text;
    const messageValue = message.value.trim();

    const selectedContact = document.querySelector(
        'input[name="contact"]:checked'
    );

    const card = document.createElement("div");
    card.className = "success-card";

    const title = document.createElement("h2");
    title.textContent = "Обращение успешно подготовлено!";

    const nameLine = document.createElement("p");
    nameLine.textContent =
        `Спасибо, ${nameValue}! Ваша обратная связь очень важна для нас.`;

    const topicLine = document.createElement("p");
    topicLine.textContent = `Тема: ${topicText}`;

    const emailLine = document.createElement("p");
    emailLine.textContent = `Email: ${emailValue}`;

    const messageLine = document.createElement("p");
    messageLine.textContent = `Сообщение: ${messageValue}`;

    const contactLine = document.createElement("p");
    contactLine.textContent =
        `Способ связи: ${selectedContact.value}`;

    card.append(
        title,
        nameLine,
        topicLine,
        emailLine,
        messageLine,
        contactLine
    );

    result.replaceChildren(card);

    // Очистка формы

    form.reset();

    // Удаление подсветки полей

    [username, email, topic, message].forEach(function(input) {
        input.classList.remove("invalid", "valid");
        input.removeAttribute("aria-invalid");
    });

    // Очистка сообщений об ошибках

    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("topicError").textContent = "";
    document.getElementById("messageError").textContent = "";
    document.getElementById("agreementError").textContent = "";

    // Сброс счётчика

    charCount.textContent = "0";
    charCount.parentElement.classList.remove("warning");
}


// Счётчик символов

message.addEventListener("input", function() {
    const count = message.value.length;

    charCount.textContent = count;

    if (count > 450) {
        charCount.parentElement.classList.add("warning");
    } else {
        charCount.parentElement.classList.remove("warning");
    }
});


// Мгновенная проверка данных

username.addEventListener("input", validateName);

email.addEventListener("input", validateEmail);

message.addEventListener("input", validateMessage);

topic.addEventListener("change", validateTopic);

agreement.addEventListener("change", validateAgreement);


// Отправка формы

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isTopicValid = validateTopic();
    const isMessageValid = validateMessage();
    const isAgreementValid = validateAgreement();

    const isFormValid =
        isNameValid &&
        isEmailValid &&
        isTopicValid &&
        isMessageValid &&
        isAgreementValid;

    if (isFormValid) {
        showSuccess();
    } else {
        console.log("Форма содержит ошибки!");
    }
});
