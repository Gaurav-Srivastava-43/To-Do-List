document.addEventListener("DOMContentLoaded", () => {
    let taskInput = document.getElementById("task-input");
    let addTaskBtn = document.getElementById("add-task-btn");
    let todoList = document.getElementById("task-list");//unordered list of tasks
    let listItems = document.getElementsByClassName("list-item");
    console.log(listItems);

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    //console.log(tasks)

    tasks.forEach((task)=>{renderTask(task)});

    //adding new task
    addTaskBtn.addEventListener("click",()=>{
        let taskText = taskInput.value.trim();
        if (taskText==="") {return;}

        let newTask = {
            id: Date.now(),
            text: taskText,
            completed: false
        };

        tasks.push(newTask);
        renderTask(newTask);
        saveTasks();
        taskInput.value = "";
        //console.log(tasks);
    });

    //Rendering task elements on display
    //<i class="fa-solid fa-check"></i>
    function renderTask(task) {
        console.log(task);
        let newTaskElement = document.createElement("li");
        newTaskElement.setAttribute("id",task.id);
        newTaskElement.setAttribute("class", "list-item w-full flex justify-center items-center mt-5");
        newTaskElement.innerHTML = 
        `<div class="bg-violet-600 rounded-2xl p-2 mx-1 w-9/12 flex shadow-2xl transition-all delay-100 hover:scale-105">
            <div class="h-7 w-7 rounded-full bg-gray-700 self-center flex justify-center items-center">
                ${task.completed? '<i class="fa-solid fa-check" style="color:lime;"></i>' : '<i></i>'}
            </div>
            <div id="task-text" class="text-white w-10/12 wrap-break-word ml-3 ${task.completed? 'line-through italic':''}">${task.text}</div>
        </div>
        <button id="Edit-btn" class="self-center bg-green-600 text-white m-2 h-11 p-2 w-20 rounded-2xl shadow-2xl mx-1 hover:bg-green-400">Edit</button>   
        <button id="Delete-btn" class="self-center bg-pink-600 text-white m-2 h-11 p-2 w-20 rounded-2xl shadow-2xl mx-1 hover:bg-pink-400">Delete</button>`;
        todoList.append(newTaskElement);

        newTaskElement.addEventListener("click",(e)=>{
            if(e.target.tagName==="BUTTON") return;
            //task completion & incompletion
            task.completed = !task.completed;
            //accessing task text to line through it when it is completed
            newTaskElement.getElementsByTagName("div")[2].classList.toggle("line-through");
            newTaskElement.getElementsByTagName("div")[2].classList.toggle("italic");
            //updating the frame according to the completion status of task
            let iframe = newTaskElement.getElementsByTagName("i")[0];
            if (task.completed){
                iframe.setAttribute("class","fa-solid fa-check");
                iframe.setAttribute("style","color:lime;");}
            else
                iframe.setAttribute("class","");
            saveTasks();
        });
        newTaskElement.querySelector("#Delete-btn").addEventListener("click",(e)=>{
            e.stopPropagation();
            tasks = tasks.filter((taskTemp)=>taskTemp.id!==task.id);
            newTaskElement.remove();
            saveTasks();
            //location.reload();
        });
        var editBtnClickCnt = 0;
        newTaskElement.querySelector("#Edit-btn").addEventListener("click",(e)=>{
            e.stopPropagation();
            let taskTextDiv = newTaskElement.getElementsByTagName("div")[2];
            if (editBtnClickCnt === 0) {
                taskTextDiv.setAttribute("contenteditable","true");
                editBtnClickCnt+=1;
                e.target.innerText = "Set";
            }
            else if (editBtnClickCnt === 1){
                taskTextDiv.setAttribute("contenteditable","false");
                editBtnClickCnt-=1;
                let newTaskText = taskTextDiv.innerText;
                task.text = newTaskText;  
                e.target.innerText = "Edit";
            }
            saveTasks();
            //location.reload();
        });
    }
    // Storing data at Local Storage
    function saveTasks(){
    localStorage.setItem("tasks",JSON.stringify(tasks));
    }
});