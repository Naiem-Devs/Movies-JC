
$(document).ready(function () {
  // Initial hide
  $('.lang__ul li:not(.lang__selected)').hide();

  // Toggle dropdown and add/remove active class
  $('.lang__ul').on('click', '.lang__selected', function (e) {
    e.stopPropagation();
    var $parentUl = $(this).closest('.lang__ul');
    $parentUl.toggleClass('active');
    $parentUl.find('li:not(.lang__selected)').toggle();
  });

  // Select language and remove active class
  $('.lang__ul').on('click', 'li:not(.lang__selected)', function (e) {
    e.stopPropagation();

    var $parentUl = $(this).closest('.lang__ul');
    var $selected = $parentUl.find('.lang__selected');
    var tempHTML = $selected.html();

    $selected.html($(this).html());
    $(this).html(tempHTML);

    $parentUl.removeClass('active');
    $parentUl.find('li:not(.lang__selected)').hide();
  });

  // Outside click: hide and remove active class
  $(document).on('click', function () {
    $('.lang__ul').removeClass('active');
    $('.lang__ul li:not(.lang__selected)').hide();
  });

  // $("select").niceSelect();
});



// <!-- ====== SCROLL TO TOP SCRIPT ====== -->
var scrollToTopBtn = document.querySelector(".scrollToTopBtn")
var rootElement = document.documentElement

function handleScroll() {
  // Do something on scroll - 0.15 is the percentage the page has to scroll before the button appears
  // This can be changed - experiment
  var scrollTotal = rootElement.scrollHeight - rootElement.clientHeight
  if ((rootElement.scrollTop / scrollTotal) > 0.02) {
    // Show button
    scrollToTopBtn.classList.add("showBtn")
  } else {
    // Hide button
    scrollToTopBtn.classList.remove("showBtn")
  }
}

function scrollToTop() {
  // Scroll to top logic
  rootElement.scrollTo({
    top: 0,
    behavior: "smooth"
  })
}
scrollToTopBtn.addEventListener("click", scrollToTop)
document.addEventListener("scroll", handleScroll)




