//0.Source Code 1.tokenization 2.AST 3.Machine code

/*

global eexecution vontext ==== 1. creation phase 2. execution phase

1.creation phase ===A.windo : global object B this : window  
/* ============================================================
   Execution Context & Call Stack Visualization in JS/TS
   ============================================================ */

/* ================= Example Code ================= */
var x = 10;

function foo(y: number) {
  var z = 20;
  console.log(x + y + z); // Output: 35
}

foo(5);

/* ============================================================
   Step-by-Step Execution Context Explanation
   ============================================================

   1️⃣ Execution Context কি?
   ------------------------
   - Execution Context হলো JavaScript কোড চালানোর পরিবেশ।
   - এতে থাকে:
     - Variables & Functions
     - Scope Chain
     - 'this' reference
   - সহজভাবে: কোড রান করার সময় যা যা information লাগে তার সবকিছু।

   2️⃣ কাজ (Purpose)
   ----------------
   - JS কে জানাতে কোন ভেরিয়েবল, ফাংশন, এবং 'this' কোথায় আছে।
   - Function call হলে নতুন environment তৈরি করা।
   - Scope chain ও variable access ঠিক রাখা।

   3️⃣ কেন ব্যবহার হয়?
   -------------------
   - JS runtime এর জন্য internal mechanism, আমরা implicitভাবে ব্যবহার করি।
   - ফাংশন, global variable, closures, 'this' ঠিক রাখতে সাহায্য করে।
   - Call Stack এর মাধ্যমে function calls কে track করে।

   4️⃣ কী ভুল হতে পারে?
   -------------------
   - ফাংশন call order ভুল বুঝলে unexpected output।
   - Hoisting না বোঝালে undefined বা ReferenceError।
   - Global variable misuse → bugs।
   - 'this' binding ভুল হলে runtime error বা unexpected behavior।

   ============================================================
   Step-by-Step Call Stack
   ------------------------------------------------------------

   Step 1: Global Execution Context (GEC) তৈরি
   ------------------------------------------------
   Call Stack:
   +------------------------+
   | Global Execution Context|
   |------------------------|
   | x = 10                 |
   | foo = function         |
   | this -> window         |
   +------------------------+

   Step 2: foo(5) কল → Function Execution Context (FEC) তৈরি
   ------------------------------------------------
   Call Stack:
   +------------------------+
   | Function Execution     |
   | Context: foo           |
   |------------------------|
   | y = 5                  |
   | z = 20                 |
   | Scope: foo + Global    |
   | this -> window         |
   +------------------------+
   | Global Execution Context|
   +------------------------+

   Step 3: console.log(x + y + z) execute → 35 print
   ------------------------------------------------
   Output: 35
   Call Stack remains same during execution

   Step 4: foo শেষ → Function Context pop
   ------------------------------------------------
   Call Stack:
   +------------------------+
   | Global Execution Context|
   +------------------------+

   Step 5: Program শেষ → Global Context remove → Execution Finished
   ------------------------------------------------
   Call Stack empty

============================================================ */

// todo

/*
Tokenization কি?

Tokenization হলো কোডকে ছোট ছোট অংশে ভাগ করার প্রক্রিয়া।

প্রতিটি ছোট অংশকে বলা হয় token।

উদাহরণ: keywords, identifiers, operators, literals, punctuation সবই token।

কাজ (Purpose)

Parser বা JS engine সহজে কোড বুঝতে পারে।

Compiler/Interpreter কে বলে দেয় কোন অংশ কী (var, function, number, string, operator)।

Syntax analysis সহজ হয়।

JS Engine এ Flow

Lexer/Tokenizer: কোডকে token এ ভাগ করে।

Parser: token গুলোকে AST (Abstract Syntax Tree) বানায়।

Execution: AST অনুযায়ী code run হয়।

কী ভুল হতে পারে?

ভুল syntax → Tokenizer বুঝতে পারবে না → SyntaxError

Unexpected token → কোড রান হবে না

Example (JS/TS)
/* ============================================================
   Tokenization in JavaScript / TypeScript
   ============================================================ */

// Example code
var x = 10;
function add(a: number, b: number) {
  return a + b;
}
console.log(add(x, 5));

/* ============================================================
   Step 1: Tokenization

   Original code:
   var x = 10;
   function add(a, b) { return a + b; }
   console.log(add(x, 5));

   Tokenized version (simplified):
   [var] [x] [=] [10] [;]
   [function] [add] [(] [a] [,] [b] [)] [{]
     [return] [a] [+] [b] [;]
   [}]
   [console] [.] [log] [(] [add] [(] [x] [,] [5] [)] [)] [;]

   Step 2: Parsing
   - JS engine এই tokens দিয়ে AST বানায়:
     Program
       ├── VariableDeclaration: x = 10
       ├── FunctionDeclaration: add
       └── ExpressionStatement: console.log(add(x,5))

   Step 3: Execution
   - AST অনুযায়ী কোড run হয়
   - Output: 15

   ============================================================
   Notes:
   1️⃣ Tokenization খুব important, কারণ:
      - Syntax validation
      - Code analysis
      - Minification / Linting / Compiler tools
   2️⃣ Mistakes:
      - ভুল syntax → "Unexpected token" error
      - Missing punctuation → JS engine confuse হয়

============================================================ */
