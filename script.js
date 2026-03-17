const input = document.getElementById('inpt');
const button = document.getElementById('btn');
const list = document.getElementById('list-item');
const emptyImag = document.getElementById('emptyImg');
const number = document.getElementById('number');
const progressBar = document.getElementById('progress')
// Display image 
const displayImg = () => {
    emptyImag.style.display = list.children.length === 0 ? 'block' : 'none'
}

// Local storage in Browser
const saveInLocalStorage = () => {
  const tasks = Array.from(list.querySelectorAll('li')).map(li => ({
    text: li.querySelector('span').textContent,
    completed: li.querySelector('.check').checked
  }))
  localStorage.setItem('tasks', JSON.stringify(tasks))
}

const loadTasksFromLocalStorage = () => {
  const saveTask = JSON.parse(localStorage.getItem('tasks')) || []
  saveTask.forEach( ({text, completed}) => addTask(text, completed, false))
  displayImg();
  updateProgress();
}

// Update Progress bar 

const updateProgress = (cheackCompletion = true) => {
    const totalTasks = list.children.length;
    const completeTask = list.querySelectorAll('.check:checked').length;
    console.log(`${totalTasks} : ${completeTask}`)
    progressBar.style.width = totalTasks ? `${(completeTask / totalTasks) * 100}%` : '0%';

    number.textContent = `${completeTask} / ${totalTasks}`;

    if(cheackCompletion && totalTasks > 0 && totalTasks === completeTask) {
        TriConfetti();
    }
}

// Add li 
const addTask = (text, completed=false, cheackCompletion = true) => {
    let val = text || input.value.trim()

    if (val === "") return;

    // Li created

    const li = document.createElement('li')
    li.innerHTML = `<input type="checkbox" class="check" ${completed ?'checked': ''}><span>${val}</span>
    <div class="task-button">
        <button class="edit-btn"><i class="fa-solid fa-pen"></i></button>
        <button class="delete-btn"><i class="fa-solid fa-trash"></i></button>
    </div>
    `
    const editBtn = li.querySelector('.edit-btn')
    const checkbox = li.querySelector('.check')

    if(completed) {
        li.classList.add('completed');
        editBtn.disabled = true;
        editBtn.style.opacity = '0.3';
        editBtn.style.pointerEvents = 'none'
    }

    // Delete BUTTON
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
        displayImg();
        updateProgress();
        saveInLocalStorage();
    })


    // Check Checkbox
    checkbox.addEventListener('change', () => {
        const isChecked = checkbox.checked;
        li.classList.toggle('completed', isChecked);
        editBtn.disabled = isChecked;
        editBtn.style.opacity = isChecked ? '0.5' : '1';
        editBtn.style.pointerEvents = isChecked ? 'none' : 'auto';
        updateProgress();
        saveInLocalStorage();
    })

    // Edit BUTTON
    editBtn.addEventListener('click', () => {
        if (!checkbox.checked) {
            input.value = li.querySelector('span').textContent;
            li.remove();
            displayImg();
            updateProgress();
            saveInLocalStorage();
        }
    })
    list.appendChild(li);
    input.value = ""
    displayImg();
    updateProgress(cheackCompletion);
    saveInLocalStorage();
}

button.addEventListener('click', () => addTask());

input.addEventListener('keydown', (e) => {
    if (e.key == 'Enter') {
        e.preventDefault();
        addTask();
    }
})

loadTasksFromLocalStorage();
const TriConfetti = () => {
   const count = 200,
  defaults = {
    origin: { y: 0.7 },
  };

function fire(particleRatio, opts) {
  confetti(
    Object.assign({}, defaults, opts, {
      particleCount: Math.floor(count * particleRatio),
    })
  );
}

fire(0.25, {
  spread: 26,
  startVelocity: 55,
});

fire(0.2, {
  spread: 60,
});

fire(0.35, {
  spread: 100,
  decay: 0.91,
  scalar: 0.8,
});

fire(0.1, {
  spread: 120,
  startVelocity: 25,
  decay: 0.92,
  scalar: 1.2,
});

fire(0.1, {
  spread: 120,
  startVelocity: 45,
});
}

