const questions = [
  {
    hint: "زبان نشانه‌گذاری که برای ساختاردهی صفحات وب استفاده می‌شود",
    answer: "HTML",
    score: 1,
  },
  {
    hint: "زبانی که برای استایل‌دهی به صفحات وب استفاده می‌شود",
    answer: "CSS",
    score: 0.75,
  },
  {
    hint: "زبانی که باعث زنده شدن صفحات وب می‌شود",
    answer: "JAVASCRIPT",
    score: 1.75,
  },
  {
    hint: "لایبرری محبوب جاوااسکریپت برای ساخت رابط کاربری",
    answer: "REACT",
    score: 1.5,
  },
  {
    hint: "ابزاری برای مدیریت و نسخه‌بندی کدها",
    answer: "GIT",
    score: 0.5,
  },
  {
    hint: "زبان برنامه‌نویسی تایپ‌محور که روی جاوااسکریپت ساخته شده است",
    answer: "TYPESCRIPT",
    score: 1.25,
  },
  {
    hint: "سیستمی که برای طراحی ریسپانسیو استفاده می‌شود",
    answer: "BOOTSTRAP",
    score: 1,
  },
  {
    hint: "فرمت محبوب برای تصاویر وکتوری در وب",
    answer: "SVG",
    score: 0.75,
  },
  {
    hint: "ابزاری برای بسته‌بندی ماژول‌های جاوااسکریپت",
    answer: "WEBPACK",
    score: 1,
  },
  {
    hint: "سرویسی برای میزبانی کد و همکاری تیمی",
    answer: "GITHUB",
    score: 0.5,
  },
];

const $ = document;

const inputsContainer = $.querySelector(".inputs");
const hintWordElem = $.querySelector(".hint-word");
const userWrittedElem = $.querySelector(".user-writted");
const continueBtn = $.querySelector(".continue");
let inputs;
const toast = $.querySelector(".toast");
const toastProcess = $.querySelector(".process");
const toastIcon = $.querySelector(".toast-icon");
const toastMessageElem = $.querySelector(".toast-message");
const scoreElem = $.querySelector(".score");
const guessCountElem = $.querySelector(".guess-count");
const modal = $.querySelector(".modal-screen");
const modalIcon = $.querySelector(".modal-icon");
const modalMessage = $.querySelector(".modal-content");
const tryAgainBtn = $.querySelector("#try-again");
const resetBtn = $.querySelector(".reset");

let currQsIndex = 0;
let currQs;
let userEnteredWord = "";
let remainGusses = 3;
let score = 0;

const inputFocusHandler = (e, index, input) => {
  if (e.key != "Backspace" && e.key != "Tab" && e.key != "Enter") {
    index < inputs.length - 1 && inputs[index + 1].focus();

    if (userEnteredWord.length < currQs.answer.length) {
      userEnteredWord += input.value;
      userWrittedElem.textContent = userEnteredWord;
    }
  } else if (e.key == "Backspace") {
    index != 0 ? inputs[index - 1].focus() : null;

    userEnteredWord = inputs.map((i) => i.value).join("");
    userWrittedElem.textContent = userEnteredWord;
  }
};

const renderQs = () => {
  currQs = questions[currQsIndex];

  for (let i = 1; i <= currQs.answer.length; i++) {
    inputsContainer.insertAdjacentHTML(
      "beforeend",
      `
        <input type="text" maxlength="1">
      `
    );
  }

  inputs = Array.from(inputsContainer.querySelectorAll("input"));

  inputs.forEach((input, index) => {
    input.addEventListener("keyup", (e) => {
      inputFocusHandler(e, index, input);
    });
  });

  hintWordElem.textContent = currQs.hint;
};

const showToast = (toastMessage, condition, onFinish) => {
  if (condition == "success") {
    toastIcon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
  } else {
    toastIcon.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i>';
  }
  toastMessageElem.textContent = toastMessage;
  toast.className = `toast ${condition}`;

  let progressSteps = 0;

  const progressInterval = setInterval(() => {
    progressSteps++;
    toastProcess.style.width = `${progressSteps}%`;

    if (progressSteps > 100) {
      toastProcess.style.width = "0%";
      toast.className = "toast hidden";

      if (condition == "success") {
        addScore();
        clearInputs();
        goToNextQs();
        renderQs();
      }
      clearInterval(progressInterval);

      if (onFinish) onFinish();
      userWrittedElem.textContent = "";
    }
  }, 30);
};

const addScore = () => {
  score += currQs.score;
  scoreElem.textContent = score;
};

const showModal = (message, condition) => {
  modal.classList.remove("hidden");

  condition == "success"
    ? (modalIcon.innerHTML = '<i class="fa-solid fa-circle-check"></i>')
    : (modalIcon.innerHTML = '<i class="fa-solid fa-circle-exclamation"></i>');

  modalMessage.textContent = message;
};

const hideModal = () => {
  modal.classList.add("hidden");
};

const disableContinueBtn = () => {
  continueBtn.classList.add("disabled");
};

const enableContinueBtn = () => {
  continueBtn.classList.remove("disabled");
};

const decreaseGuesses = () => {
  remainGusses--;
  guessCountElem.textContent = remainGusses;
  remainGusses === 0
    ? showModal("تعداد تلاش های نا موفق شما از حد مجاز عبور کرد!", "fail")
    : null;
};

const goToNextQs = () => {
  currQsIndex++;
  if (currQsIndex >= questions.length) {
    showModal("تبریک! شما برنده شدید", "success");
    disableContinueBtn();
    return;
  }

  currQs = questions[currQsIndex];
  userEnteredWord = "";
};

const clearInputs = () => {
  inputsContainer.innerHTML = "";
};

const clearInputsValue = () => {
  inputs.forEach((input) => {
    input.value = "";
  });
  inputs[0].focus();
  userWrittedElem.textContent = "";
};

const checkUserAnswer = () => {
  if (userEnteredWord.toUpperCase() == currQs.answer) {
    disableContinueBtn();
    showToast("جواب شما درست میباشد", "success", () => {
      enableContinueBtn();
    });
  } else {
    showToast("جواب اشتباه بود", "error");
    decreaseGuesses();
    clearInputsValue();
  }
};

const validateInputs = () => {
  const ifAnyInputIsEmpty = inputs.some((input) => input.value.trim() === "");

  if (ifAnyInputIsEmpty) {
    showToast("لطفا جواب را کامل بنویسید", "error");
    return;
  } else {
    userEnteredWord = "";
    inputs.forEach((input) => {
      userEnteredWord += input.value;
    });

    checkUserAnswer();
  }
};

const resetGame = () => {
  currQsIndex = 0;
  currQs = questions[currQsIndex];
  score = 0;
  remainGusses = 3;
  guessCountElem.textContent = remainGusses;
  userEnteredWord = "";
  userWrittedElem.textContent = "";
  clearInputs();
  renderQs();
  hideModal();
};

window.addEventListener("load", renderQs);
continueBtn.addEventListener("click", validateInputs);
document.addEventListener("keydown", (e) => {
  if (e.key === "Enter" && !continueBtn.classList.contains("disabled")) {
    validateInputs();
  }
});

tryAgainBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
