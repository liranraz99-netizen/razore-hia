(function () {
  var m = /[?&]mCatID=(\d+)/i.exec(location.search);
  if (!m) return;
  var el = document.getElementById('cat-' + m[1]);
  if (el && !location.hash) { location.replace('#cat-' + m[1]); }
})();
