/* Google 애널리틱스(GA4) 방문 통계 */
(function(){var id="G-FGQ0M58BQ6";var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+id;document.head.appendChild(s);window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments);};gtag("js",new Date());gtag("config",id);})();
/* 전화 버튼(tel:) 클릭을 GA4 이벤트 phone_call_click 으로 기록 */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href^=tel]");if(a&&window.gtag)gtag("event","phone_call_click",{phone_number:a.getAttribute("href").slice(4),link_text:(a.textContent||"").trim().slice(0,50)});});
/* 문자·네이버 예약·카톡·DPF 세척 페이지 버튼 클릭 기록 (sms_click, booking_click, kakao_click, k_dissolve_click) */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(!a||!window.gtag)return;var h=a.getAttribute("href")||"",d=a.getAttribute("data-link")||"",n=null;if(h.indexOf("sms:")===0)n="sms_click";else if(d==="naverBooking"||/booking\.naver|placePath=%2Fbooking/.test(h))n="booking_click";else if(d==="kakao"||/pf\.kakao\.com/.test(h))n="kakao_click";else if(/k-dissolve\/?$/.test(h)&&location.pathname.indexOf("/k-dissolve")!==0)n="k_dissolve_click";if(n)gtag("event",n,{link_text:(a.textContent||"").trim().slice(0,50),link_url:h.slice(0,100)});});
/* 공통: 머리 메뉴 배경, 스크롤 등장, 지금 보고 있는 메뉴 표시 */
(function () {
  var hd = document.getElementById("hd");
  function onScroll() { if (hd) hd.classList.toggle("solid", window.scrollY > 40); }
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  var rv = document.querySelectorAll(".rv");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    rv.forEach(function (el) { io.observe(el); });

    var links = {};
    document.querySelectorAll('.menu a[href^="#"]').forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        var a = links[e.target.id]; if (!a) return;
        if (e.isIntersecting) { Object.keys(links).forEach(function (k) { links[k].classList.remove("on"); }); a.classList.add("on"); }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(links).forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  } else rv.forEach(function (el) { el.classList.add("in"); });
})();
