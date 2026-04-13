function doGet() {
  return HtmlService.createHtmlOutputFromFile('index')
    .setTitle('株式会社玉置 ダッシュボード')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function getUrl(url) {
  return url;
}