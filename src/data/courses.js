export const COURSE_CATEGORIES = ['هەموو', 'وێب', 'زمانی پرۆگرامسازی', 'داتابەیس', 'ئامراز'];

export const COURSES = [
  {
    id: 'html', name: 'HTML', badge: 'H', color: '#f97316', category: 'وێب', level: 'سەرەتایی',
    description: 'پێکهاتە و ناوەڕۆکی پەڕەی وێب بە تاگ و ئەلیمانتەکانی HTML دروست بکە.',
    topics: ['دەستپێک بە HTML', 'ناونیشان و دەق', 'بەستەر و وێنە', 'لیست و خشتە', 'فۆرم و تێکست‌بۆکس'],
    example: '<h1>سڵاو جیهان!</h1>\n<p>ئەمە یەکەم پەڕەی وێبمە.</p>',
  },
  {
    id: 'css', name: 'CSS', badge: 'C', color: '#3b82f6', category: 'وێب', level: 'سەرەتایی',
    description: 'ڕەنگ، ڕیزبەندی و دیزاینی پەڕەکانی وێب بە CSS کۆنترۆڵ بکە.',
    topics: ['دەستپێک بە CSS', 'ڕەنگ و فۆنت', 'Box Model', 'Flexbox', 'Grid و Responsive'],
    example: 'h1 {\n  color: #2563eb;\n  text-align: center;\n}',
  },
  {
    id: 'javascript', name: 'JavaScript', badge: 'JS', color: '#eab308', category: 'زمانی پرۆگرامسازی', level: 'سەرەتایی',
    description: 'بە JavaScript کاریگەری و هۆشیاری زیاد بکە بە ماڵپەڕەکانت.',
    topics: ['دەستپێک بە JavaScript', 'گۆڕاو و داتا', 'مەرج و لووپ', 'فەنکشن', 'DOM و ڕووداوەکان'],
    example: "const name = 'جیهان';\nconsole.log(`سڵاو ${name}!`);",
  },
  {
    id: 'python', name: 'Python', badge: 'Py', color: '#3b82f6', category: 'زمانی پرۆگرامسازی', level: 'سەرەتایی',
    description: 'زمانێکی ئاسان و بەهێز بۆ ئەپی وێب، داتا و زیرەکی دەستکرد.',
    topics: ['دەستپێک بە Python', 'گۆڕاو و جۆری داتا', 'List و Dictionary', 'مەرج و لووپ', 'فەنکشن و مۆدیول'],
    example: "name = 'جیهان'\nprint(f'سڵاو {name}!')",
  },
  {
    id: 'react', name: 'React', badge: 'Re', color: '#38bdf8', category: 'وێب', level: 'ناوەند',
    description: 'بە کۆمپۆنێنت و state، ڕووکاری وێبی خێرا و گۆڕاو دروست بکە.',
    topics: ['دەستپێک بە React', 'کۆمپۆنێنت و JSX', 'Props', 'State و useState', 'فۆرم و کاریگەرییەکان'],
    example: "function Welcome() {\n  return <h1>سڵاو React!</h1>;\n}",
  },
  {
    id: 'tailwind', name: 'Tailwind CSS', badge: 'Tw', color: '#06b6d4', category: 'وێب', level: 'ناوەند',
    description: 'دیزاینێکی responsive بە utility class ـەکان دروست بکە، بێ نووسینی CSS زۆر.',
    topics: ['دەستپێک بە Tailwind', 'Utility Class ـەکان', 'ڕەنگ و پێوانە', 'Responsive Design', 'Hover و Dark Mode'],
    example: '<button class="rounded-lg bg-blue-600 px-4 py-2 text-white">\n  دەستپێبکە\n</button>',
  },
  {
    id: 'php', name: 'PHP', badge: 'Ph', color: '#8b5cf6', category: 'زمانی پرۆگرامسازی', level: 'سەرەتایی',
    description: 'بنەماکانی PHP بۆ دروستکردنی وێبگەی داینامیک و کارکردن لەگەڵ سێرڤەر.',
    topics: ['دەستپێک بە PHP', 'گۆڕاو و دەرهێنان', 'مەرج و لووپ', 'فەنکشن و Array', 'فۆرمی HTML و PHP'],
    example: "<?php\n$name = 'جیهان';\necho 'سڵاو ' . $name . '!';",
  },
  {
    id: 'csharp', name: 'C#', badge: 'C#', color: '#a78bfa', category: 'زمانی پرۆگرامسازی', level: 'سەرەتایی',
    description: 'بە C# ئەپی وێب، مۆبایل، دێسکتۆپ و یاری دروست بکە.',
    topics: ['دەستپێک بە C#', 'گۆڕاو و جۆری داتا', 'مەرج و لووپ', 'Method و Class', 'List و Object'],
    example: "string name = \"جیهان\";\nConsole.WriteLine($\"سڵاو {name}!\");",
  },
  {
    id: 'typescript', name: 'TypeScript', badge: 'TS', color: '#60a5fa', category: 'زمانی پرۆگرامسازی', level: 'ناوەند',
    description: 'بە جۆرەکان (types) JavaScript ـێکی دڵنیاتر و ئاسانتر بۆ گەشەپێدان بنووسە.',
    topics: ['دەستپێک بە TypeScript', 'جۆری بنەڕەتی', 'Interface و Type', 'Function و Type', 'Class و Generic'],
    example: "interface User {\n  name: string;\n}\nconst user: User = { name: 'Diyar' };",
  },
  {
    id: 'java', name: 'Java', badge: 'Ja', color: '#f87171', category: 'زمانی پرۆگرامسازی', level: 'سەرەتایی',
    description: 'بنەماکانی Java بۆ ئەپی مۆبایل، وێب و سیستەمە گەورەکان فێربە.',
    topics: ['دەستپێک بە Java', 'گۆڕاو و داتا', 'مەرج و لووپ', 'Method', 'Class و Object'],
    example: 'class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello!");\n  }\n}',
  },
  {
    id: 'cpp', name: 'C++', badge: 'C+', color: '#818cf8', category: 'زمانی پرۆگرامسازی', level: 'ناوەند',
    description: 'پرۆگرامسازی خێرا و بەهێز بە C++ و بنەماکانی بیرکردنەوەی کۆمپیوتەری.',
    topics: ['دەستپێک بە C++', 'گۆڕاو و Input/Output', 'مەرج و لووپ', 'Function', 'Array و Vector'],
    example: '#include <iostream>\nint main() {\n  std::cout << "Hello!";\n  return 0;\n}',
  },
  {
    id: 'go', name: 'Go', badge: 'Go', color: '#22d3ee', category: 'زمانی پرۆگرامسازی', level: 'ناوەند',
    description: 'زمانی Go بۆ سێرڤەر و خزمەتگوزارییە خێراکان بەکاربهێنە.',
    topics: ['دەستپێک بە Go', 'گۆڕاو و جۆری داتا', 'Function', 'Struct و Method', 'Goroutine'],
    example: 'package main\nimport "fmt"\nfunc main() {\n  fmt.Println("Hello!")\n}',
  },
  {
    id: 'rust', name: 'Rust', badge: 'Rs', color: '#fb923c', category: 'زمانی پرۆگرامسازی', level: 'ناوەند',
    description: 'بە Rust پرۆگرامێکی خێرا و پارێزراو لە هەڵەی بیرگە دروست بکە.',
    topics: ['دەستپێک بە Rust', 'گۆڕاو و جۆرەکان', 'Ownership', 'Function و Control Flow', 'Struct و Enum'],
    example: 'fn main() {\n    let name = "Rust";\n    println!("Hello, {}!", name);\n}',
  },
  {
    id: 'sql', name: 'SQL', badge: 'DB', color: '#2dd4bf', category: 'داتابەیس', level: 'سەرەتایی',
    description: 'داتابەیس دروست بکە، داتا زیاد بکە و بە پرسیاری SQL بگەڕێ.',
    topics: ['دەستپێک بە SQL', 'SELECT و WHERE', 'INSERT و UPDATE', 'JOIN', 'Table و Relationship'],
    example: "SELECT name, city\nFROM users\nWHERE city = 'هەولێر';",
  },
  {
    id: 'nodejs', name: 'Node.js', badge: 'N', color: '#84cc16', category: 'وێب', level: 'ناوەند',
    description: 'JavaScript لە سێرڤەر بەکاربهێنە و API و ئەپی backend دروست بکە.',
    topics: ['دەستپێک بە Node.js', 'Modules', 'فایل و پڕۆسە', 'HTTP Server', 'API بە Express'],
    example: "import { createServer } from 'node:http';\ncreateServer((req, res) => {\n  res.end('سڵاو!');\n}).listen(3000);",
  },
  {
    id: 'vue', name: 'Vue.js', badge: 'V', color: '#34d399', category: 'وێب', level: 'ناوەند',
    description: 'بە Vue ڕووکارەکانی وێب بە شێوەیەکی سادە و پێکهاتەیی دروست بکە.',
    topics: ['دەستپێک بە Vue', 'Template و Directive', 'Data و Event', 'Component و Props', 'Composition API'],
    example: '<script setup>\nimport { ref } from \'vue\';\nconst count = ref(0);\n</script>',
  },
  {
    id: 'angular', name: 'Angular', badge: 'Ng', color: '#ef4444', category: 'وێب', level: 'پێشکەوتوو',
    description: 'فریم‌وۆرکێکی تەواو بۆ ئەپی وێبی گەورە و پێکهاتەیی فێربە.',
    topics: ['دەستپێک بە Angular', 'Component و Template', 'Data Binding', 'Service و Dependency Injection', 'Routing'],
    example: '@Component({\n  selector: \'app-root\',\n  template: \'<h1>سڵاو Angular!</h1>\'\n})\nexport class AppComponent {}',
  },
  {
    id: 'bootstrap', name: 'Bootstrap', badge: 'B', color: '#a855f7', category: 'وێب', level: 'سەرەتایی',
    description: 'بە کۆمپۆنێنت و grid ـی ئامادە، وێبگەی responsive بە خێرایی دروست بکە.',
    topics: ['دەستپێک بە Bootstrap', 'Grid System', 'ڕەنگ و Typography', 'Button و Card', 'Navbar و Modal'],
    example: '<div class="container">\n  <div class="row">\n    <div class="col">سڵاو Bootstrap!</div>\n  </div>\n</div>',
  },
  {
    id: 'django', name: 'Django', badge: 'Dj', color: '#22c55e', category: 'وێب', level: 'ناوەند',
    description: 'بە Django و Python وێبئەپی دڵنیای خێرا دروست بکە.',
    topics: ['دەستپێک بە Django', 'URL و View', 'Template', 'Model و Database', 'Form و Admin'],
    example: 'from django.http import HttpResponse\n\ndef home(request):\n    return HttpResponse("سڵاو Django!")',
  },
  {
    id: 'laravel', name: 'Laravel', badge: 'Lv', color: '#f87171', category: 'وێب', level: 'ناوەند',
    description: 'بە فریم‌وۆرکی Laravel و PHP وێبئەپی مۆدێرن دروست بکە.',
    topics: ['دەستپێک بە Laravel', 'Route و Controller', 'Blade Template', 'Migration و Model', 'Form و Validation'],
    example: "Route::get('/', function () {\n    return 'سڵاو Laravel!';\n});",
  },
  {
    id: 'mongodb', name: 'MongoDB', badge: 'Mg', color: '#4ade80', category: 'داتابەیس', level: 'سەرەتایی',
    description: 'داتای document ـی MongoDB بخوێنەوە و بەڕێوەیببە.',
    topics: ['دەستپێک بە MongoDB', 'Database و Collection', 'Insert و Find', 'Update و Delete', 'Aggregation'],
    example: "db.users.insertOne({ name: 'Diyar', city: 'Hewler' });\ndb.users.find({ city: 'Hewler' });",
  },
  {
    id: 'git', name: 'Git', badge: 'Gt', color: '#f97316', category: 'ئامراز', level: 'سەرەتایی',
    description: 'گۆڕانکارییەکانی کۆدەکەت بە Git بەڕێوەببە و لەگەڵ تیم هاوکاری بکە.',
    topics: ['دەستپێک بە Git', 'Repository و Commit', 'Branch و Merge', 'Remote و GitHub', 'چارەسەری Conflict'],
    example: 'git init\ngit add .\ngit commit -m "یەکەم commit"',
  },
  {
    id: 'linux', name: 'Linux و Terminal', badge: '$', color: '#facc15', category: 'ئامراز', level: 'سەرەتایی',
    description: 'فەرمانە سەرەکییەکانی ترمیناڵ بۆ بەڕێوەبردنی فایل و سیستەم فێربە.',
    topics: ['دەستپێک بە Terminal', 'فەرمانەکانی فایل', 'Permission', 'پڕۆسە و پەکێج', 'Shell Script'],
    example: 'pwd\nls -la\nmkdir my-project\ncd my-project',
  },
  {
    id: 'docker', name: 'Docker', badge: 'Dk', color: '#38bdf8', category: 'ئامراز', level: 'ناوەند',
    description: 'ئەپەکانت لە container ـدا بڵاو بکەرەوە و ژینگەی کارکردن یەکسان بکە.',
    topics: ['دەستپێک بە Docker', 'Image و Container', 'Dockerfile', 'Volume و Network', 'Docker Compose'],
    example: 'FROM node:20\nWORKDIR /app\nCOPY . .\nCMD ["npm", "start"]',
  },
  {
    id: 'kotlin', name: 'Kotlin', badge: 'Kt', color: '#a78bfa', category: 'زمانی پرۆگرامسازی', level: 'سەرەتایی',
    description: 'زمانی Kotlin بۆ ئەپی Android و پرۆژەکانی JVM بەکاربهێنە.',
    topics: ['دەستپێک بە Kotlin', 'گۆڕاو و Null Safety', 'Function', 'Class و Data Class', 'Collection و Lambda'],
    example: 'fun main() {\n    val name = "جیهان"\n    println("سڵاو $name!")\n}',
  },
  {
    id: 'swift', name: 'Swift', badge: 'Sw', color: '#fb923c', category: 'زمانی پرۆگرامسازی', level: 'سەرەتایی',
    description: 'بنەماکانی Swift فێربە بۆ دروستکردنی ئەپی iPhone و Apple.',
    topics: ['دەستپێک بە Swift', 'گۆڕاو و Constant', 'Function', 'Array و Dictionary', 'Struct و Class'],
    example: 'let name = "جیهان"\nprint("سڵاو \\(name)!")',
  },
  {
    id: 'c', name: 'C', badge: 'C', color: '#94a3b8', category: 'زمانی پرۆگرامسازی', level: 'ناوەند',
    description: 'بنەمای پرۆگرامسازی و بیرگە بە زمانی C فێربە.',
    topics: ['دەستپێک بە C', 'گۆڕاو و printf', 'مەرج و لووپ', 'Function', 'Array و Pointer'],
    example: '#include <stdio.h>\nint main() {\n  printf("Hello!");\n  return 0;\n}',
  },
];

export function getCourseLesson(course, lessonIndex) {
  const title = course.topics[lessonIndex];
  if (lessonIndex === 0) {
    return {
      title,
      description: `لەو وانەیەدا بنەماکانی ${course.name} دەناسیت و دەست دەکەیت بە نووسینی یەکەم کۆدەکەت.`,
    };
  }
  return {
    title,
    description: `ئەم بەشە لە ${course.name}دا گرنگە. بنەماکە تێبگە، نموونەکە بخوێنەوە و بە گۆڕینی کۆدەکە خۆت تاقی بکەرەوە.`,
  };
}
