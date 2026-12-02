var body = document.querySelector('body')
var menuTrigger = document.querySelector('#toggle-main-menu-mobile');
var menuContainer = document.querySelector('#main-menu-mobile');

menuTrigger.onclick = function() {
    menuContainer.classList.toggle('open');
    menuTrigger.classList.toggle('is-active')
    body.classList.toggle('lock-scroll')
}


// Dropdown in the desktop menu: opens on hover (CSS), keyboard focus (CSS)
// and with the arrow button (for touchscreens).
document.querySelectorAll('.main-menu .submenu-toggle').forEach(function (toggle) {
    var item = toggle.parentElement;
    function setOpen(open) {
        item.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', open);
    }
    toggle.addEventListener('click', function (event) {
        event.stopPropagation();
        setOpen(!item.classList.contains('open'));
    });
    document.addEventListener('click', function (event) {
        if (!item.contains(event.target)) setOpen(false);
    });
    item.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            setOpen(false);
            toggle.focus();
        }
    });
});
