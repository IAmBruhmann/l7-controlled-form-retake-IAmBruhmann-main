import axios from 'axios';

const TASK_PATTERN = /^[A-ZА-ЯЁ]/;
const DEADLINE_PATTERN = /^\d{2}\.\d{2}\.\d{4} \d{2}:\d{2}$/;

const isTaskValid = (value) => TASK_PATTERN.test(value);
const isDeadlineValid = (value) => DEADLINE_PATTERN.test(value);

const setInputValidationClass = (input, isValid) => {
  input.classList.remove('input-valid', 'input-invalid');
  input.classList.add(isValid ? 'input-valid' : 'input-invalid');
};

const setSubmitButtonAnimation = (button, isFormValid) => {
  if (isFormValid) {
    button.classList.add('bounce-animation');
  } else {
    button.classList.remove('bounce-animation');
  }
};

const showSuccessModal = () => {
  const modal = document.getElementById('successModal');
  const modalBackdrop = document.getElementById('modalBackdrop');

  modal.classList.add('show');
  modal.style.display = 'block';
  modalBackdrop.style.display = 'block';
};

const hideSuccessModal = () => {
  const modal = document.getElementById('successModal');
  const modalBackdrop = document.getElementById('modalBackdrop');

  modal.classList.remove('show');
  modal.style.display = 'none';
  modalBackdrop.style.display = 'none';
};

const FORM_HTML = `
<form>
    <div class="mb-3">
        <label for="task" class="form-label">Задача</label>
        <input autocomplete="off" type="text" name="task" class="form-control" id="task" placeholder="Введите задачу">
    </div>
    <div class="mb-3">
        <label for="deadline" class="form-label">Крайний срок</label>
        <input autocomplete="off" type="text" name="deadline" class="form-control" id="deadline" placeholder="Введите дату и время">
    </div>
    <button type="submit" class="btn btn-primary" id="submit-btn">Добавить задачу</button>
</form>
`;

export default () => {
  const container = document.querySelector('.container');
  const heading = container.querySelector('h2');

  heading.insertAdjacentHTML('afterend', FORM_HTML);

  const form = container.querySelector('form');
  const taskInput = form.querySelector('#task');
  const deadlineInput = form.querySelector('#deadline');
  const submitButton = form.querySelector('#submit-btn');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const task = taskInput.value;
    const deadline = deadlineInput.value;
    const taskValid = isTaskValid(task);
    const deadlineValid = isDeadlineValid(deadline);

    setInputValidationClass(taskInput, taskValid);
    setInputValidationClass(deadlineInput, deadlineValid);
    setSubmitButtonAnimation(submitButton, taskValid && deadlineValid);

    if (!taskValid || !deadlineValid) {
      return;
    }

    await axios.post('/tasks', { task, deadline });

    showSuccessModal();
    setTimeout(hideSuccessModal, 3000);
  });
};
