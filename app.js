
const projects = [

    // SOFTWARE DEVELOPMENT

    ['Sew Organized',
    'Software Development',
    'A web application designed to help users organize sewing projects, track alterations, and save future project ideas.',
    ['HTML','CSS','JavaScript','GitHub','Google Cloud','Nginx'],
    'Design and develop a web application for organizing sewing projects and alterations.',
    'Developed navigation, sign-in and administration pages, project entry forms, and client-side functionality. Deployed the application using Google Cloud with Nginx and HTTPS.',
    'https://github.com/annamcferrin/sew-organized',
    'https://anna.barrycumbie.com/',
    ''],

    // THREAT ANALYSIS

    ['Automated Threat Detection & Firewall Management',
'Threat Analysis',
'A cybersecurity project focused on identifying suspicious network activity through Apache log analysis and proposed security automation.',
['Python','Apache','Linux','UFW','Log Analysis','Crontab'],
'Analyze web server logs to identify suspicious activity and propose an automated defensive response.',
'Identified ten suspicious IP addresses, evaluated potential security risks, and used AI-assisted programming to propose automated threat detection and firewall management.',
'','','assets/projects/threat-detection-report.pdf'],

    // APPLICATION SECURITY

    ['Web Application Vulnerability Testing',
'Application Security',
'Hands-on penetration testing and vulnerability assessments conducted within authorized cybersecurity training environments.',
['Burp Suite','WebGoat','PortSwigger','SQL Injection','SSRF','Authentication','OS Command Injection','File Upload'],
'Evaluate common web application vulnerabilities through structured test case planning and execution.',
'Performed security testing, analyzed HTTP requests and responses, identified vulnerabilities, and documented expected results, actual results, and pass/fail outcomes.',
'','',
[
    ['Authentication Test Cases','assets/projects/authentication-testing.pdf'],
    ['SQL Injection Test Cases','assets/projects/sql-injection-testing.pdf'],
    ['OS Command Injection & File Upload Test Cases','assets/projects/command-injection-file-upload-testing.pdf'],
    ['SSRF Test Cases','assets/projects/ssrf-testing.pdf']
]],

    // DIGITAL FORENSICS

    ['Rhino Hunt Investigation',
    'Digital Forensics',
    'A simulated digital forensics investigation involving network traffic analysis, deleted file recovery, and digital evidence examination.',
    ['Wireshark','Autopsy','Network Analysis','Digital Forensics','Evidence Recovery'],
    'Investigate the DFRWS 2005 Rhino Hunt dataset to recover digital evidence and reconstruct activities using network captures and a USB disk image.',
    'Analyzed FTP traffic, recovered deleted images and documents, examined metadata, identified evidence of data destruction, and documented investigative findings.',
    '','','assets/projects/rhino-hunt-report.pdf'],

    // CLOUD INFRASTRUCTURE

    ['Google Cloud Infrastructure & Secure Web Deployment',
    'Cloud Infrastructure',
    'A cloud infrastructure project involving virtual machine configuration, secure web hosting, and HTTPS implementation.',
    ['Google Cloud','Linux','Nginx','Node.js','HTTPS/TLS','SSH','DNS'],
    'Deploy a web application on a Google Cloud virtual machine and establish secure communication through HTTPS.',
    'Configured cloud infrastructure, established SSH access, configured firewall rules, implemented an Nginx reverse proxy, installed a Let’s Encrypt TLS certificate, and tested secure website accessibility.',
    '',
    'https://anna.barrycumbie.com/',
    'assets/projects/cloud-deployment-report.pdf'],

    // APPLICATION SECURITY

    ['Java Tournament Management & Secure Coding',
'Application Security',
'A Java tournament information application enhanced through security analysis and defensive programming.',
['Java','HashMap','ArrayList','CSV','Input Validation','Secure Coding'],
'Develop a tournament information application and evaluate its source code for security and reliability weaknesses.',
'Implemented team data processing and lookup functionality, then improved input validation, duplicate handling, CSV column checks, exception handling, and resource management.',
'https://github.com/annamcferrin/java-tournament-security',
'',
'assets/projects/tournament-security-report.pdf'],

   

    // DIGITAL FORENSICS

    ['USB Forensics & Password Security',
    'Digital Forensics',
    'A simulated corporate cybersecurity investigation involving deleted file recovery, Linux password hash analysis, and examination of suspicious Python scripts.',
    ['FTK Imager','Linux','Python','Digital Forensics','Password Security'],
    'Examine a forensic USB disk image to identify potentially malicious files, recover deleted evidence, and determine the suspect’s likely intentions.',
    'Recovered deleted files, analyzed Linux password hashes, examined Python scripts, identified evidence consistent with attempted password cracking, and documented potential organizational security risks.',
    '','','assets/projects/usb-forensics-report.pdf'],

    ['Network Traffic & IP Reputation Analysis',
    'Digital Forensics',
    'A network security investigation involving live packet capture, public IP identification, and IP reputation analysis.',
    ['Wireshark','MXToolbox','WHOIS','IPv4','Threat Intelligence'],
    'Capture and analyze network traffic to identify public IP endpoints and investigate potential security concerns.',
    'Analyzed IPv4 endpoints, investigated five public IP addresses, identified registered organizations, evaluated blacklist status, and documented network security findings.',
    '','','assets/projects/network-traffic-report.pdf'],

    // THREAT ANALYSIS

    ['MITRE ATT&CK Threat Analysis & Mitigation',
'Threat Analysis',
'An analysis of cybersecurity threats and defensive strategies using the MITRE ATT&CK framework.',
['MITRE ATT&CK','Threat Intelligence','Risk Management','Security Controls','Network Security'],
'Evaluate adversary techniques and identify appropriate organizational security controls.',
'Analyzed public-facing application exploitation, compromised accounts, encrypted command and control channels, and corresponding mitigation strategies. Evaluated defensive measures including multi-factor authentication, software patching, and network monitoring.',
'',
'',
'assets/projects/mitre-attack-report.pdf'],

    // SOFTWARE DEVELOPMENT

    ['REST API Integration & Data Analysis',
'Software Development',
'An API integration project involving structured data retrieval and analysis using the YouTube Data API.',
['REST API','JSON','Postman','HTTP','YouTube Data API','Google Cloud','Data Analysis'],
'Retrieve and analyze structured data through API requests while evaluating API security considerations.',
'Configured API requests in Postman, examined JSON responses, retrieved engagement statistics for five cybersecurity videos, compared results, and evaluated API security considerations.',
'',
'',
'assets/projects/youtube-api-report.pdf'],

['Java Banking System',
'Software Development',
'An object-oriented banking simulation involving account management and financial transaction logic.',
['Java','OOP','Collections','File I/O','Encapsulation','Data Processing'],
'Develop a Java application that models bank accounts and basic financial operations.',
'Implemented account management, file-based data processing, balance tracking, and simulated transfers between checking and savings accounts. Successfully compiled and tested the application using sample data.',
'https://github.com/annamcferrin/java-banking-system',
'',
''],


    ['Technology Inventory Management',
'Software Development',
'An object-oriented Java application designed to model, organize, and process technology inventory records.',
['Java','Inheritance','Comparable','LinkedList','Collections','OOP','CSV'],
'Model technology inventory items using object-oriented programming principles and structured data processing.',
'Developed item attributes, accessor and mutator methods, inventory collection management, object comparison logic, equality methods, and hash code functionality. Successfully compiled and tested the application using sample equipment data.',
'https://github.com/annamcferrin/java-inventory-management',
'',
''],

    ['Summit Gaming System',
'Software Development',
'An object-oriented Java application designed to model gamers, tournament hosts, and game management operations.',
['Java','Inheritance','ArrayList','Encapsulation','Collections','OOP'],
'Apply object-oriented programming principles to a gaming management application.',
'Developed class relationships, game collection management, duplicate prevention, and game addition and removal functionality. Successfully compiled and tested the application, including successful and rejected operations.',
'https://github.com/annamcferrin/java-summit-gaming',
'',
''],
    ['Object-Oriented Software Design & UML',
    'Software Development',
    'A collection of Java software design exercises involving podcast management and event scheduling models.',
    ['Java','UML','Encapsulation','Constructors','Class Design'],
    'Apply UML class diagrams and object-oriented programming concepts to structured software design.',
    'Worked with class relationships, private attributes, overloaded constructors, accessor and mutator methods, and object-oriented application design.',
    'https://github.com/annamcferrin/java-oop-design','',''],

    // DATABASE DEVELOPMENT

   ['Relational Database Design & Data Modeling',
'Database Development',
'Relational database design projects modeling entertainment and pet grooming business operations.',
['SQL','ERD','Data Modeling','Relational Databases','Primary Keys','Foreign Keys','Cardinality'],
'Translate business requirements into structured relational database models.',
'Developed the NextFlix database model and collaborated on the PupCutters database design, applying entity relationships, primary keys, foreign keys, and cardinality to support business operations.',
'',
'',
[
    ['NextFlix Database ERD','assets/projects/nextflix-erd.pdf'],
    ['PupCutters Database ERD','assets/projects/pupcutters-erd.pdf']
]],
['SQL Query Development & Data Analysis',
'Database Development',
'A relational database querying project focused on retrieving and analyzing structured data.',
['SQL','MariaDB','JOIN','UNION','COUNT','GROUP BY','Data Aggregation'],
'Develop SQL queries to retrieve, combine, and summarize information across relational database tables.',
'Executed inner joins, left joins, right joins, UNION operations, COUNT functions, and GROUP BY queries using MariaDB. Identified unmatched records and analyzed student enrollment data.',
'',
'',
'assets/projects/sql-query-report.pdf']
];

