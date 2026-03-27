const countText = document.getElementById('count');
const addBtn = document.getElementById('add-btn');
const resetBtn = document.getElementById('reset-btn');

let count = 0;

addBtn.addEventListener('click', function () {
    count++;
    countText.textContent = count + " Tasks Completed";
});

resetBtn.addEventListener('click', function () {
    count = 0;
    countText.textContent = "0 Tasks Completed";
});