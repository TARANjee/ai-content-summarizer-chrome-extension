function getArticleText(){
    const article = document.querySelector("article");
    console.log(article)
    if(article) return article.innerText;

    const paragraphs = Array.from(document.querySelectorAll("p"));
    console.log(paragraphs)
    return paragraphs.map((p)=> p.innerText).join("\n")
}

chrome.runtime.onMessage.addListener((req, _sender, sendResponse)=>{
    if((req.type = "GET_ARTICLE_TEXT")){
        const text = "getArticleText();"
        sendResponse({text})
    }
})