document.write(
    '<div class="menu-sticky">' +
        '<h3 id="site-menu-title">Меню</h3>' +
        '<ul id="site-menu">' +
            '<li><a href="index.html">Главная</a></li>' +
            '<li><a href="Anketa.html">Анкета</a></li>' +
            '<li><a href="Tables.html">Таблицы</a></li>' +
            '<li><a href="Упражнение 15.html">Карта</a></li>' +
            '<li><a href="Ex15.html">Форма заполнения данных</a></li>' +
            '<li><a href="Cars.html">Машины</a></li>' +
            '<li><a href="Table.html">Сине-голубая таблица</a></li>' +
            '<li><a href="16.11.html">Состав персонального компьютера</a></li>' +
            '<li><a href="Светофор.html">Светофор</a></li>' +
            '<li><a href="Forma.html">Форма "Заказ"</a></li>' +
            '<li><a href="Test.html">Форма c вопросами</a></li>' +
            '<li><a href="СлайдШоу.html">Слайд-шоу</a></li>' +
            '<li><a href="Форма с валидацией.html">Форма с валидацией (18 билет)</a></li>' +
            '<li><a href="Веб-сайт.html">Веб-сайт смена темы (17 билет)</a></li>' +
            '<li><a href="Ромбики.html">Ромбики</a></li>' +
        '</ul>' +
    '</div>'
);

(function () {
    var currentFile = decodeURIComponent(window.location.pathname.split('/').pop() || 'index.html');
    var links = document.querySelectorAll('#site-menu a');
    for (var i = 0; i < links.length; i++) {
        if (links[i].getAttribute('href') === currentFile) {
            links[i].classList.add('active');
        }
    }
})();
