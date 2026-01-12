const questionBank = [
    {
        id: 1,
        question: "The Internet is best described as:",
        options: ["A single large computer", "A collection of computers connected via networks", "A software program", "A database of HTML files"],
        answer: 1
    },
    {
        id: 2,
        question: "What tells a browser how to display information?",
        options: ["HTTP", "HTML", "FTP", "URL"],
        answer: 1
    },
    {
        id: 3,
        question: "Computers that store files and serve requests are called:",
        options: ["Clients", "Browsers", "Servers", "Modems"],
        answer: 2
    },
    {
        id: 4,
        question: "In the URL 'http://www.google.com', the 'http' portion represents the:",
        options: ["Domain", "Path", "Scheme", "Host"],
        answer: 2
    },
    {
        id: 5,
        question: "Which standard port is used for HTTP?",
        options: ["21", "80", "443", "25"],
        answer: 1
    },
    {
        id: 6,
        question: "A URL that points to a file relative to the current page is known as a:",
        options: ["Absolute URL", "Relative URL", "Dynamic URL", "Static URL"],
        answer: 1
    },
    {
        id: 7,
        question: "Which of these is a Client-Side scripting language?",
        options: ["PHP", "JavaScript", "ASP", "JSP"],
        answer: 1
    },
    {
        id: 8,
        question: "Where does Server-Side code execute?",
        options: ["In the user's browser", "On the Web Server", "On the local hard drive", "Inside the monitor"],
        answer: 1
    },
    {
        id: 9,
        question: "Which of the following is NOT a Server-Side language?",
        options: ["PHP", "Ruby", "HTML", "Java"],
        answer: 2
    },
    {
        id: 10,
        question: "What is a key advantage of Server-Side scripting?",
        options: ["Immediate visual effects", "No server load", "Connecting to databases", "Offline functionality"],
        answer: 2
    },
    {
        id: 11,
        question: "In the HTTP request model, who initiates the request?",
        options: ["The Server", "The Database", "The Client", "The Network"],
        answer: 2
    },
    {
        id: 12,
        question: "CGI stands for:",
        options: ["Common Gateway Interface", "Computer Graphics Interface", "Central Gate Internet", "Common Global Internet"],
        answer: 0
    },
    {
        id: 13,
        question: "Web applications are designed for interaction between:",
        options: ["Machine and Machine", "Human and Machine", "Network and Server", "Database and File"],
        answer: 1
    },
    {
        id: 14,
        question: "Web Services primarily enable communication between:",
        options: ["Humans", "Machines (Applications)", "Browsers", "Keyboards"],
        answer: 1
    },
    {
        id: 15,
        question: "Which protocol is used by XML-RPC for transport?",
        options: ["FTP", "SMTP", "HTTP", "SNMP"],
        answer: 2
    },
    {
        id: 16,
        question: "WSDL stands for:",
        options: ["Web Services Description Language", "Web Standard Data Link", "World System Description Logic", "Web Server Design Language"],
        answer: 0
    },
    {
        id: 17,
        question: "Which of these is an example of a Collaborative Web Application?",
        options: ["Amazon", "Etherpad", "Google Search", "CNN.com"],
        answer: 1
    },
    {
        id: 18,
        question: "Social Networking sites focus on:",
        options: ["Selling products", "Building online communities", "Providing news only", "Database management"],
        answer: 1
    },
    {
        id: 19,
        question: "Which tag defines the main content area of an HTML document?",
        options: ["<head>", "<title>", "<body>", "<html>"],
        answer: 2
    },
    {
        id: 20,
        question: "Which tag creates the largest level heading?",
        options: ["<h6>", "<heading>", "<h1>", "<head>"],
        answer: 2
    },
    {
        id: 21,
        question: "Which tag creates a paragraph?",
        options: ["<p>", "<para>", "<text>", "<pg>"],
        answer: 0
    },
    {
        id: 22,
        question: "What tag is used for a line break?",
        options: ["<lb>", "<br />", "<break>", "<ln>"],
        answer: 1
    },
    {
        id: 23,
        question: "An unordered list uses which tag?",
        options: ["<ol>", "<ul>", "<list>", "<dl>"],
        answer: 1
    },
    {
        id: 24,
        question: "In <a href='index.html'>, 'href' is an:",
        options: ["Element", "Tag", "Attribute", "Value"],
        answer: 2
    },
    {
        id: 25,
        question: "Which attribute specifies the URL for an image?",
        options: ["href", "link", "src", "source"],
        answer: 2
    },
    {
        id: 26,
        question: "The 'alt' attribute in an image tag is used for:",
        options: ["Alternative text", "Aligning text", "Alerting users", "Animating images"],
        answer: 0
    },
    {
        id: 27,
        question: "Which tag defines a single cell (data) in a table?",
        options: ["<tr>", "<th>", "<td>", "<table>"],
        answer: 2
    },
    {
        id: 28,
        question: "Which form method sends data appended to the URL?",
        options: ["POST", "GET", "SEND", "SUBMIT"],
        answer: 1
    },
    {
        id: 29,
        question: "Which input type creates a text box?",
        options: ["type='box'", "type='text'", "type='string'", "type='input'"],
        answer: 1
    },
    {
        id: 30,
        question: "To create a drop-down list, which tag is used?",
        options: ["<list>", "<input>", "<select>", "<option>"],
        answer: 2
    },
    {
        id: 31,
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Syntax"],
        answer: 1
    },
    {
        id: 32,
        question: "In 'p { color: red; }', 'p' is the:",
        options: ["Selector", "Property", "Value", "Declaration"],
        answer: 0
    },
    {
        id: 33,
        question: "Which property changes the background color?",
        options: ["color", "bgcolor", "background-color", "back-color"],
        answer: 2
    },
    {
        id: 34,
        question: "Internal CSS is defined within which element?",
        options: ["<script>", "<style>", "<css>", "<link>"],
        answer: 1
    },
    {
        id: 35,
        question: "Which property creates space INSIDE the border?",
        options: ["Margin", "Padding", "Spacing", "Border"],
        answer: 1
    },
    {
        id: 36,
        question: "Which property creates space OUTSIDE the border?",
        options: ["Margin", "Padding", "Spacing", "Border"],
        answer: 0
    },
    {
        id: 37,
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "dim", "int", "string"],
        answer: 0
    },
    {
        id: 38,
        question: "Which function shows a pop-up alert box?",
        options: ["msg()", "popup()", "alert()", "prompt()"],
        answer: 2
    },
    {
        id: 39,
        question: "How do you write a single-line comment in JS?",
        options: ["<!-- This is a comment -->", "// This is a comment", "/* This is a comment */", "# This is a comment"],
        answer: 1
    },
    {
        id: 40,
        question: "Which method is used to add an item to the end of an array?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        answer: 0
    },
    {
        id: 41,
        question: "The 'onclick' attribute is an example of an:",
        options: ["Event", "Element", "Style", "Operator"],
        answer: 0
    },
    {
        id: 42,
        question: "Where is the best place to link external JS files for performance?",
        options: ["Inside <title>", "Before </body>", "Inside <head>", "Inside <style>"],
        answer: 1
    },
    {
        id: 43,
        question: "What does PHP stand for?",
        options: ["Personal Home Page", "PHP: Hypertext Preprocessor", "Private Home Processor", "Public Hypertext Page"],
        answer: 1
    },
    {
        id: 44,
        question: "PHP variables must start with which character?",
        options: ["&", "@", "$", "%"],
        answer: 2
    },
    {
        id: 45,
        question: "Which statement outputs text in PHP?",
        options: ["print_ln", "echo", "write", "out"],
        answer: 1
    },
    {
        id: 46,
        question: "PHP code is executed on the:",
        options: ["Client", "Browser", "Server", "Network"],
        answer: 2
    },
    {
        id: 47,
        question: "Which character ends a PHP statement?",
        options: [".", ";", ":", ","],
        answer: 1
    },
    {
        id: 48,
        question: "Which array retrieves data from a form using method='post'?",
        options: ["$_GET", "$_POST", "$_REQUEST", "$_FORM"],
        answer: 1
    },
    {
        id: 49,
        question: "Concurrency refers to:",
        options: ["Sequential execution", "Multiple activities happening at the same time", "Single-threaded processing", "Database storage"],
        answer: 1
    },
    {
        id: 50,
        question: "A lightweight process is commonly called a:",
        options: ["Thread", "Core", "Program", "Script"],
        answer: 0
    },
    {
        id: 51,
        question: "Which state means a thread is waiting for a resource?",
        options: ["Running", "Ready", "Blocked", "New"],
        answer: 2
    },
    {
        id: 52,
        question: "In Java, which method starts a thread?",
        options: ["run()", "init()", "start()", "go()"],
        answer: 2
    },
    {
        id: 53,
        question: "Which is a benefit of concurrency?",
        options: ["Slower performance", "Increased throughput", "Less complexity", "Sequential processing"],
        answer: 1
    },
    {
        id: 54,
        question: "A race condition occurs when:",
        options: ["Threads access shared data without synchronization", "Threads run one by one", "A database is full", "The network is slow"],
        answer: 0
    },
    {
        id: 55,
        question: "Website Maintenance ensures:",
        options: ["Operational integrity", "Faster internet", "Cheaper hosting", "More users"],
        answer: 0
    },
    {
        id: 56,
        question: "Checking for broken links is part of:",
        options: ["Quality Assurance", "Content Creation", "Marketing", "Design"],
        answer: 0
    },
    {
        id: 57,
        question: "Who is responsible for content updates?",
        options: ["The Editor/Publisher", "The Server Admin", "The Network Engineer", "The ISP"],
        answer: 0
    },
    {
        id: 58,
        question: "Feedback Monitoring involves:",
        options: ["Managing communication with visitors", "Checking server cables", "Designing logos", "Writing HTML"],
        answer: 0
    },
    {
        id: 59,
        question: "A 'Page Impression' counts:",
        options: ["Unique visitors", "A successful page load", "A server crash", "A file download"],
        answer: 1
    },
    {
        id: 60,
        question: "Transactional websites rely heavily on:",
        options: ["Static HTML", "Databases", "Images only", "Text files"],
        answer: 1
    }
];