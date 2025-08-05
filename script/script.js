const getName = document.querySelector('.name');
const getDate = document.querySelector('.date');
const getLevel = document.querySelector('.level');
const getDesc = document.querySelector('.desc');

const btnSubmit = document.querySelector('.submit');
const boxList = document.querySelector('.box-list');

function addItemList(event) {
    event.preventDefault(); // Evita que o formulário recarregue a página ao enviar

    // Recupera a lista de tarefas do localStorage (armazenamento local do navegador)
    // Se não existir, cria um array vazio
    let tasksList = JSON.parse(localStorage.getItem('tasks')) || [];

    // Cria um objeto com os dados da nova tarefa, obtidos dos inputs
    const newTask = {
        nome: getName.value,     
        data: getDate.value,      
        nivel: getLevel.value,    
        descricao: getDesc.value,
    };

    // Adiciona a nova tarefa ao array de tarefas
    tasksList.push(newTask);

    // Salva o array atualizado de tarefas no localStorage como string JSON
    localStorage.setItem('tasks', JSON.stringify(tasksList));

    // Chama a função para exibir a tarefa recém adicionada na tela
    // Passa a tarefa e o índice dela (última posição do array)
    renderTask(newTask, tasksList.length - 1);

    // Limpa os campos do formulário para nova entrada
    getName.value = '';
    getDate.value = '';
    getLevel.value = '';
    getDesc.value = '';
}


// Função para exibir uma tarefa no HTML
// Recebe o objeto task e seu índice na lista
function renderTask(task, index) {
    // Adiciona o bloco HTML da tarefa dentro do container boxList
    // Usa template string para inserir os dados da tarefa
    boxList.innerHTML += `
        <div class="task-card bg-white p-4 rounded-md shadow-md border border-gray-300 flex flex-col gap-2 mb-2">
            <div class="flex justify-between items-start">
                <h2 class="text-lg font-semibold text-gray-800">${task.nome}</h2>
                <span class="text-sm text-gray-500">${task.data}</span>
            </div>
            <p class="text-sm text-gray-700 leading-relaxed">
                ${task.descricao}
            </p>
            <div class="flex justify-between items-start">
                <p class="text-sm text-white bg-gray-300 p-1 rounded-sm">Nível: ${task.nivel}</p>
                <!-- Botão para remover a tarefa, chama removeItemList com o índice -->
                <button onclick="removeItemList(${index})" class="bg-red-600 pt-1 pb-1 pl-2 pr-2 rounded-sm hover:bg-red-800 transition">
                    <i class="ri-delete-bin-7-fill text-white"></i>
                </button>
            </div>
        </div>
    `;
}


// Função para renderizar todas as tarefas armazenadas
function renderTasks() {
    boxList.innerHTML = ''; // Limpa o conteúdo atual da lista no HTML

    // Recupera a lista de tarefas do localStorage
    const tasksList = JSON.parse(localStorage.getItem('tasks')) || [];

    // Para cada tarefa no array, chama renderTask para mostrar na tela
    tasksList.forEach((task, index) => {
        renderTask(task, index);
    });
}


// Função para remover uma tarefa da lista, recebe o índice da tarefa a remover
function removeItemList(index) {

    // Recupera a lista de tarefas do localStorage
    let tasksList = JSON.parse(localStorage.getItem('tasks')) || [];

    // Remove do array a tarefa na posição informada (índice)
    tasksList.splice(index, 1);

    // Atualiza o localStorage com a lista de tarefas já removida
    localStorage.setItem('tasks', JSON.stringify(tasksList));

    // Atualiza a lista exibida chamando a função que redesenha tudo
    renderTasks();
}

// Ao carregar a página, pega as tarefas salvas no localStorage
const itemsList = JSON.parse(localStorage.getItem('tasks')) || [];

// Para cada tarefa salva, chama renderTask para exibir na tela
itemsList.forEach((task, index) => {
    renderTask(task, index);
});

// Adiciona o evento de clique no botão para chamar a função que adiciona tarefa
btnSubmit.addEventListener('click', addItemList);