// CATEGORY COLORS

const colors = {
    'Software Development': ['#dbe7df','#426854'],
    'Digital Forensics': ['#d7e2e9','#3c6279'],
    'Cloud Infrastructure': ['#e4e0cf','#73623e'],
    'Application Security': ['#e3dce8','#635072'],
    'Threat Analysis': ['#eaded8','#875b48'],
    'Database Development': ['#dce4d5','#526b43']
};


// CATEGORY ICONS

const icons = {
    'Software Development':
        '<rect x="100" y="28" width="160" height="92" rx="7"/><path d="M100 48h160m-99 20-13 11 13 11m38-22 13 11-13 11m-11-26-12 30"/>',

    'Digital Forensics':
        '<circle cx="170" cy="65" r="35"/><path d="m195 90 35 35M148 65h12l8-15 10 30 8-15h9"/>',

    'Cloud Infrastructure':
        '<rect x="119" y="22" width="122" height="34" rx="4"/><rect x="119" y="63" width="122" height="34" rx="4"/><path d="M130 39h8m-8 41h8m42 17v20m-46 0h92"/>',

    'Application Security':
        '<path d="M180 20 228 38v36c0 30-48 55-48 55s-48-25-48-55V38z"/><rect x="165" y="59" width="30" height="27" rx="4"/><path d="M171 59v-8a9 9 0 0 1 18 0v8"/>',

    'Threat Analysis':
        '<circle cx="180" cy="74" r="48"/><circle cx="180" cy="74" r="30"/><circle cx="180" cy="74" r="12"/><path d="M180 74l34-34M180 15v11M180 122v11M121 74h11M228 74h11"/>',

    'Database Development':
        '<ellipse cx="180" cy="35" rx="53" ry="17"/><path d="M127 35v76c0 23 106 23 106 0V35M127 60c0 23 106 23 106 0M127 85c0 23 106 23 106 0"/>'
};


