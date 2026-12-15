// هەر زمانێک: ناو، ڕەنگ، جۆری پیشاندان (html / js / react / null)، فەرمانی ڕەن، و فایلی دەستپێک
export const LANGUAGES = [
  {
    id: 'html', name: 'HTML/CSS', badge: 'H', color: '#f97316', preview: 'html', run: null,
    files: [
      { name: 'index.html', content: `<!doctype html>
<html lang="ckb" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <title>سڵاو</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <div class="card">
    <h1>سڵاو کوردستان!</h1>
    <p>ئەمە ئەنجامی کۆدەکەیە کە بە AI دروستکراوە.</p>
  </div>
</body>
</html>` },
      { name: 'style.css', content: `body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background: #0a0f0e;
  font-family: system-ui, sans-serif;
}
.card {
  padding: 28px 36px;
  border-radius: 16px;
  background: #151f1c;
  color: #eaf2ee;
  text-align: center;
}
h1 { color: #f5b82e; margin: 0 0 8px; }` },
    ],
  },
  {
    id: 'js', name: 'JavaScript', badge: 'JS', color: '#facc15', preview: 'js', run: 'node index.js',
    files: [
      { name: 'index.js', content: `const names = ['هەولێر', 'سلێمانی', 'دهۆک'];

function greet(name) {
  return 'سڵاو لە ' + name + '!';
}

names.forEach(function (n) {
  console.log(greet(n));
});

console.log({ total: names.length });` },
    ],
  },
  {
    id: 'react', name: 'React', badge: 'Re', color: '#38bdf8', preview: 'react', run: 'npm create vite@latest',
    files: [
      { name: 'App.jsx', content: `import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ fontFamily: 'sans-serif', textAlign: 'center', padding: 40 }}>
      <h1>سڵاو کوردستان!</h1>
      <button onClick={() => setCount(count + 1)} style={{ padding: '10px 20px', fontSize: 16 }}>
        کلیک: {count}
      </button>
    </div>
  );
}` },
    ],
  },
  {
    id: 'ts', name: 'TypeScript', badge: 'TS', color: '#60a5fa', preview: 'ts', run: 'npx tsx index.ts',
    files: [{ name: 'index.ts', content: `interface User {
  name: string;
  age: number;
}

const user: User = { name: 'دیار', age: 25 };

console.log('سڵاو ' + user.name);` }],
  },
  {
    id: 'python', name: 'Python', badge: 'Py', color: '#3b82f6', preview: null, run: 'python main.py', runtime: 'python',
    files: [{ name: 'main.py', content: `def greet(name):
    return "سڵاو " + name + "!"


for city in ["هەولێر", "سلێمانی", "دهۆک"]:
    print(greet(city))` }],
  },
  {
    id: 'csharp', name: 'C#', badge: 'C#', color: '#a78bfa', preview: null, runtime: 'remote', run: 'dotnet run',
    files: [{ name: 'Program.cs', content: `using System;

class Program
{
    static void Main()
    {
        string[] cities = { "هەولێر", "سلێمانی", "دهۆک" };
        foreach (var city in cities)
        {
            Console.WriteLine("سڵاو " + city + "!");
        }
    }
}` }],
  },
  {
    id: 'java', name: 'Java', badge: 'Ja', color: '#f87171', preview: null, runtime: 'remote', run: 'javac Main.java && java Main',
    files: [{ name: 'Main.java', content: `public class Main {
    public static void main(String[] args) {
        String[] cities = { "هەولێر", "سلێمانی", "دهۆک" };
        for (String city : cities) {
            System.out.println("سڵاو " + city + "!");
        }
    }
}` }],
  },
  {
    id: 'cpp', name: 'C++', badge: 'C+', color: '#818cf8', preview: null, runtime: 'remote', run: 'g++ main.cpp -o app && ./app',
    files: [{ name: 'main.cpp', content: `#include <iostream>
#include <string>

int main() {
    std::string cities[] = { "Hewler", "Slemani", "Duhok" };
    for (const auto& city : cities) {
        std::cout << "Slaw " << city << "!" << std::endl;
    }
    return 0;
}` }],
  },
  {
    id: 'php', name: 'PHP', badge: 'Ph', color: '#8b5cf6', preview: null, runtime: 'remote', run: 'php index.php',
    files: [{ name: 'index.php', content: `<?php
$cities = ["هەولێر", "سلێمانی", "دهۆک"];

foreach ($cities as $city) {
    echo "سڵاو " . $city . "!\\n";
}` }],
  },
  {
    id: 'go', name: 'Go', badge: 'Go', color: '#22d3ee', preview: null, runtime: 'remote', run: 'go run main.go',
    files: [{ name: 'main.go', content: `package main

import "fmt"

func main() {
	cities := []string{"هەولێر", "سلێمانی", "دهۆک"}
	for _, city := range cities {
		fmt.Println("سڵاو " + city + "!")
	}
}` }],
  },
  {
    id: 'rust', name: 'Rust', badge: 'Rs', color: '#fb923c', preview: null, runtime: 'remote', run: 'rustc main.rs && ./main',
    files: [{ name: 'main.rs', content: `fn main() {
    let cities = ["هەولێر", "سلێمانی", "دهۆک"];
    for city in cities.iter() {
        println!("سڵاو {}!", city);
    }
}` }],
  },
  {
    id: 'sql', name: 'SQL', badge: 'DB', color: '#2dd4bf', preview: 'sql', run: null,
    files: [{ name: 'query.sql', content: `CREATE TABLE cities (
  id INT PRIMARY KEY,
  name VARCHAR(50)
);

INSERT INTO cities (id, name) VALUES (1, 'هەولێر'), (2, 'سلێمانی'), (3, 'دهۆک');

SELECT * FROM cities ORDER BY name;` }],
  },
];

export const getLang = (id) => {
  if (id && typeof id === 'object' && id.id === 'custom' && typeof id.name === 'string') {
    const hasPhp = /(^|[^a-z0-9])php([^a-z0-9]|$)/i.test(id.name);
    const hasBrowserUi = /\b(html|css|tailwind)\b/i.test(id.name);
    return {
      id: 'custom',
      name: id.name,
      badge: '*',
      color: '#f5b82e',
      preview: hasBrowserUi && !hasPhp ? 'html' : null,
      run: null,
      runtime: hasPhp ? 'remote' : null,
      files: [],
    };
  }
  return LANGUAGES.find((l) => l.id === id) ?? LANGUAGES[0];
};
export const cloneFiles = (files) => files.map((f) => ({ ...f }));
