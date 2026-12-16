const targetUrl = "https://harukakawate.github.io/";

// 同じタブで開く場合
document.getElementById("myButton").addEventListener("click", () => {
  window.location.href = targetUrl;
});

// 新しいタブで開く場合
// window.open(targetUrl, "_blank");
