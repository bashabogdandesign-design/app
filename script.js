// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    const checkboxes = document.querySelectorAll('.checkbox');
    const newCampaignBtn = document.getElementById('newCampaignBtn');
    const totalCount = checkboxes.length;

    // Загрузить сохраненное состояние
    loadChecklistState();

    // Обновить прогресс при загрузке
    updateProgress();

    // Добавить обработчики событий для всех чекбоксов
    checkboxes.forEach((checkbox, index) => {
        checkbox.addEventListener('change', function() {
            const checklistItem = this.closest('.checklist-item');

            if (this.checked) {
                checklistItem.classList.add('checked');
            } else {
                checklistItem.classList.remove('checked');
            }

            updateProgress();
            saveChecklistState();
        });
    });

    // Обработчик для кнопки "Новая кампания"
    newCampaignBtn.addEventListener('click', function() {
        if (confirm('Вы уверены, что хотите начать новую кампанию? Все текущие отметки будут сброшены.')) {
            resetChecklist();
        }
    });

    // Функция обновления прогресса
    function updateProgress() {
        const checkedCount = document.querySelectorAll('.checkbox:checked').length;
        const percentage = (checkedCount / totalCount) * 100;

        document.getElementById('completedCount').textContent = checkedCount;
        document.getElementById('totalCount').textContent = totalCount;
        document.getElementById('progressFill').style.width = percentage + '%';
    }

    // Функция сброса чек-листа
    function resetChecklist() {
        checkboxes.forEach(checkbox => {
            checkbox.checked = false;
            const checklistItem = checkbox.closest('.checklist-item');
            checklistItem.classList.remove('checked');
        });

        updateProgress();
        saveChecklistState();

        // Показать небольшую анимацию
        const container = document.querySelector('.container');
        container.style.transform = 'scale(0.98)';
        setTimeout(() => {
            container.style.transform = 'scale(1)';
        }, 200);
    }

    // Сохранить состояние в localStorage
    function saveChecklistState() {
        const state = [];
        checkboxes.forEach((checkbox, index) => {
            state.push(checkbox.checked);
        });
        localStorage.setItem('checklistState', JSON.stringify(state));
    }

    // Загрузить состояние из localStorage
    function loadChecklistState() {
        const savedState = localStorage.getItem('checklistState');
        if (savedState) {
            const state = JSON.parse(savedState);
            checkboxes.forEach((checkbox, index) => {
                if (state[index]) {
                    checkbox.checked = true;
                    const checklistItem = checkbox.closest('.checklist-item');
                    checklistItem.classList.add('checked');
                }
            });
        }
    }
});
