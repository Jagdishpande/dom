const cl = console.log;

const todoForm = document.getElementById('todoForm');
const todoItemControl = document.getElementById('todoItemControl');
const todosContainer = document.getElementById('todosContainer');

let todosarry = [];
let arrtodo =[
    {
        todoItem : 'java',
        
    },
     {
        todoItem : 'angular',
        
    },
     {
        todoItem : 'sql',
        
    }
]

function createList(arr){
    let result = '';
    arr.forEach(ele => {
        result += `
                <li class="list-group-item mb-3 d-flex justify-content-between">
                    <strong>${ele.todoItem}</strong>
                    <div>
                     <button class="btn btn-sm btn-outline-info">edit</button>
                     <button class="btn btn-sm btn-outline-danger">Remove</button>
                    </div>
                </li>
        `
    });
    todosContainer.innerHTML=result
}
createList(arrtodo)


function onTodoAdd(eve){
    eve.preventDefault()
    let todoObj ={
        todoItem : todoItemControl.value
    }
    todoForm.reset()
    todosarry.push(todoObj)//create API success : create a new LI for new todoObj
   //createList(todosarry) ==> instead of creating all li, we have to create only one LI and add(append) it in UL
    let li = document.createElement('li');
    li.className = 'list-group-item d-flex justify-content-between'
    li.innerHTML = `<strong>${todoObj.todoItem}</strong>
                    <div>
                     <button class="btn btn-sm btn-outline-info">edit</button>
                     <button class="btn btn-sm btn-outline-danger">Remove</button>
                    </div>`
    todosContainer.append(li)
}



todoForm.addEventListener('submit', onTodoAdd)