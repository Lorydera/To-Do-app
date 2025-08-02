
// ///function declaration
// // function greeting() {
// //     console.log('Good morning class')
// // }

// ///function expression

// const greet = function() {
//     console.log('Good afternoon, Allen')
// }


// function greeting(name) {
//     console.log(`Good morning everyone, my name is ${name}`)
// }

// // const calcAge = (name, yearOfBirth) => {
// //     console.log(`Good morning everyone, my name is ${name} and i am ${2025 - yearOfBirth} years old`)
// // }


// // calcAge('Allen', 1998)
// // calcAge('comfort', 2002)
// // calcAge('Akin', 2000)
// // calcAge('Godfrey', 2001)

// // const calcAge = function (birthYear) {
// //     return 2025 - birthYear
// // }


// // const yearsUntilRetirement = function(birthYear, firstName)   {
// //     const age = calcAge(birthYear)
// //     const retirement = 65 - age


// //     if(retirement > 0) {
// //         console.log(`${firstName} retires in ${retirement}`)
// //     } else {
// //         console.log(`${firstName} has already retired`)
// //     }
// // }


// // console.log(yearsUntilRetirement(1998, 'Allen'))

// /////Array
// const friend1 = 'James'
// const friend2 = 'Margret'
// const friend3 = 'comfort'

// console.log(friend1, friend2, friend3)


// // console.log(friends[2])


// ////Basic Array methods
// const friends = ['James', 'Margret', 'Comfort', 'Hammed']
//  friends.push('Daniel') ///Add to the end
// // const newFriends = friends.unshift('Daniel') /// Add to the beginning

////DOM ELEMENTS SELECTION
const taskInput = document.getElementById('task-input')
const addBtn = document.getElementById('add-btn')
const taskList = document.getElementById('task-list')
const emptyState = document.getElementById('empty-state')
const totalTaskElement = document.getElementById('total-tasks')
const completedTask = document.getElementById('completed-tasks')
const pendingTask = document.getElementById('pending-tasks')
const filterButtons = document.querySelectorAll('.filter-btn')


////TASK DATA  STORAGE
let tasks = []
let taskIdCounter = 1
let currentFilter = 'all'
let editingTaskId = null


///CLICK EVENT ON BUTTON

taskInput.addEventListener('keypress', function(e) {
    if(e.key === 'Enter') {
            addTask()
        }
        
})


////iNPUT VALIDATION
taskInput.addEventListener('input', function() {
    const isEmpty = this.value.trim() === "";
    addBtn.disabled = isEmpty;
});


////FILTERING BUTTON AND REMOVING/ADDING ACTIVE STATE
filterButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        filterButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active')
        currentFilter = this.dataset.filter;
        renderTask()
    })
})



///Adding Task 
const addTask = () => {
    const taskText = taskInput.value.trim();


    if(taskText === '') {
        alert('Please enter task');
        return
    };


    ////create task object
    const task = {
        id: taskIdCounter++,
        text: taskText,
        completed: false,
        createdAt: new Date()
    }

    ////Updating the Array with new task
    tasks.push(task)

    ///Clear input
    taskInput.value = "";
    addBtn.disabled = true

    ///update ui

    renderTask()
    updateStats()

}


const toggleTask = (taskId) => {
    const task = tasks.find(task => task.id === taskId)

    if(task) {
        task.completed = !task.completed;
        renderTask()
        updateStats()
    }
}


const deleteTask =(taskId) => {
    if(confirm('Are you sure you want to delete this task?')) {
        tasks = tasks.filter(task => task.id !== taskId);
        renderTask()
        updateStats()
    }
} 

const editTask = (taskId) => {
    if (editingTaskId) {
        cancelEdit()
    }

    const task = tasks.find(task => task.id === taskId)

    if(task) {
        editingTaskId = taskId

        const taskElement = document.querySelector(`[data-task-id="${taskId}"]`)
        const taskTextSpan = taskElement.querySelector('.task-text')
        const editBtn = taskElement.querySelector('.edit-btn')
        const deleteBtn = taskElement.querySelector('.delete-btn')
        
        const editInput = document.createElement('input')
        editInput.type = 'text'
        editInput.value = task.text
        editInput.className = 'edit-input'
        editInput.style.cssText = 'border: 2px solid #007bff; padding: 6px; border-radius: 0.5rem; flex-grow: 2; width:100px; height:40px; margin-right: 10px;'

         taskTextSpan.replaceWith(editInput)
        editInput.focus()
        editInput.select()

        editBtn.innerHTML = 'Save'
        editBtn.onclick = () => saveEdit(taskId)
        editBtn.style.backgroundColor = '#28a745'

         deleteBtn.innerHTML = 'Cancel'
        deleteBtn.onclick = () => cancelEdit()
        deleteBtn.style.backgroundColor = '#6c757d'

          editInput.addEventListener('keypress', function(e) {
            if(e.key === 'Enter') {
                saveEdit(taskId)
            } 
        })

        editInput.addEventListener('keydown', function(e) {
            if(e.key === 'escape') {
                cancelEdit()
            }
        })
    }
}

const saveEdit = (taskId) => {

    const taskElement = document.querySelector(`[data-task-id="${taskId}"]`)
    const editInput = taskElement.querySelector('.edit-input')
    const newText = editInput.value.trim()

    if(newText === '') {
        alert('Please enter task text')
        editInput.focus()
        return
    }


    const task = tasks.find(task => task.id === taskId)
    if(task) {
        task.text = newText
    }

    editingTaskId = null
    renderTask()
    updateStats()
}


const cancelEdit = () => {
    editingTaskId = null
    renderTask()
}


const renderTask = () => {
    taskList.innerHTML = '';

    let filteredTask = tasks;

    if(currentFilter === 'completed') {
        filteredTask = tasks.filter(task => task.completed)
    } else if (currentFilter === 'pending') {
        filteredTask = tasks.filter(t => !t.completed)
    }


    if(filteredTask.length === 0) {
        emptyState.style.display = 'block'
        return
    } else {
        emptyState.style.display = 'none'
    }

     filteredTask.forEach(task => {
        const taskElement = createTask(task);
        taskList.appendChild(taskElement);
    });
}


const createTask = (task) => {
    const li = document.createElement('li')

    li.className = `task-item ${task.completed ? 'completed' : ''}`
    li.setAttribute('data-task-id', task.id);

     const isEditing = editingTaskId === task.id


    li.innerHTML = `
        <div class="task-content">
            <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : '' }
                onchange="toggleTask(${task.id})">

            <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>

            <div class="task-buttons">
            <button class="btn edit-btn" onclick="editTask(${task.id})" title="Edit task">
            Edit
            </button>

            <button class="btn delete-btn" onclick="deleteTask(${task.id})">
                Delete
            </button>
        </div>
        </div>
    
    `;

    return li
}

const updateStats = () => {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;
    
    if(totalTaskElement) totalTaskElement.textContent = total;
    if(completedTask) completedTask.textContent = completed;
    if(pendingTask) pendingTask.textContent = pending;
}

addBtn.addEventListener('click', addTask);


const init = () => {
    addBtn.disabled = true;
    renderTask()
    updateStats()
}

init()





