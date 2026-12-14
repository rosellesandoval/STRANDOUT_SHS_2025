const pages = document.querySelectorAll(".page");
    const translateAmount = 100; 
    let translate = 0;

    slide = (direction) => {

      direction === "next" ? translate -= translateAmount : translate += translateAmount;

      pages.forEach(
        pages => (pages.style.transform = `translateX(${translate}%)`)
      );
    }

// for nav

const menu = document.querySelector('#mobile-menu')
const menuLinks = document.querySelector('.navbar__menu')

menu.addEventListener('click', function(){
    menu.classList.toggle('is-active'); 
    menuLinks.classList.toggle('active');
});


// yabadabadoo result
const results = JSON.parse(localStorage.getItem('quizAnswers'));

let strands = {
  STEM: 0,
  ABM: 0,
  HUMSS: 0,
  ICT: 0,
  HE: 0,
  GAS: 0
};

let Total = 0;

for (let key in results) {
  if (strands.hasOwnProperty(key)) {
    strands[key] = results[key];
    Total += results[key];
  }
}

let percentages = {};
for (let key in strands) {
  percentages[key] = ((strands[key] / Total) * 100).toFixed(2);
}

// Sort strands by percentage descending
let sortedStrands = Object.keys(percentages).sort((a, b) =>
  parseFloat(percentages[b]) - parseFloat(percentages[a])
);

// Get top 1, 2, and 3
let highestStrand = sortedStrands[0];
let secondStrand = sortedStrands[1];
let thirdStrand = sortedStrands[2];

// Display Highest on PAGE 2
document.getElementById("highestStrandPage2").innerHTML = `
  <label id="highest-label">${highestStrand}</label>
  <div class="progress-container">
    <div class="progress-bar ${highestStrand} highlight" style="width: 500px">
      ${percentages[highestStrand]}%
    </div>
  </div>
`;

// Display 2nd and 3rd as progress bars on PAGE 3
let progressContainer = document.getElementById("progressBars");

let strandsToShow = [secondStrand, thirdStrand];

for (let i = 0; i < strandsToShow.length; i++) {
  let key = strandsToShow[i];
  let bar = `
    <div class="wrap-prog">
      <label>${key} </label>
      <p>${percentages[key]}%</p>
      <div class="progress-container">
      
        <div class="progress-bar ${key}" style="width: 300px">
          
        </div>
      </div>
    </div>
  `;
  progressContainer.innerHTML += bar;
}





// const results = JSON.parse(localStorage.getItem('quizAnswers'));

// let strands = {
//     STEM: 0,
//     ABM: 0,
//     HUMSS: 0,
//     ICT: 0,
//     HE: 0,
//     GAS: 0
// };

// let Total = 0;

// // Assign values from localStorage
// for (let key in results) {
//     if (strands.hasOwnProperty(key)) {
//         strands[key] = results[key];
//         Total += results[key];
//     }
// }

// console.log(`Total: ${Total}`);
// console.log(strands);

// // Calculate percentages
// let percentages = {};
// for (let key in strands) {
//     percentages[key] = ((strands[key] / Total) * 100).toFixed(2);
// }

// console.log(percentages);

// // Find the largest percentage
// let largestStrand = Object.keys(percentages).reduce((a, b) => percentages[a] > percentages[b] ? a : b);

// let sortedStrands = Object.keys(percentages).sort((a, b) => 
//     parseFloat(percentages[b]) - parseFloat(percentages[a])
// );

// let progressContainer = document.getElementById("progressBars");

// // Display progress bars
// // Sort strands by percentage in descending order
// let topThreeStrands = sortedStrands.slice(0, 3);

// // Display only the top 3 progress bars
// for (let i = 0; i < topThreeStrands.length; i++) {
//     let key = topThreeStrands[i];
//     let bar = `
//         <div>
//             <label>${key} - ${percentages[key]}%</label>
//             <div class="progress-container">
//                 <div class="progress-bar ${key} ${key === largestStrand ? 'highlight' : ''}" style="width: ${percentages[key]}%">
//                     ${percentages[key]}%
//                 </div>
//             </div>
//         </div>
//     `;
//     progressContainer.innerHTML += bar;
// }

// // Display the highest result
// document.getElementById("largestResult").innerHTML = `The strand with the highest score is: <b>${largestStrand}</b> with <b>${percentages[largestStrand]}%</b>`;

// //page flip
// const pages = document.querySelectorAll(".page");
//     const translateAmount = 100; 
//     let translate = 0;

//     slide = (direction) => {

//       direction === "next" ? translate -= translateAmount : translate += translateAmount;

//       pages.forEach(
//         pages => (pages.style.transform = `translateX(${translate}%)`)
//       );
//     }

// // for nav

// const menu = document.querySelector('#mobile-menu')
// const menuLinks = document.querySelector('.navbar__menu')

// menu.addEventListener('click', function(){
//     menu.classList.toggle('is-active'); 
//     menuLinks.classList.toggle('active');
// });
