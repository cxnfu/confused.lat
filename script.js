document.addEventListener('DOMContentLoaded', function () {


  var $navbarBurgers = Array.prototype.slice.call(document.querySelectorAll('.navbar-burger'), 0);


  if ($navbarBurgers.length > 0) {


    $navbarBurgers.forEach(function ($el) {
      $el.addEventListener('click', function () {


        var target = $el.dataset.target;
        var $target = document.getElementById(target);


        $el.classList.toggle('is-active');
        $target.classList.toggle('is-active');

      });
    });
  }

});

document.querySelectorAll('.navbar-link').forEach(function(navbarLink){
  navbarLink.addEventListener('click', function(){
    navbarLink.nextElementSibling.classList.toggle('is-hidden-mobile');
  })
});

// Vanilla JS: la página de raíz NO carga jQuery.
// (El bloque anterior usaba $(...) y lanzaba ReferenceError en consola.)
document.querySelectorAll('.navbar-item').forEach(function (item) {
    item.addEventListener('click', function () {
        var li = item.closest('li');
        if (li && li.classList.contains('active')) {
            li.style.backgroundColor = '#1A1C23';
        }
    });
});
