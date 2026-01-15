$(function(){
  // menu_wrap 등장
  // $('선택자').animate({'속성명':'속성값'},속도);
  $('.menu_icon').click(function(){
    $('.menu_wrap').animate({'top':0},400);
  });
  $('.close_icon').click(function(){
    $('.menu_wrap').animate({'top':'-100%'},400);
  });

  // quick_menu
  $('.quick_menu li a').click(function(){
    // 모든 메뉴에 클래스 제거
    $('.quick_menu li a').removeClass('selected');
    // 클릭한 메뉴에만 클래스 적용
    $(this).addClass('selected');
  });

  // gnb
  $('#gnb > ul > li').click(function(){
    // 클릭한 하위의 submenu가 숨김이면 if 실행문(모든 서브 메뉴) 실행
    // if( $(this).children('ul').css('display') == 'none' ){
    if ( !$(this).children('ul').is(':visible') ) {
      $('.submenu').slideUp(); // 4개
      $('#gnb i').attr('class','fas fa-plus');
    }
    $(this).children('ul').slideDown();
    $(this).find('i').attr('class','fas fa-minus');
  });

  // top_btn
  // 초기설정
  $('.top_btn').hide();
  // 이벤트 => scroll()
  $(window).scroll(function(){
    let sc_num = $(this).scrollTop();
    let h_num = $(this).height();
    // console.log(sc_num, h_num);

    if( sc_num > h_num / 2 ){
      $('.top_btn').fadeIn();
    }else{
      $('.top_btn').fadeOut();
    }
  });
});