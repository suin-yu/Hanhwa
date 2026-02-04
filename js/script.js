//scrolla

$(function(){
    $('.animate').scrolla({
        mobile:true, //모바일버전시 활성
        once:false  //스크롤 할때마다 활성, 딱 한번만 활성시키고 싶을땐 true
    })    
});

//splitting
$(function(){
    Splitting();  //대문자로쓴다!!!
});

const targets = document.querySelectorAll('.mainTitle a');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } else {
      entry.target.classList.remove('show'); // 다시 숨기고 싶다면 유지
    }
  });
});

targets.forEach(target => observer.observe(target));