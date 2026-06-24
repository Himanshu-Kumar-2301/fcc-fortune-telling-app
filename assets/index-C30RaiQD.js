(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=`https://cdn.freecodecamp.org/curriculum/typescript/tarot-app`,t=new URL(`default.svg`,`https://cdn.freecodecamp.org/curriculum/typescript/tarot-app/`),n=e=>{let t=document.querySelector(e);if(!t)throw Error(`Element not found: ${e}`);return t},r=(...e)=>e.forEach(e=>e.classList.add(`hidden`)),i=(...e)=>e.forEach(e=>e.classList.remove(`hidden`)),a=e=>e[Math.floor(Math.random()*e.length)],o=(n,r,i,a)=>`
  <div>
    <h2>${n}</h2>
    <figure class="card_container ${r?`reversed-card`:``}" data-id="${i}">
      <div class="img-loader"></div>
      <img
        src="${a?`${e}/${a}`:t}"
        class="card-img hidden"
        onload="this.classList.remove('hidden');this.previousElementSibling.style.display='none';"
        onerror="
          if (!this.dataset.failed) {
            this.dataset.failed = '1';
            this.src='${t}';
          } else {
            this.classList.remove('hidden');
            this.previousElementSibling.style.display='none';
          }
        "
      />
    </figure>
  </div>
`,s={Past:`past`,Present:`present`,Future:`future`};new class{cards=[];elements;constructor(){this.elements={singleCardBtn:n(`#btn-single-card`),singleCard:n(`.single_card`),multipleCardsBtn:n(`#btn-multiple-cards`),multipleCard:n(`.multiple_card`),title:n(`.title`),newReadingBtn:n(`.btn_reveal`),fortuneContainer:n(`.fortune_container`),fortuneDescription:n(`.fortune_description`),headerTitle:n(`.header_title`),subTitle:n(`.sub_title`),cardTitle:n(`.desc_title`),description:n(`.description`),text:n(`.text`)},this.fetchCardsData(),this.initializeEventListeners()}async fetchCardsData(){try{let t=await(await fetch(`${e}/card_data.json`)).json();this.cards=t.cards}catch(e){console.error(`Error fetching cards:`,e)}}initializeEventListeners(){this.elements.singleCardBtn.addEventListener(`click`,()=>this.singleCardSelected()),this.elements.multipleCardsBtn.addEventListener(`click`,()=>this.multipleCardSelected()),this.elements.newReadingBtn.addEventListener(`click`,()=>this.newReading()),document.addEventListener(`click`,e=>this.showFortune(e))}singleCardSelected(){r(this.elements.singleCardBtn,this.elements.multipleCardsBtn,this.elements.multipleCard,this.elements.text,this.elements.headerTitle);let e=Math.random()<.5,t=a(this.cards);this.elements.singleCard.innerHTML=o(`Click the card and reveal the fortune`,e,t.name_short,t.img),this.elements.multipleCard.innerHTML=``,i(this.elements.singleCard,this.elements.fortuneContainer)}multipleCardSelected(){r(this.elements.singleCard,this.elements.singleCardBtn,this.elements.multipleCardsBtn,this.elements.headerTitle),i(this.elements.multipleCard,this.elements.fortuneContainer,this.elements.text),this.elements.multipleCard.innerHTML=Object.values(s).map(e=>{let t=Math.random()<.5,n=a(this.cards);return o(e,t,n.name_short,n.img)}).join(``)}showFortune(e){let t=e.target;if(!(t instanceof HTMLElement))return;let n=t?.closest(`.card_container`);if(!(n instanceof HTMLElement)||!n)return;let r=n.getAttribute(`data-id`),a=this.cards.find(e=>e.name_short===r);a&&(this.elements.cardTitle.textContent=a.name,this.elements.description.textContent=a.desc,this.elements.subTitle.textContent=a.meaning_up,this.elements.title.textContent=a.name,i(this.elements.fortuneDescription))}newReading(){i(this.elements.singleCardBtn,this.elements.multipleCardsBtn,this.elements.headerTitle),r(this.elements.singleCard,this.elements.multipleCard,this.elements.fortuneContainer,this.elements.fortuneDescription)}};