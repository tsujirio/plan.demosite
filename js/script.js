$(function() {
  // 50pxスクロールでヘッダーに影を付ける
  $(window).on('scroll', function() { 
    if ($(window).scrollTop() > 50) {
      $('header').addClass('scrolled');
    } else {
      $('header').removeClass('scrolled');
    }
  });

  // planのフェードイン
  function fadeInOnScroll() {
    $('.card, .step').each(function() {
      const elemTop = $(this).offset().top;
      const scroll = $(window).scrollTop();
      const windowHeight = $(window).height();
      if (scroll > elemTop - windowHeight + 100) {
        $(this).addClass('visible');
      }
    });
  }
  $(window).on('scroll', fadeInOnScroll);
  fadeInOnScroll();

  // ページ内リンクへスルッと遷移＆header分を考慮して遷移
  $('a[href^="#"]').on('click', function(e) {
    e.preventDefault();
    const href = $(this).attr("href");
    const target = $(href === "#" || href === "" ? 'html' : href);
    if (target.length) {
      const headerHeight = $('header').outerHeight() || 0;
      const position = target.offset().top - headerHeight;
      $('html, body').animate({
        scrollTop: position
      }, 500, 'swing');
    }
  });

  // 別ページからのアンカーリンクへ
  $(window).on('load', function() {
    function scrollToHash() {
      const hash = window.location.hash;
      if (hash) {
        const target = $(hash);
        if (target.length) {
          const headerHeight = $('header').outerHeight() || 0;
          const position = target.offset().top - headerHeight;
          // ヘッダーの高さを考慮してスクロール
          $('html, body').scrollTop(position);
        }
      }
    }
    scrollToHash();
  });

  // FAQアコーディオン
  $('.question').on('click', function() {
    $(this).next('.answer').slideToggle();
    $(this).toggleClass('open');
  });

  // フォーム送信確認
  $('.contact-form').on('submit', function(e) { // index.htmlのフォームのみを対象にする
    e.preventDefault();
    alert('お問い合わせありがとうございます！');
  });
});
