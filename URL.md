JavaScript-এ `new URL()` কনস্ট্রাকটর ব্যবহার করে যখন একটি URL অবজেক্ট তৈরি করা হয়, তখন সেই অবজেক্ট থেকে ডট (`.`) নোটেশন দিয়ে URL-এর বিভিন্ন অংশ আলাদাভাবে পাওয়া যায় ।

নিচে একটি উদাহরণসহ এর প্রপার্টিগুলো দেওয়া হলো:

```javascript
const myUrl = new URL(
  "https://www.example.com:8080/p/a/t/h?query=string#hash-tag",
);
```

### প্রধান প্রপার্টিসমূহ (Properties):

| প্রপার্টি       | বর্ণনা                                    | উদাহরণ (উপরের URL অনুযায়ী)           |
| --------------- | ----------------------------------------- | ------------------------------------ |
| **`.href`**     | সম্পূর্ণ URL টি স্ট্রিং হিসেবে দেখায়।     | `"https://www.example.com:8080/..."` |
| **`.protocol`** | URL এর প্রোটোকল (শেষে কোলনসহ)।            | `"https:"`                           |
| **`.hostname`** | ডোমেইন নাম বা আইপি অ্যাড্রেস।             | `"www.example.com"`                  |
| **`.port`**     | পোর্ট নম্বর (যদি উল্লেখ থাকে)।            | `"8080"`                             |
| **`.host`**     | হোস্টনেম এবং পোর্ট একসাথে।                | `"www.example.com:8080"`             |
| **`.pathname`** | ডোমেইনের পরের পাথ বা রাস্তা।              | `"/p/a/t/h"`                         |
| **`.search`**   | কুয়েরি স্ট্রিং (প্রশ্নবোধক চিহ্নসহ)।      | `"?query=string"`                    |
| **`.hash`**     | ফ্র্যাগমেন্ট বা হ্যাশ (হ্যাস চিহ্নসহ)।    | `"#hash-tag"`                        |
| **`.origin`**   | প্রোটোকল, হোস্টনেম এবং পোর্ট এর সংমিশ্রণ। | `"https://www.example.com:8080"`     |
| **`.username`** | ইউজারনেম (যদি URL-এ থাকে)।                | `""` (ফাঁকা)                         |
| **`.password`** | পাসওয়ার্ড (যদি URL-এ থাকে)।               | `""` (ফাঁকা)                         |

---

### `.searchParams` (খুবই গুরুত্বপূর্ণ)

এটি একটি বিশেষ অবজেক্ট যার মাধ্যমে আপনি URL-এর কুয়েরি প্যারামিটারগুলো খুব সহজে ম্যানিপুলেট করতে পারেন।

যেমন:

```javascript
const url = new URL("https://example.com?id=123&name=karim");

console.log(url.searchParams.get("id")); // আউটপুট: "123"
console.log(url.searchParams.get("name")); // আউটপুট: "karim"
```

### কেন এটি ব্যবহার করবেন?

আগে স্ট্রিং মেথড (যেমন: `split()`, `slice()`) দিয়ে URL কাটাকাটি করতে হতো যা অনেক ঝামেলার ছিল। `new URL()` ব্যবহার করলে ব্রাউজার নিজেই সব আলাদা করে দেয়, যা অনেক বেশি নিরাপদ এবং সহজ।

================

JavaScript-এর `new URL()` অবজেক্টের মধ্যে থাকা **`searchParams`** হলো একটি **`URLSearchParams`** ইন্টারফেস। এটি মূলত URL-এর শেষে থাকা কুয়েরি স্ট্রিং (যেমন: `?id=10&name=gemini`) নিয়ে কাজ করার কাজকে অনেক সহজ করে দেয়।

নিচে এর ব্যবহার এবং প্রধান মেথডগুলো বিস্তারিত আলোচনা করা হলো:

---

### ১. ডেটা পড়া (Reading Data)

সবচেয়ে বেশি ব্যবহৃত মেথডগুলো হলো:

- **`get(key)`**: নির্দিষ্ট একটি প্যারামিটারের ভ্যালু পাওয়ার জন্য।
- **`getAll(key)`**: যদি একই নামে একাধিক প্যারামিটার থাকে, তবে তাদের সবগুলোকে একটি অ্যারে হিসেবে পাওয়ার জন্য।
- **`has(key)`**: ওই নামের কোনো প্যারামিটার URL-এ আছে কি না তা চেক করার জন্য (True/False)।

**উদাহরণ:**

```javascript
const myUrl = new URL("https://example.com?id=123&tag=js&tag=react");
const params = myUrl.searchParams;

console.log(params.get("id")); // "123"
console.log(params.getAll("tag")); // ["js", "react"]
console.log(params.has("admin")); // false
```

---

### ২. ডেটা পরিবর্তন বা যোগ করা (Modifying Data)

আপনি চাইলে কোডের মাধ্যমে URL-এর প্যারামিটার পরিবর্তন করতে পারেন:

- **`set(key, value)`**: কোনো প্যারামিটারের ভ্যালু সেট করে। আগে থাকলে তা আপডেট হয়, না থাকলে নতুন যোগ হয়।
- **`append(key, value)`**: নতুন একটি প্যারামিটার যোগ করে (আগে থাকলেও নতুন করে আবার যোগ হবে)।
- **`delete(key)`**: নির্দিষ্ট কোনো প্যারামিটার মুছে ফেলার জন্য।

**উদাহরণ:**

```javascript
const url = new URL("https://example.com");
url.searchParams.set("page", "1");
url.searchParams.append("filter", "active");

console.log(url.href); // "https://example.com/?page=1&filter=active"

url.searchParams.delete("page");
console.log(url.href); // "https://example.com/?filter=active"
```

---

### ৩. লুপ চালানো (Iterating)

যদি আপনি সবকটি কি (key) এবং ভ্যালু (value) একসাথে দেখতে চান:

```javascript
const params = new URLSearchParams("?name=rahim&age=25&city=dhaka");

for (const [key, value] of params) {
  console.log(`${key}: ${value}`);
}
// আউটপুট:
// name: rahim
// age: 25
// city: dhaka
```

---

### ৪. সর্টিং (Sorting)

অনেক সময় API রিকোয়েস্ট পাঠানোর আগে প্যারামিটারগুলোকে বর্ণানুক্রমিক (Alphabetical order) সাজানোর প্রয়োজন হয়।

```javascript
params.sort();
console.log(params.toString()); // বর্ণানুসারে সাজিয়ে দেবে
```

---

### ৫. অবজেক্ট থেকে সরাসরি সার্চ প্যারাম তৈরি

আপনি চাইলে কোনো সাধারণ অবজেক্ট থেকেও সরাসরি এটি তৈরি করতে পারেন:

```javascript
const data = { search: "laptop", price: "50000", stock: "yes" };
const params = new URLSearchParams(data);

console.log(params.toString()); // "search=laptop&price=50000&stock=yes"
```

---

### সুবিধা কেন?

আগে যখন আমরা স্ট্রিং নিয়ে কাজ করতাম, তখন স্পেস বা স্পেশাল ক্যারেক্টার (যেমন: `&`, `@`, `%`) থাকলে URL ভেঙে যেত। `searchParams` স্বয়ংক্রিয়ভাবে **URL Encoding** (যেমন: স্পেসকে `%20` করা) হ্যান্ডেল করে, তাই কোড অনেক বেশি নিরাপদ থাকে।
