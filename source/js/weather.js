/* 导航栏天气：Open-Meteo 免费接口，无需 key。城市：郑州。
   取代原来坏掉的和风天气挂件（widget.qweather.net 无法访问）。 */
(function () {
  var CITY = '郑州';
  var LAT = 34.75, LON = 113.62, TZ = 'Asia/Shanghai';
  var CACHE_KEY = 'nav-weather-cache-zz';
  var CACHE_MS = 15 * 60 * 1000;

  var WMO = {
    0: '晴', 1: '晴间多云', 2: '多云', 3: '阴',
    45: '雾', 48: '雾',
    51: '毛毛雨', 53: '毛毛雨', 55: '毛毛雨',
    56: '冻毛毛雨', 57: '冻毛毛雨',
    61: '小雨', 63: '中雨', 65: '大雨',
    66: '冻雨', 67: '冻雨',
    71: '小雪', 73: '中雪', 75: '大雪', 77: '雪粒',
    80: '阵雨', 81: '阵雨', 82: '大阵雨',
    85: '阵雪', 86: '阵雪',
    95: '雷阵雨', 96: '雷阵雨伴冰雹', 99: '雷阵雨伴冰雹'
  };

  function render(temp, cond) {
    var text = CITY + ' ' + Math.round(temp) + '° ' + cond;
    var old = document.getElementById('nav-weather');
    if (old) { old.textContent = text; return; }
    var anchor = document.getElementById('blog_name');
    if (!anchor || !anchor.parentNode) return;
    var el = document.createElement('div');
    el.id = 'nav-weather';
    el.title = CITY + '天气（Open-Meteo）';
    el.textContent = text;
    anchor.parentNode.insertBefore(el, anchor.nextSibling);
  }

  function fromCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var c = JSON.parse(raw);
      if (Date.now() - c.ts < CACHE_MS) return c;
    } catch (e) {}
    return null;
  }

  function fetchFresh() {
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + LAT +
      '&longitude=' + LON +
      '&current=temperature_2m,weather_code&timezone=' + encodeURIComponent(TZ);
    fetch(url).then(function (r) { return r.json(); }).then(function (d) {
      if (!d || !d.current) return;
      var temp = d.current.temperature_2m;
      var cond = WMO[d.current.weather_code] || '';
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify({ temp: temp, cond: cond, ts: Date.now() }));
      } catch (e) {}
      render(temp, cond);
    }).catch(function () { /* 天气接口失败就不显示，不影响导航 */ });
  }

  function init() {
    var cached = fromCache();
    if (cached) { render(cached.temp, cached.cond); }
    else { fetchFresh(); }
    /* 页面一直开着也每 15 分钟自动刷一次，不用等刷新 */
    setInterval(function () {
      if (document.hidden) return;
      fetchFresh();
    }, CACHE_MS);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