// PROJECT ELEMENTS

const list = document.querySelector('#project-list');
const filters = document.querySelector('.filters');
const dialog = document.querySelector('#detail');


// GENERATE PROJECT CARDS

projects.forEach((p) => {

    const card = document.createElement('article');

    card.className = 'project';
    card.dataset.category = p[1];

    let [bg,fg] = colors[p[1]];

    card.innerHTML = `
        <div class="visual" style="--bg:${bg};--fg:${fg}">
            <svg viewBox="0 0 360 148" aria-hidden="true">
                <g fill="none" stroke="currentColor"
                   stroke-width="2.4"
                   stroke-linecap="round"
                   stroke-linejoin="round">

                    <path d="M16 22h328M16 126h328" opacity=".2"/>

                    ${icons[p[1]]}

                </g>
            </svg>
        </div>

        <div class="project-body">

            <div class="category">${p[1]}</div>

            <h3>${p[0]}</h3>

            <p>${p[2]}</p>

            <div class="tags">
                ${p[3].map(t => `<span class="tag">${t}</span>`).join('')}
            </div>

            <button class="details" aria-label="View details for ${p[0]}">
                View project
            </button>

        </div>
    `;


    // PROJECT DETAILS

    card.querySelector('button').onclick = () => {

        dialog.querySelector('.detail-content').innerHTML = `

            <div class="eyebrow">
                ${p[1]} · Academic project
            </div>

            <h2>${p[0]}</h2>

            <p>${p[2]}</p>

            <h3>Objective</h3>
            <p>${p[4]}</p>

            <h3>My contributions</h3>
            <p>${p[5]}</p>

            <h3>Tools & technologies</h3>

            <div class="tags">
                ${p[3].map(t => `<span class="tag">${t}</span>`).join('')}
            </div>

            ${p[6] || p[7] || p[8] ? '<h3>Project links</h3>' : ''}

            ${p[7] ? `<p><a href="${p[7]}" target="_blank" rel="noopener">View Live Website ↗</a></p>` : ''}

            ${p[6] ? `<p><a href="${p[6]}" target="_blank" rel="noopener">View Source Code on GitHub ↗</a></p>` : ''}

            ${Array.isArray(p[8])
    ? p[8].map(([label, url]) =>
        `<p><a href="${url}" target="_blank" rel="noopener">${label} (PDF) ↗</a></p>`
      ).join('')
    : p[8]
        ? `<p><a href="${p[8]}" target="_blank" rel="noopener">View Project Report (PDF) ↗</a></p>`
        : ''}
        `;

        dialog.showModal();

    };

    list.append(card);

});


// PROJECT FILTERS

const categories = [
    'All',
    'Application Security',
    'Digital Forensics',
    'Threat Analysis',
    'Cloud Infrastructure',
    'Software Development',
    'Database Development'
];

categories.forEach(label => {

    const b = document.createElement('button');

    b.textContent = label;

    b.setAttribute('aria-pressed', label === 'All');

    b.onclick = () => {

        filters.querySelectorAll('button').forEach(x =>
            x.setAttribute('aria-pressed', x === b)
        );

        list.querySelectorAll('article').forEach(c =>
            c.hidden = label !== 'All' && c.dataset.category !== label
        );

    };

    filters.append(b);

});


// CLOSE PROJECT DETAILS

dialog.querySelector('.close').onclick = () => dialog.close();

dialog.addEventListener('click', e => {

    if (e.target === dialog) {
        dialog.close();
    }

});
