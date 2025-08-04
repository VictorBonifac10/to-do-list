const getName = document.querySelector('.name')
const getDate = document.querySelector('.date')
const getLevel = document.querySelector('.level')
const getDesc = document.querySelector('.desc')

const btnSubmit = document.querySelector('.submit')

const boxList = document.querySelector('.box-list')

btnSubmit.addEventListener('click', () => { //funcao

    let tasksList = JSON.parse(localStorage.getItem('tasks')) || [] //Cria uma array com as tarefas já salvas/vazio

    const newTask = { // Array com as informações do formulario
        nome: getName.value,
        data: getDate.value,
        nivel: getLevel.value,
        descricao: getDesc.value
    };

    tasksList.push(newTask) //Empurra as informações para a var tasksList
    localStorage.setItem('tasks', JSON.stringify(tasksList));

    tasksList.forEach(element => {

    //codigo
        
    });

})
