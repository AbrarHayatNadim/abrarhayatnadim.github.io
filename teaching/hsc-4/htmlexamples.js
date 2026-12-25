window.HTML_EXAMPLES = [
 {
  "file": "01_structure.html",
  "title": "My first HTML page",
  "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>My first HTML page</title>\n</head>\n<body>\n  Hello World!\n</body>\n</html>\n"
 },
 {
  "file": "02_headings_paragraphs.html",
  "title": "Headings and paragraphs",
  "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>Headings and paragraphs</title>\n</head>\n<body>\n  <h1>Our College</h1>\n  <h2>About us</h2>\n  <p>We are a higher secondary college in Dhaka. This is paragraph one.</p>\n  <p>This is paragraph two.<br>This line starts after a line break.</p>\n  <hr>\n  <h3>Contact</h3>\n  <p>Phone: 01XXXXXXXXX</p>\n</body>\n</html>\n"
 },
 {
  "file": "03_text_formatting.html",
  "title": "Text formatting",
  "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>Text formatting</title>\n</head>\n<body>\n  <p>This is <b>bold</b>, this is <i>italic</i> and this is <u>underlined</u>.</p>\n  <p>(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></p>\n  <p>Water is H<sub>2</sub>O.</p>\n  <p><strong>Strong</strong> means important; <em>em</em> means emphasis.</p>\n  <!-- This is a comment: the browser does not show it -->\n</body>\n</html>\n"
 },
 {
  "file": "04_lists.html",
  "title": "Lists",
  "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>Lists</title>\n</head>\n<body>\n  <h3>Divisions of Bangladesh</h3>\n  <ul type=\"square\">\n    <li>Dhaka</li>\n    <li>Chattogram</li>\n    <li>Sylhet\n      <ul type=\"circle\">\n        <li>Sunamganj</li>\n        <li>Habiganj</li>\n      </ul>\n    </li>\n  </ul>\n  <h3>Merit list (starting from roll 21)</h3>\n  <ol type=\"1\" start=\"21\">\n    <li>Nayeem</li>\n    <li>Rohini</li>\n  </ol>\n  <ol type=\"I\"><li>Roman one</li><li>Roman two</li></ol>\n</body>\n</html>\n"
 },
 {
  "file": "05_links_images.html",
  "title": "Links and images",
  "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>Links and images</title>\n</head>\n<body>\n  <p><a href=\"http://www.dhakadiv.gov.bd/\">Dhaka division website</a></p>\n  <p><a href=\"https://www.google.com\" target=\"_blank\">Google (opens in a new tab)</a></p>\n  <img src=\"ict.jpg\" alt=\"ICT logo\" width=\"200\" height=\"200\">\n  <!-- An image that is also a link -->\n  <a href=\"https://www.google.com\"><img src=\"ict.jpg\" alt=\"Go to Google\" width=\"100\" height=\"100\"></a>\n</body>\n</html>\n"
 },
 {
  "file": "06_table_bill.html",
  "title": "Bill summary",
  "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>Bill summary</title>\n</head>\n<body>\n  <table border=\"1\" cellspacing=\"0\" cellpadding=\"4\">\n    <caption>Bill Summary</caption>\n    <thead>\n      <tr>\n        <th rowspan=\"2\">Month</th>\n        <th colspan=\"3\">Bills</th>\n      </tr>\n      <tr><th>Electricity</th><th>Water</th><th>Gas</th></tr>\n    </thead>\n    <tbody>\n      <tr><td>January</td><td>809</td><td>600</td><td>850</td></tr>\n      <tr><td>February</td><td>955</td><td>720</td><td>790</td></tr>\n      <tr><td>March</td><td>1123</td><td>812</td><td>775</td></tr>\n    </tbody>\n  </table>\n</body>\n</html>\n"
 },
 {
  "file": "07_bangla.html",
  "title": "বাংলা ওয়েবপেজ",
  "code": "<!DOCTYPE html>\n<html lang=\"bn\">\n<head>\n  <meta charset=\"utf-8\">\n  <title>বাংলা ওয়েবপেজ</title>\n</head>\n<body>\n  <h1>আমার কলেজ</h1>\n  <p>তথ্য ও যোগাযোগ প্রযুক্তি আমাদের জীবন সহজ করেছে।</p>\n</body>\n</html>\n"
 },
 {
  "file": "08_div_css.html",
  "title": "div, span and CSS",
  "code": "<!DOCTYPE html>\n<html>\n<head>\n  <title>div, span and CSS</title>\n  <style>\n    div { width: 110px; height: 90px; float: left; margin: 8px; padding: 10px;\n          font-family: sans-serif; border-radius: 6px; text-align: center; }\n    .pink { background-color: pink; color: darkred; }\n    .green { background-color: paleturquoise; color: forestgreen; }\n    .blue { background-color: lightskyblue; color: royalblue; }\n  </style>\n</head>\n<body>\n  <p>This is black text, but <span style=\"color: red;\">this part is red</span>.</p>\n  <div class=\"pink\">Hello there!</div>\n  <div class=\"green\">How are you?</div>\n  <div class=\"blue\">Nice to meet you!</div>\n</body>\n</html>\n"
 },
 {
  "file": "09_college_site.html",
  "title": "Welcome to ABC College",
  "code": "<!DOCTYPE html>\n<html>\n<head>\n  <meta charset=\"utf-8\">\n  <title>Welcome to ABC College</title>\n</head>\n<body>\n  <h1>ABC College, Dhaka</h1>\n  <img src=\"college.jpg\" alt=\"College building\" width=\"300\" height=\"200\">\n  <p><a href=\"notice.html\">Notice board</a> | <a href=\"result.html\">Results</a></p>\n  <h2>Subjects</h2>\n  <table border=\"1\" cellpadding=\"5\">\n    <tr><th>Serial</th><th>Subject</th></tr>\n    <tr><td>1</td><td>Bangla</td></tr>\n    <tr><td>2</td><td>English</td></tr>\n    <tr><td>3</td><td>Mathematics</td></tr>\n    <tr><td>4</td><td>Accounting</td></tr>\n  </table>\n</body>\n</html>\n"
 }
];
