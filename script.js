let taskData = {}


const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');
let dragElement = null;

if(localStorage.getItem("tasks")){
    const data = JSON.parse(localStorage.getItem("tasks"))

    for(const col in data){
        const column = document.querySelector(`#${col}`)
        data[ col ].forEach(task => {
            const div = document.createElement("div");
            div.classList.add("task")
            div.setAttribute("draggable","true")
            

            div.innerHTML=
            `<h2>${task.title}</h2>
            <p>${task.desc}</p>
            <button>Delete</button>
            `;
            column.appendChild(div)
            div.addEventListener("drag" , () => {
                dragElement = div;
            })
        })

    }
}

const tasks = document.querySelectorAll('.task');

tasks.forEach((task) => {
    task.addEventListener("drag", (e) => {
        dragElement = task;
    });
});

function addDragEventsOnColumn(column) {

    column.addEventListener("dragenter", (e) => {
        e.preventDefault();
        column.classList.add("hover-over");
    });

    column.addEventListener("dragleave", (e) => {
        if (!column.contains(e.relatedTarget)) {
            column.classList.remove("hover-over");
        }
    });

    column.addEventListener("dragover", (e) => {
        e.preventDefault();
    });

    column.addEventListener("drop", (e) => {
        e.preventDefault();
        column.appendChild(dragElement);
        column.classList.remove("hover-over");
        updateTaskCount();
    });
}

function updateTaskCount() {
    [todo, progress, done].forEach(col => {
        const tasks = col.querySelectorAll(".task");
        const count = col.querySelector(".right");

        taskData[col.id] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector("h2").innerText,
                desc: t.querySelector("p").innerText
            }
        });
        count.innerText = tasks.length;
    });
    localStorage.setItem("tasks",JSON.stringify(taskData));
}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);
updateTaskCount();

const toggleModalButton = document.querySelector('#toggle-modal');
const modal = document.querySelector(".modal");
const modalBg = document.querySelector("#backside");
const addTaskButton = document.querySelector('#add-new-task');

toggleModalButton.addEventListener("click", () => {
    console.log(toggleModalButton);
    modal.classList.add("active");
});

modalBg.addEventListener("click",() => {
    modal.classList.remove("active");
});

addTaskButton.addEventListener("click", () => {
    const taskTiltle = document.querySelector('#task-title').value
    const taskDesc = document.querySelector('#task-description').value

    const div = document.createElement("div")
    div.classList.add("task")
    div.setAttribute("draggable","true")

    div.innerHTML=
    `<h2>${taskTiltle}</h2>
    <p>${taskDesc}</p>
    <button>Delete</button>
    `
    todo.appendChild(div)

    div.addEventListener("drag" , (e) => {
        dragElement = div;
    })


    const deleteButton = div.querySelector("button");
    deleteButton.addEventListener("click" , () => {
        div.remove();
        updateTaskCount();
    })

    modal.classList.remove("active")
    updateTaskCount();

})



