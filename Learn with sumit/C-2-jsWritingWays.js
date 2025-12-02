/* =====================================================
   JavaScript Display Possibilities
   =====================================================
   JavaScript বিভিন্নভাবে ডাটা দেখাতে পারে:
   -----------------------------------------------------

   1️⃣ HTML element এর ভিতরে লেখা (innerHTML / innerText)
   -----------------------------------------------------
   ধরো HTML এ আছে: <p id="demo1"></p>
*/
document.getElementById("demo1").innerHTML = "এটা innerHTML দিয়ে প্রদর্শিত!";
document.getElementById("demo1").innerText = "এটা innerText দিয়ে প্রদর্শিত!";

/* 2️⃣ HTML output এ লেখা (document.write)
   -----------------------------------------------------
   (সতর্কতা: page load এর পর ব্যবহার করলে পুরানো content হারাতে পারে)
*/
document.write("এটি document.write() দিয়ে প্রদর্শিত হয়েছে!<br>");

/* 3️⃣ Alert box এ লেখা (window.alert)
   -----------------------------------------------------
*/
window.alert("এটি alert box এ প্রদর্শিত হচ্ছে!");

/* 4️⃣ Browser console এ লেখা (console.log)
   -----------------------------------------------------
*/
console.log("এটি console.log() দিয়ে প্রদর্শিত হচ্ছে!");
