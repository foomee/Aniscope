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


// 仮の検索データ
const mockData = [
    {
        anime: "NARUTO -ナルト-",
        year: 2002,
        songs: [
            {
                type: "OP",
                number: 1,
                title: "R★O★C★K★S",
                artists: ["HOUND DOG"]
            },
            {
                type: "ED",
                number: 1,
                title: "Wind",
                artists: ["Akeboshi"]
            },
            {
                type: "OP",
                number: 2,
                title: "遥か彼方",
                artists: ["ASIAN KUNG-FU GENERATION"]
            },
            {
                type: "ED",
                number: 2,
                title: "ハルモニア",
                artists: ["RYTHEM"]
            }
        ]
    }
];


// アニメ情報を検索する関数
function searchAnime(keyword) {

    // アニメタイトルがキーワードと一致するデータを探す
    const result = mockData.find(function(item) {
        return item.anime.includes(keyword);
    });

    return result;
}

// 検索結果を画面に表示する関数
function displayAnime(animeData) {

    // 検索結果を初期化
    searchResults.innerHTML = "";

    // アニメのタイトルを表示
    const title = document.createElement("h3");
    title.textContent = animeData.anime;

    // 放送開始年を表示
    const year = document.createElement("p");
    year.textContent = `放送開始：${animeData.year}年`;

    // アニメ情報を検索結果に追加
    searchResults.appendChild(title);
    searchResults.appendChild(year);

    // 楽曲情報を表示する領域を作成
    const songList = document.createElement("div");

    // 楽曲データを一つずつ取り出す
    animeData.songs.forEach(function(song) {

        // 楽曲情報をまとめる要素
        const songItem = document.createElement("div");

        // 楽曲の種類と番号
        const songType = document.createElement("p");
        songType.textContent = `${song.type} ${song.number}`;

        // 楽曲タイトル
        const songTitle = document.createElement("h4");
        songTitle.textContent = song.title;

        // アーティスト名
        const artists = document.createElement("p");
        artists.textContent = song.artists.join(" / ");

        // 楽曲情報を追加
        songItem.appendChild(songType);
        songItem.appendChild(songTitle);
        songItem.appendChild(artists);

        songList.appendChild(songItem);

    });

    // 楽曲一覧を検索結果に追加
    searchResults.appendChild(songList);

}

// 検索フォームを取得
const searchForm = document.querySelector("#search-form");

// 検索結果を表示する場所を取得
const searchResults = document.querySelector("#search-results");

// 検索フォームの送信イベント
searchForm.addEventListener("submit", async function(event) {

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

    // // APIのURLを作成
    // const params = new URLSearchParams({
    //     q: keyword,
    //     include: "animethemes.song.artists"
    // });

    // const url = `https://api.animethemes.moe/anime?${params}`;

    // // APIにリクエストを送信
    // try {

    //     const response = await fetch(url);

    //     // HTTPステータスを確認
    //     if (!response.ok) {
    //         throw new Error(`HTTP Error: ${response.status}`);
    //     }

    //     // レスポンスをJSONに変換
    //     const data = await response.json();

    //     // 取得したデータをコンソールに表示
    //     console.log(data);

    //     searchResults.textContent = `${modeLabel}「${keyword}」のデータを取得しました。`;

    // } catch (error) {

    //     console.error("APIエラー:", error);

    //     searchResults.textContent = "データの取得に失敗しました。";

    // }

    // 仮データからアニメ情報を検索
    const animeData = searchAnime(keyword);

    // 検索結果が見つからなかった場合
    if (!animeData) {
        searchResults.textContent = "該当するアニメが見つかりませんでした。";
        return;
    }

    // 検索結果を表示
    displayAnime(animeData);

});