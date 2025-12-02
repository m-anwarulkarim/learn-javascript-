// javascript ki 2. ki korte pare 3.kothai kothai lekha ji and kothai lekha valo, keno

// javaScript কি করতে পারে
/* =====================================================
   1️⃣ JavaScript HTML Content পরিবর্তন করতে পারে
   =====================================================
   উদাহরণ: HTML element এর text পরিবর্তন করা
*/
document.getElementById("demo1").innerHTML = "এটা নতুন Content!";

/* =====================================================
   2️⃣ JavaScript HTML Attribute Values পরিবর্তন করতে পারে
   =====================================================
   উদাহরণ: একটি image এর src attribute পরিবর্তন করা
*/
document.getElementById("myImage").src = "newImage.jpg";

/* =====================================================
   3️⃣ JavaScript HTML Styles (CSS) পরিবর্তন করতে পারে
   =====================================================
   উদাহরণ: paragraph এর রঙ এবং font-size পরিবর্তন করা
*/
document.getElementById("demo2").style.color = "red";
document.getElementById("demo2").style.fontSize = "24px";

/* =====================================================
   4️⃣ JavaScript HTML Element লুকাতে পারে (Hide)
   =====================================================
   উদাহরণ: একটি div লুকানো
*/
document.getElementById("myDiv").style.display = "none";

/* =====================================================
   5️⃣ JavaScript HTML Element দেখাতে পারে (Show)
   =====================================================
   উদাহরণ: পূর্বে লুকানো div আবার দেখানো
*/
document.getElementById("myDiv").style.display = "block";
/*💡 ব্যাখ্যা:

getElementById() দিয়ে HTML element নির্বাচন করা হয়।

.innerHTML দিয়ে content পরিবর্তন করা যায়।

.src attribute পরিবর্তন করে image update করা যায়।

.style দিয়ে CSS পরিবর্তন করা যায়।

.style.display = "none" → hide, .style.display = "block" → show।

*/

// todo =====================

/* =====================================================
   JavaScript কোথায় লেখা যায়?
   =====================================================

1️⃣ HTML ফাইলের ভিতরে (Inline বা Internal)

   - Inline: সরাসরি HTML element এর মধ্যে attribute ব্যবহার করে
   ------------------------------------------------------------
   উদাহরণ:

*/
<button onclick="alert('Hello!')">Click Me</button>;

/*
   - Internal: <script> tag ব্যবহার করে HTML এর ভিতরে
   ------------------------------------------------------------
   উদাহরণ:
  
  
   <!DOCTYPE html>
   <html>
   <head>
       <title>JS Example</title>
   </head>
   <body>
       <p id="demo">Hello</p>

       <script>
    // Internal JavaScript
           document.getElementById("demo").innerHTML = "JS থেকে পরিবর্তন হয়েছে!";
       </script>
   </body>
   </html>


2️⃣ External JavaScript File

   - আলাদা .js ফাইল বানানো হয় এবং HTML এ include করা হয়
   ------------------------------------------------------------
   উদাহরণ:

   <!-- HTML ফাইল -->
   <!DOCTYPE html>
   <html>
   <head>
       <title>External JS</title>
   </head>
   <body>
       <p id="demo">Hello</p>

       <script src="script.js"></script>
   </body>
   </html>
*/
// script.js
document.getElementById("demo").innerHTML = "External JS দিয়ে পরিবর্তন!";

/*
💡 Tips:

- Internal JS: ছোট কোডের জন্য ভালো  
- External JS: বড় প্রোজেক্টে recommended, কারণ কোড clean & maintainable থাকে  
- <script> tag সাধারণত body এর শেষে রাখা হয়, যাতে page load হওয়ার পর JS execute হয়

*/
