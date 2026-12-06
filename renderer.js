console.log(window.electronAPI.getAppName());

// 検索モードのボタンを取得
const modeButtons = document.querySelectorAll(".mode-button");

// 検索フォームの入力欄を取得
const searchInput = document.querySelector("#search-input");

// 検索モード切り替え処理
modeButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        // すべてのボタンからactiveクラスを削除
        modeButtons.forEach(function(modeButton) {
            modeButton.classList.remove("active");
        });

        // クリックされたボタンにactiveクラスを追加
        button.classList.add("active");

        // 選択された検索モードに応じてplaceholderを変更
        if (button.dataset.mode === "anime") {
            searchInput.placeholder = "アニメのタイトルを入力...";
        } else {
            searchInput.placeholder = "楽曲のタイトルを入力...";
        }

    });
});

// 検索フォームを取得
const searchForm = document.querySelector("#search-form");

// 検索結果を表示する場所を取得
const searchResults = document.querySelector("#search-results");

// 検索フォームの送信イベント
searchForm.addEventListener("submit", function(event) {

    // フォームの標準動作を停止
    event.preventDefault();

    // 入力されたキーワードを取得
    const keyword = searchInput.value.trim();

    // キーワードが空の場合
    if (keyword === "") {
        searchResults.textContent = "検索キーワードを入力してください。";
        return;
    }

    // 現在選択されている検索モードを取得
    const activeMode = document.querySelector(".mode-button.active");
    const mode = activeMode.dataset.mode;

    // 検索モードに応じて表示を変更
    const modeLabel = mode === "anime" ? "アニメ" : "楽曲";

    // 検索内容を表示
    searchResults.textContent = `${modeLabel}「${keyword}」を検索します。`;

});