document.addEventListener("DOMContentLoaded", function() {
    // Находим все элементы, которые должны быть диаграммами
    const charts = document.querySelectorAll('.pie-chart');

    charts.forEach(chart => {
        // Задаем цвета для статистики (зеленый - выигранные, красный - проигранные)
        const winColor = '#27ae60';
        const lossColor = '#c0392b';

        // Отрисовываем круговую диаграмму с помощью CSS conic-gradient
        chart.style.background = `conic-gradient(${winColor} 0% 85%, ${lossColor} 85% 100%)`;
    });
});