let slideIndex = 0;

function showSlides() {
  const slides = document.querySelectorAll(".slide.fade");

  // スマホ幅では1枚目だけ固定
  if (window.innerWidth <= 980) {
    slides.forEach((slide, index) => {
      slide.style.display = index === 0 ? "block" : "none";
      slide.style.opacity = index === 0 ? "1" : "0";
    });
    return;
  }

  slideIndex++;

  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides.forEach((slide, index) => {
    slide.style.opacity = index === slideIndex - 1 ? "1" : "0";
    slide.style.display = "block";
  });

  setTimeout(showSlides, 6000);
}

showSlides();

window.addEventListener("resize", function () {
  location.reload();
});

  $(".slide-items").slick({
    arrows: false,
    centerMode: true,
    centerPadding: "100px",
    slidesToShow: 3,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          centerPadding: "50px",
          slidesToShow: 1,
        },
      },
    ],
  });

  $(".toggle_btn").on("click", function () {
    $("header").toggleClass("open"); 
  });

  // #maskのエリアをクリックした時にメニューを閉じる
  $(".mask").on("click", function () {
    $("header").removeClass("open");
  });

  // リンクをクリックした時にメニューを閉じる
  $("header a").on("click", function () {
    $("header").removeClass("open");
  });

   $(window).scroll(function () {
    // fadeinクラスに対して順に処理を行う
    $(".reason, .course, .traner img").each(function () {
      // スクロールした距離
      let scroll = $(window).scrollTop();
      // fadeinクラスの要素までの距離
      let target = $(this).offset().top;
      // 画面の高さ
      let windowHeight = $(window).height();
      // fadeinクラスの要素が画面下にきてから200px通過した
      // したタイミングで要素を表示
      if (scroll > target - windowHeight + 200) {
        $(this).css("opacity", "1");
        $(this).css("transform", "translateY(0)");
      }
    });
  });