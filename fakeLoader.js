/* fakeLoader (vanilla JS, tanpa jQuery) - spinner loading sederhana */
(function () {
  var spinners = {
    spinner1: '<div class="fl fl-spinner spinner1"><div class="double-bounce1"></div><div class="double-bounce2"></div></div>',
    spinner2: '<div class="fl fl-spinner spinner2"><div class="spinner-container container1"><div class="circle1"></div><div class="circle2"></div><div class="circle3"></div><div class="circle4"></div></div><div class="spinner-container container2"><div class="circle1"></div><div class="circle2"></div><div class="circle3"></div><div class="circle4"></div></div><div class="spinner-container container3"><div class="circle1"></div><div class="circle2"></div><div class="circle3"></div><div class="circle4"></div></div></div>',
    spinner3: '<div class="fl fl-spinner spinner3"><div class="dot1"></div><div class="dot2"></div></div>',
    spinner4: '<div class="fl fl-spinner spinner4"></div>',
    spinner5: '<div class="fl fl-spinner spinner5"><div class="cube1"></div><div class="cube2"></div></div>',
    spinner6: '<div class="fl fl-spinner spinner6"><div class="rect1"></div><div class="rect2"></div><div class="rect3"></div><div class="rect4"></div><div class="rect5"></div></div>',
    spinner7: '<div class="fl fl-spinner spinner7"><div class="circ1"></div><div class="circ2"></div><div class="circ3"></div><div class="circ4"></div></div>'
  };
  window.fakeLoader = function (options) {
    var settings = Object.assign(
      { targetClass: 'fakeLoader', timeToHide: 1500, bgColor: '#2ecc71', spinner: 'spinner2' },
      options || {}
    );
    document.querySelectorAll('.' + settings.targetClass).forEach(function (el) {
      el.innerHTML = spinners[settings.spinner] || spinners.spinner1;
      el.style.backgroundColor = settings.bgColor;
      setTimeout(function () {
        el.style.transition = 'opacity 0.4s';
        el.style.opacity = '0';
        setTimeout(function () { el.style.display = 'none'; }, 400);
      }, settings.timeToHide);
    });
  };
})();
