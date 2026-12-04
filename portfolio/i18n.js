/* English <-> Khmer language toggle.
   Every English text on the page is looked up in the KM dictionary below.
   To fix or add a translation, edit the Khmer text on the right-hand side. */
(function(){
  var KM = {
    /* nav */
    "Home":"ទំព័រដើម","About":"អំពីខ្ញុំ","Work ▾":"ស្នាដៃ ▾","Experience":"បទពិសោធន៍",
    "Certificates":"វិញ្ញាបនបត្រ","Education":"ការសិក្សា","Skills":"ជំនាញ","Projects":"គម្រោង",
    "Contact":"ទំនាក់ទំនង","Let's Talk":"ជជែកជាមួយខ្ញុំ",

    /* hero */
    "Available for internships":"ត្រៀមខ្លួនសម្រាប់កម្មសិក្សា",
    "Hello, I'm":"សួស្តី ខ្ញុំគឺ",
    "Third-year Information Technology student at Royal University of Phnom Penh, focusing on web development and software.":
      "និស្សិតឆ្នាំទី៣ផ្នែកព័ត៌មានវិទ្យា នៅសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ ផ្តោតលើការអភិវឌ្ឍវេបសាយ និងកម្មវិធីកុំព្យូទ័រ។",
    "Work →":"ស្នាដៃ →","⬇ Download CV":"⬇ ទាញយក CV","✉ Contact":"✉ ទំនាក់ទំនង",
    "Year 3":"ឆ្នាំទី៣","At university":"នៅសាកលវិទ្យាល័យ","Projects built":"គម្រោងដែលបានបង្កើត","Technologies":"បច្ចេកវិទ្យា",

    /* about */
    "A bit about":"បន្តិចអំពី","who I am":"ខ្ញុំជានរណា",
    "Hello, I'm Veth Socheat, a third-year Information Technology (Computer Science) student at Royal University of Phnom Penh. I'm friendly, responsible, and hardworking, and I enjoy learning new things and working with others.":
      "សួស្តី ខ្ញុំគឺ Veth Socheat ជានិស្សិតឆ្នាំទី៣ផ្នែកព័ត៌មានវិទ្យា (វិទ្យាសាស្ត្រកុំព្យូទ័រ) នៅសាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ។ ខ្ញុំជាមនុស្សរួសរាយរាក់ទាក់ មានទំនួលខុសត្រូវ និងឧស្សាហ៍ព្យាយាម ហើយចូលចិត្តរៀនអ្វីថ្មីៗ និងធ្វើការជាមួយអ្នកដទៃ។",
    "I've built projects with C/C++, Java, and Arduino, and I completed web development training at ANT Technology Training Center. I'm always willing to improve myself and gain experience.":
      "ខ្ញុំបានបង្កើតគម្រោងដោយប្រើ C/C++, Java និង Arduino ហើយបានបញ្ចប់ការបណ្តុះបណ្តាលអភិវឌ្ឍវេបសាយនៅមជ្ឈមណ្ឌលបណ្តុះបណ្តាល ANT Technology។ ខ្ញុំតែងតែមានឆន្ទៈកែលម្អខ្លួនឯង និងស្វែងរកបទពិសោធន៍។",
    "Name:":"ឈ្មោះ:","Role:":"តួនាទី:","IT Student":"និស្សិតព័ត៌មានវិទ្យា",
    "Location:":"ទីតាំង:","Sen Sok, Phnom Penh":"សែនសុខ ភ្នំពេញ","Status:":"ស្ថានភាព:","Available":"ត្រៀមខ្លួនរួចរាល់",
    "Web Development":"ការអភិវឌ្ឍវេបសាយ","HTML, CSS, Bootstrap, and JavaScript.":"HTML, CSS, Bootstrap និង JavaScript។",
    "Software":"កម្មវិធី","C/C++, Java, and OOP projects.":"គម្រោង C/C++, Java និង OOP។",
    "Hardware":"ផ្នែករឹង","Arduino and ESP32 projects.":"គម្រោង Arduino និង ESP32។",
    "Teamwork":"ការធ្វើការជាក្រុម","Team work, leadership, and management.":"ការងារជាក្រុម ភាពជាអ្នកដឹកនាំ និងការគ្រប់គ្រង។",

    /* experience */
    "Project":"បទពិសោធន៍","Hands-on training and projects from my studies.":"ការហ្វឹកហាត់អនុវត្ត និងគម្រោងពីការសិក្សារបស់ខ្ញុំ។",
    "Web Development Training":"ការបណ្តុះបណ្តាលអភិវឌ្ឍវេបសាយ",
    "ANT Technology Training Center | Phnom Penh":"មជ្ឈមណ្ឌលបណ្តុះបណ្តាល ANT Technology | ភ្នំពេញ",
    "Training":"ការបណ្តុះបណ្តាល","2025 – 2026":"២០២៥ – ២០២៦",
    "Completed a coding course focused on web development.":"បានបញ្ចប់វគ្គសិក្សាកូដដែលផ្តោតលើការអភិវឌ្ឍវេបសាយ។",
    "Built the Inventory and Accounting Management web app":"បានបង្កើតវេបកម្មវិធីគ្រប់គ្រងស្តុក និងគណនេយ្យ",
    "Published the project online with a live demo":"បានផ្សព្វផ្សាយគម្រោងតាមអនឡាញជាមួយដេម៉ូផ្ទាល់",
    "Pre-University Scholarship":"អាហារូបករណ៍មុនចូលសាកលវិទ្យាល័យ","Scholarship":"អាហារូបករណ៍","2024 – 2025":"២០២៤ – ២០២៥",
    "Completed a scholarship program in C/C++.":"បានបញ្ចប់កម្មវិធីអាហារូបករណ៍ផ្នែក C/C++។",
    "Completed the Pre-University (2nd) program":"បានបញ្ចប់កម្មវិធីមុនចូលសាកលវិទ្យាល័យ (ជំនាន់ទី២)",
    "Finished all required training and coursework":"បានបញ្ចប់ការបណ្តុះបណ្តាល និងមេរៀនទាំងអស់ដែលតម្រូវ",
    "Developed a Student Record System with C/C++ and OOP":"បានបង្កើតប្រព័ន្ធកត់ត្រាព័ត៌មាននិស្សិតដោយប្រើ C/C++ និង OOP",
    "Information Technology Student":"និស្សិតព័ត៌មានវិទ្យា","Royal University of Phnom Penh":"សាកលវិទ្យាល័យភូមិន្ទភ្នំពេញ",
    "University":"សាកលវិទ្យាល័យ","2024 – Present":"២០២៤ – បច្ចុប្បន្ន",
    "Building software and hardware projects each year of my degree.":"បង្កើតគម្រោងកម្មវិធី និងផ្នែករឹងរៀងរាល់ឆ្នាំនៃការសិក្សាថ្នាក់បរិញ្ញាបត្ររបស់ខ្ញុំ។",
    "Library Management System (C/C++, OOP)":"ប្រព័ន្ធគ្រប់គ្រងបណ្ណាល័យ (C/C++, OOP)",
    "Bank Management System (C/C++, linked list)":"ប្រព័ន្ធគ្រប់គ្រងធនាគារ (C/C++, linked list)",
    "Bank System (Java, database)":"ប្រព័ន្ធធនាគារ (Java, មូលដ្ឋានទិន្នន័យ)",
    "Arduino and ESP32 projects: remote control car, ultrasonic radar, smart dustbin":
      "គម្រោង Arduino និង ESP32៖ ឡានបញ្ជាពីចម្ងាយ រ៉ាដាអ៊ុលត្រាសូនិក និងធុងសំរាមឆ្លាតវៃ",

    /* certificates */
    "My":"វិញ្ញាបនបត្រ","grad:Certificates":"របស់ខ្ញុំ","grad:Experience":"តាមគម្រោង",
    "Certifications that validate my skills and knowledge.":"វិញ្ញាបនបត្រដែលបញ្ជាក់ពីជំនាញ និងចំណេះដឹងរបស់ខ្ញុំ។",
    "C++ Programming":"ការសរសេរកម្មវិធី C++","📅 January 24, 2025":"📅 ២៤ មករា ២០២៥",
    "Completed the 90-hour Pre-University training course (2nd generation): basic syntax, control flow, OOP concepts, algorithms, and a hands-on project.":
      "បានបញ្ចប់វគ្គបណ្តុះបណ្តាលមុនចូលសាកលវិទ្យាល័យ ៩០ម៉ោង (ជំនាន់ទី២)៖ វាក្យសម្ព័ន្ធមូលដ្ឋាន ការគ្រប់គ្រងលំហូរ គំនិត OOP ក្បួនដោះស្រាយ និងគម្រោងអនុវត្តជាក់ស្តែង។",
    "📅 August 21, 2026":"📅 ២១ សីហា ២០២៦",
    "Completed the web development training course from February 2 to August 14, 2026.":
      "បានបញ្ចប់វគ្គបណ្តុះបណ្តាលអភិវឌ្ឍវេបសាយ ចាប់ពីថ្ងៃទី២ កុម្ភៈ ដល់ថ្ងៃទី១៤ សីហា ឆ្នាំ២០២៦។",

    /* education */
    "Education &":"ការសិក្សា និង",
    "My learning journey so far.":"ដំណើរនៃការរៀនសូត្ររបស់ខ្ញុំរហូតមកដល់ពេលនេះ។",
    "Information Technology (Computer Science)":"ព័ត៌មានវិទ្យា (វិទ្យាសាស្ត្រកុំព្យូទ័រ)",
    "Web development coding course":"វគ្គសិក្សាកូដអភិវឌ្ឍវេបសាយ",
    "Scholarship program in C/C++":"កម្មវិធីអាហារូបករណ៍ផ្នែក C/C++",
    "2019 – 2024":"២០១៩ – ២០២៤","High school graduate":"បញ្ចប់ការសិក្សាវិទ្យាល័យ",
    "English (GESL)":"ភាសាអង់គ្លេស (GESL)","Language course":"វគ្គសិក្សាភាសា","Pannasastra University of Cambodia":"សាកលវិទ្យាល័យបញ្ញាសាស្ត្រនៃកម្ពុជា",

    /* skills */
    "Tools I":"ឧបករណ៍ដែលខ្ញុំ","build with":"ប្រើដើម្បីបង្កើត",
    "Languages":"ភាសាសរសេរកម្មវិធី","Hardware & Concepts":"ផ្នែករឹង និងគោលគំនិត","Database":"មូលដ្ឋានទិន្នន័យ",

    /* projects */
    "Featured":"ស្នាដៃ","work":"ពិសេស",
    "All":"ទាំងអស់","Web":"វេប",
    "Inventory & Accounting Management":"ការគ្រប់គ្រងស្តុក និងគណនេយ្យ",
    "A web app for managing inventory and accounting records, built during my web development training.":
      "វេបកម្មវិធីសម្រាប់គ្រប់គ្រងស្តុក និងកំណត់ត្រាគណនេយ្យ ដែលបង្កើតក្នុងអំឡុងវគ្គបណ្តុះបណ្តាលអភិវឌ្ឍវេបសាយរបស់ខ្ញុំ។",
    "Live demo ↗":"មើលដេម៉ូផ្ទាល់ ↗",
    "Library Management System":"ប្រព័ន្ធគ្រប់គ្រងបណ្ណាល័យ",
    "My first-year project: a library system built with C/C++ and object-oriented programming.":
      "គម្រោងឆ្នាំទី១របស់ខ្ញុំ៖ ប្រព័ន្ធបណ្ណាល័យដែលបង្កើតដោយ C/C++ និងការសរសេរកម្មវិធីតម្រង់ទិសវត្ថុ។",
    "Bank Management System":"ប្រព័ន្ធគ្រប់គ្រងធនាគារ",
    "A second-year banking system that uses linked lists to store and manage data.":
      "ប្រព័ន្ធធនាគារឆ្នាំទី២ ដែលប្រើ linked list ដើម្បីរក្សាទុក និងគ្រប់គ្រងទិន្នន័យ។",
    "Bank System":"ប្រព័ន្ធធនាគារ",
    "A banking application connected to a database, written in Java.":"កម្មវិធីធនាគារភ្ជាប់ជាមួយមូលដ្ឋានទិន្នន័យ សរសេរដោយ Java។",
    "Student Record System":"ប្រព័ន្ធកត់ត្រាព័ត៌មាននិស្សិត",
    "A system for recording student information, developed during my scholarship program.":
      "ប្រព័ន្ធសម្រាប់កត់ត្រាព័ត៌មាននិស្សិត ដែលបង្កើតក្នុងអំឡុងកម្មវិធីអាហារូបករណ៍របស់ខ្ញុំ។",
    "Remote Control Car":"ឡានបញ្ជាពីចម្ងាយ","A remote-controlled car built with an Arduino board.":"ឡានបញ្ជាពីចម្ងាយដែលបង្កើតដោយបន្ទះ Arduino។",
    "Ultrasonic Radar":"រ៉ាដាអ៊ុលត្រាសូនិក","A radar that detects nearby objects using an ultrasonic sensor.":
      "រ៉ាដាដែលរកឃើញវត្ថុនៅជិតៗដោយប្រើឧបករណ៍ចាប់សញ្ញាអ៊ុលត្រាសូនិក។",
    "Smart Dustbin":"ធុងសំរាមឆ្លាតវៃ","A smart dustbin controlled by an ESP32 microcontroller.":"ធុងសំរាមឆ្លាតវៃដែលគ្រប់គ្រងដោយមីក្រូកុងត្រូលឡែរ ESP32។",

    /* contact */
    "Let's":"តោះ","build something":"បង្កើតអ្វីមួយជាមួយគ្នា",
    "Have a project or internship in mind? Drop me a message.":"មានគម្រោង ឬកម្មសិក្សានៅក្នុងចិត្តទេ? សូមផ្ញើសារមកខ្ញុំ។",
    "Email":"អ៊ីមែល","Phone":"ទូរស័ព្ទ","Location":"ទីតាំង","Find me on":"ស្វែងរកខ្ញុំនៅលើ",
    "Name":"ឈ្មោះ","Subject":"ប្រធានបទ","Message":"សារ","Send Message ➤":"ផ្ញើសារ ➤",
    "© 2026 Veth Socheat. All rights reserved.":"© ២០២៦ Veth Socheat។ រក្សាសិទ្ធិគ្រប់យ៉ាង។"
  };

  /* attributes (placeholder, aria-label, alt) */
  var KM_ATTR = {
    "Your name":"ឈ្មោះរបស់អ្នក","Project inquiry":"សំណួរអំពីគម្រោង","Tell me about your project...":"ប្រាប់ខ្ញុំអំពីគម្រោងរបស់អ្នក...",
    "Toggle theme":"ប្តូរពណ៌ផ្ទៃ","Main":"ម៉ឺនុយមេ","Menu":"ម៉ឺនុយ",
    "Portrait of Veth Socheat":"រូបថតរបស់ Veth Socheat",
    "C++ Programming certificate from CSTAD":"វិញ្ញាបនបត្រការសរសេរកម្មវិធី C++ ពី CSTAD",
    "HTML5, CSS3 and Bootstrap certificate from ANT":"វិញ្ញាបនបត្រ HTML5, CSS3 និង Bootstrap ពី ANT",
    "Open C++ Programming certificate from CSTAD full size":"បើកវិញ្ញាបនបត្រការសរសេរកម្មវិធី C++ ពី CSTAD ទំហំពេញ",
    "Open HTML5, CSS3 and Bootstrap certificate from ANT full size":"បើកវិញ្ញាបនបត្រ HTML5, CSS3 និង Bootstrap ពី ANT ទំហំពេញ"
  };
  var ATTRS = ['placeholder','aria-label','alt'];
  var TYPED = {
    en:['Web Development','C/C++ & OOP','Arduino & IoT'],
    km:['ការអភិវឌ្ឍវេបសាយ','C/C++ & OOP','Arduino & IoT']
  };
  var KEY = 'lang';

  function textNodes(){
    var out=[],w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
      var p=n.parentNode&&n.parentNode.nodeName;
      return (p==='SCRIPT'||p==='STYLE'||!n.nodeValue.trim())?NodeFilter.FILTER_REJECT:NodeFilter.FILTER_ACCEPT}});
    while(w.nextNode())out.push(w.currentNode);
    return out;
  }

  function apply(lang){
    var km=lang==='km';
    document.documentElement.lang=km?'km':'en';

    textNodes().forEach(function(n){
      if(n.__en===undefined)n.__en=n.nodeValue;
      var en=n.__en,key=en.trim(),lead=en.match(/^\s*/)[0],trail=en.match(/\s*$/)[0];
      var pe=n.parentNode,gk=(pe&&pe.classList&&pe.classList.contains('grad')&&KM['grad:'+key]!==undefined)?'grad:'+key:key;
      n.nodeValue=(km&&KM[gk]!==undefined)?lead+KM[gk]+trail:en;
    });

    document.querySelectorAll('[placeholder],[aria-label],[alt]').forEach(function(el){
      ATTRS.forEach(function(a){
        if(!el.hasAttribute(a))return;
        var store='data-en-'+a;
        if(!el.hasAttribute(store))el.setAttribute(store,el.getAttribute(a));
        var en=el.getAttribute(store);
        el.setAttribute(a,(km&&KM_ATTR[en]!==undefined)?KM_ATTR[en]:en);
      });
    });

    if(window.setTypedWords)window.setTypedWords(TYPED[km?'km':'en']);

    var b=document.getElementById('lang');
    if(b){
      b.textContent=km?'EN':'KH';
      b.setAttribute('aria-label',km?'Switch to English':'ប្តូរទៅភាសាខ្មែរ');
      b.title=b.getAttribute('aria-label');
    }
    try{localStorage.setItem(KEY,lang)}catch(e){}
  }

  function current(){try{return localStorage.getItem(KEY)==='km'?'km':'en'}catch(e){return 'en'}}

  var btn=document.getElementById('lang');
  if(btn)btn.onclick=function(){apply(document.documentElement.lang==='km'?'en':'km')};
  if(current()==='km')apply('km');
})();
