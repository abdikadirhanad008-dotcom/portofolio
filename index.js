// script.js

// Soo qaado walxaha (Elements) aan u baahanahay
const input = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Shaqada marka badhanka la gujiyo
addBtn.addEventListener('click', function() {
    const taskValue = input.value.trim();

    if (taskValue !== "") {
        // 1. Abuur liis cusub (li)
        const li = document.createElement('li');
        
        // 2. Ku dar nuxurka iyo badhanka tirtirka
        li.innerHTML = `
            <span>${taskValue}</span>
            <button class="delete-btn">Delete</button>
        `;

        // 3. Ku dar liiska weyn (ul)
        todoList.appendChild(li);

        // 4. Nadiifi meesha wax laga qoro
        input.value = "";

        // 5. Shaqada tirtirka (Delete)
        li.querySelector('.delete-btn').addEventListener('click', function() {
            li.remove();
        });

    } else {
        alert("Fadlan qor wax kuu qorsheysan!");
    }
});

// Sidoo kale inuu "Enter" ku shaqeeyo
input.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addBtn.click();
    }
});