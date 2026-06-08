// ==========================================================
// 📁 DATA SELECTION & PDF DATABASE FILE
// ==========================================================

// 1. All Available Courses (UG, PG, BBA, etc.)
const coursesData = [
    { name: 'B.A. (Arts)', hindi: 'बी.ए.', semesters: 6 },
    { name: 'B.Sc. (Science)', hindi: 'बी.एससी.', semesters: 6 },
    { name: 'B.Com. (Commerce)', hindi: 'बी.कॉम.', semesters: 6 },
    { name: 'BCA', hindi: 'बी.सी.ए.', semesters: 6 },
    { name: 'BBA', hindi: 'बी.बी.ए.', semesters: 6 },
    { name: 'M.A. (Arts PG)', hindi: 'एम.ए. (पीजी)', semesters: 4 },
    { name: 'M.Sc. (Science PG)', hindi: 'एम.एससी. (पीजी)', semesters: 4 }
];

// 2. Course & Semester Wise Subjects List
const subjectsData = {
    'B.A. (Arts)': {
        'Semester 1': [
            { name: 'English Literature', hindi: 'अंग्रेजी साहित्य' },
            { name: 'History', hindi: 'इतिहास' },
            { name: 'Political Science', hindi: 'राजनीति विज्ञान' }
        ],
        'Semester 2': [
            { name: 'Modern English', hindi: 'आधुनिक अंग्रेजी' },
            { name: 'Medieval History', hindi: 'मध्यकालीन इतिहास' }
        ],
        'default': [
            { name: 'General Arts Subject', hindi: 'सामान्य कला विषय' }
        ]
    },
    'B.Sc. (Science)': {
        'Semester 1': [
            { name: 'Physics', hindi: 'भौतिकी' },
            { name: 'Chemistry', hindi: 'रसायन विज्ञान' },
            { name: 'Mathematics', hindi: 'गणित' }
        ],
        'Semester 5': [
            { name: 'Mathematics', hindi: 'गणित' },
            { name: 'Physics', hindi: 'भौतिकी' }
        ],
        'default': [
            { name: 'Advanced Science', hindi: 'उन्नत विज्ञान' }
        ]
    },
    'BBA': {
        'Semester 1': [
            { name: 'Principles of Management', hindi: 'प्रबंधन के सिद्धांत' },
            { name: 'Business Mathematics', hindi: 'व्यावसायिक गणित' }
        ],
        'Semester 2': [
            { name: 'Financial Accounting', hindi: 'वित्तीय लेखांकन' }
        ],
        'default': [
            { name: 'General BBA Subject', hindi: 'सामान्य बीबीए विषय' }
        ]
    },
    'M.A. (Arts PG)': {
        'Semester 1': [
            { name: 'Advanced History Topics', hindi: 'उन्नत इतिहास विषय' },
            { name: 'Political Thought', hindi: 'राजनीतिक विचार' }
        ],
        'default': [
            { name: 'PG Arts Elective', hindi: 'पीजी कला ऐच्छिक विषय' }
        ]
    },
    'M.Sc. (Science PG)': {
        'Semester 1': [
            { name: 'Quantum Mechanics', hindi: 'क्वांटम यांत्रिकी' },
            { name: 'Organic Synthesis', hindi: 'कार्बनिक संश्लेषण' }
        ],
        'default': [
            { name: 'Advanced Research Subject', hindi: 'उन्नत अनुसंधान विषय' }
        ]
    },
    'default': {
        'default': [
            { name: 'General Subject', hindi: 'सामान्य विषय' }
        ]
    }
};

// 3. Real PDF Links Combinations Database
const pdfDatabase = {
    // Example: B.A. Combinations
    "B.A. (Arts)_Semester 1_English Literature_Major_PYQ": [
        { title: "English Poetry 2025", year: "2025", url: "pdfs/sample1.pdf" },
        { title: "English Drama 2024", year: "2024", url: "pdfs/sample2.pdf" },
        { title: "English Grammar 2023", year: "2023", url: "pdfs/sample3.pdf" }
    ],
    "B.A. (Arts)_Semester 1_English Literature_Minor_PYQ": [
        { title: "Basic English Minor PYQ", year: "2025", url: "pdfs/minor_sample.pdf" }
    ],
    "B.A. (Arts)_Semester 1_English Literature_MDC_PYQ": [],
    
    // Example: B.Sc. Combinations
    "B.Sc. (Science)_Semester 5_Mathematics_Major_Syllabus": [
        { title: "Maths Paper 5 Syllabus", year: "2025", url: "pdfs/maths_major_paper5.pdf" },
        { title: "Maths Paper 6 Syllabus", year: "2025", url: "pdfs/maths_major_paper6.pdf" },
        { title: "Maths Paper 7 Syllabus", year: "2025", url: "pdfs/maths_major_paper7.pdf" }
    ],
    "B.Sc. (Science)_Semester 5_Mathematics_Minor_Syllabus": [],
    "B.Sc. (Science)_Semester 5_Mathematics_MDC_Syllabus": [
        { title: "Maths MDC Syllabus Part 1", year: "2024", url: "pdfs/maths_mdc_part1.pdf" },
        { title: "Maths MDC Syllabus Part 2", year: "2024", url: "pdfs/maths_mdc_part2.pdf" }
    ],

    // Example: BBA Combinations
    "BBA_Semester 1_Principles of Management_Major_Notes": [
        { title: "Management Unit 1", year: "Latest", url: "pdfs/bba_mgt_unit1.pdf" },
        { title: "Management Unit 2", year: "Latest", url: "pdfs/bba_mgt_unit2.pdf" }
    ],
    "BBA_Semester 1_Business Mathematics_Major_PYQ": [
        { title: "Maths PYQ 2024", year: "2024", url: "pdfs/bba_maths_2024.pdf" }
    ]
};