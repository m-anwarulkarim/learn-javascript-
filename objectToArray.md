! JavaScript-এ একটি Object-কে Array-তে রূপান্তর করার পদ্ধতি:

---

## 🛠 JavaScript Object to Array রূপান্তর করার নিয়মসমূহ

ধরি, আমাদের কাছে একটি Object আছে:

```javascript
const user = { name: "Anwar", age: 20, city: "Dhaka" };
```

নিচে বিভিন্ন প্রয়োজন অনুযায়ী এটি রূপান্তরের ৪টি প্রধান উপায় দেওয়া হলো:

### ১. শুধুমাত্র Values দিয়ে Array তৈরি (`Object.values`)

যখন আপনি Object-এর ভেতরে থাকা তথ্যগুলো (যেমন: নাম, বয়স) নিয়ে কাজ করতে চান।

```javascript
const valuesArray = Object.values(user);
console.log(valuesArray);
// আউটপুট: ["Anwar", 20, "Dhaka"]
```

### ২. শুধুমাত্র Keys দিয়ে Array তৈরি (`Object.keys`)

যখন আপনার শুধুমাত্র Property-র নামগুলো (যেমন: name, age) প্রয়োজন হয়।

```javascript
const keysArray = Object.keys(user);
console.log(keysArray);
// আউটপুট: ["name", "age", "city"]
```

### ৩. Key এবং Value জোড়া দিয়ে Array তৈরি (`Object.entries`)

এটি প্রতিটি Key-Value পেয়ারকে একটি আলাদা Array হিসেবে তৈরি করে (Nested Array)। এটি ডেটা প্রসেসিংয়ের জন্য খুব কার্যকর।

```javascript
const entriesArray = Object.entries(user);
console.log(entriesArray);
// আউটপুট: [["name", "Anwar"], ["age", 20], ["city", "Dhaka"]]
```

### ৪. পুরো Object-টিকে একটি Array-র ভেতরে রাখা

যদি আপনার প্রয়োজন হয় একটি সিঙ্গেল Object-কে Array-র একটি উপাদান হিসেবে রাখা।

```javascript
const singleElementArray = [user];
console.log(singleElementArray);
// আউটপুট: [{ name: "Anwar", age: 20, city: "Dhaka" }]
```

---

### 💡 একনজরে টিপস:

| প্রয়োজন                      | ব্যবহার করবেন         |
| ---------------------------- | --------------------- |
| শুধু তথ্যগুলো চাইলে          | `Object.values(obj)`  |
| শুধু প্রপার্টির নাম চাইলে    | `Object.keys(obj)`    |
| নাম + তথ্য দুইটাই চাইলে      | `Object.entries(obj)` |
| অবজেক্টটিকে লিস্টের অংশ করতে | `[obj]`               |

---
