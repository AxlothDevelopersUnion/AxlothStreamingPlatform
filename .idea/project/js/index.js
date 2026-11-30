document.getElementById("top_banner").addEventListener("click",function()
{
    window.location.href="index.html";
});

//旧写法  let ranking_week_detail=document.getElementById("ranking_week_detail").firstElementChild.firstElementChild.nextElementSibling;
let ranking_week_detail=document.getElementById("ranking_week_detail").querySelector("table>tbody");
let ranking_week_videoNames=["示例视频1","示例视频2","示例视频3","示例视频4","示例视频5","示例视频6","示例视频7","示例视频8","示例视频9","示例视频10"];
let ranking_week_videoHeatScores=[9999,9898,8888,8456,8352,8200,8000,7999,7561,7233];
let ranking_place=1;
for(let i=0;i<ranking_week_videoNames.length;++i)
{
    let tr=document.createElement("tr");
    tr.style.height="36px";
    tr.style.lineHeight="36px";

    let td1=document.createElement("td");
    td1.style.width="20px";
    td1.style.textAlign="left";
    td1.style.fontSize="14px";
    td1.className="ranking_text";
    td1.innerText=ranking_place++;

    let td2=document.createElement("td");
    td2.style.width="160px";
    td2.style.textAlign="left";
    td2.className="ranking_text";
    let a=document.createElement("a");
    a.href="#";
    a.innerHTML=ranking_week_videoNames[i];
    a.style.fontSize="20px";
    a.style.color="#8B4513";
    td2.appendChild(a);

    let td3=document.createElement("td");
    td3.style.width="20px";
    td3.style.textAlign="right";
    td3.style.fontSize="20px"
    td3.innerText=ranking_week_videoHeatScores[i];

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);

    ranking_week_detail.appendChild(tr);
}

/*
let ranking_year_detail=document.getElementById("ranking_year_detail").querySelector("table>tbody");
let ranking_year_videoNames=["示例视频1","示例视频2","示例视频3","示例视频4","示例视频5","示例视频6","示例视频7","示例视频8","示例视频9","示例视频10"];
let ranking_year_videoHeatScores=[9999,9898,8888,8456,8352,8200,8000,7999,7561,7233];
ranking_place=1;
for(let i=0;i<ranking_year_videoNames.length;++i)
{
    let tr=document.createElement("tr");
    tr.style.height="43px";

    let td1=document.createElement("td");
    td1.style.width="20px";
    td1.style.textAlign="left";
    td1.className="ranking_text";
    td1.innerText=ranking_place++;

    let td2=document.createElement("td");
    td2.style.width="160px";
    td2.style.textAlign="left";
    td2.className="ranking_text";
    let a=document.createElement("a");
    a.href="#";
    a.innerHTML=ranking_year_videoNames[i];
    td2.appendChild(a);

    let td3=document.createElement("td");
    td3.style.width="20px";
    td3.style.textAlign="right";
    td3.className="ranking_text";
    td3.innerText=ranking_year_videoHeatScores[i];

    tr.appendChild(td1);
    tr.appendChild(td2);
    tr.appendChild(td3);

    ranking_year_detail.appendChild(tr);
}
 */