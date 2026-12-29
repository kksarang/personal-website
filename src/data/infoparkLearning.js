/**
 * Learning catalogue from https://infoparkdaily.online/learning/
 * Titles and summaries live here; the lessons themselves open on InfoparkDaily.
 */
export const INFOPARK_ORIGIN = 'https://infoparkdaily.online';

export const tutorialGroups = [
    {
        "id": "all",
        "title": "All"
    },
    {
        "id": "web",
        "title": "Web development"
    },
    {
        "id": "backend",
        "title": "Backend & DevOps"
    },
    {
        "id": "code",
        "title": "Programming"
    },
    {
        "id": "data",
        "title": "Data & office"
    },
    {
        "id": "prep",
        "title": "Placement prep"
    }
];

export const tutorials = [
    {
        "id": "html",
        "title": "HTML",
        "summary": "The structure of every web page.",
        "level": "Beginner",
        "format": "Live Try-it editor",
        "groups": [
            "web"
        ],
        "path": "/learning/html/",
        "lessons": [
            {
                "title": "HTML introduction",
                "summary": "What HTML is, how a page is built and what a browser does with it.",
                "path": "/learning/html/introduction/"
            },
            {
                "title": "Elements, tags & attributes",
                "summary": "Opening and closing tags, nesting and attributes.",
                "path": "/learning/html/elements/"
            },
            {
                "title": "Headings & paragraphs",
                "summary": "h1–h6, paragraphs, line breaks and text formatting.",
                "path": "/learning/html/headings-paragraphs/"
            },
            {
                "title": "Links",
                "summary": "The <a> element, absolute vs relative URLs and opening in a new tab.",
                "path": "/learning/html/links/"
            },
            {
                "title": "Images",
                "summary": "The <img> element, alt text, sizes and responsive images.",
                "path": "/learning/html/images/"
            },
            {
                "title": "Lists",
                "summary": "Unordered, ordered and description lists.",
                "path": "/learning/html/lists/"
            },
            {
                "title": "Tables",
                "summary": "Rows, cells, headers and captions for tabular data.",
                "path": "/learning/html/tables/"
            },
            {
                "title": "Forms",
                "summary": "Inputs, labels, buttons and built-in validation.",
                "path": "/learning/html/forms/"
            },
            {
                "title": "Semantic HTML",
                "summary": "header, nav, main, section, article, footer — and why they matter.",
                "path": "/learning/html/semantic/"
            }
        ]
    },
    {
        "id": "css",
        "title": "CSS",
        "summary": "Colours, layout and responsive design.",
        "level": "Beginner",
        "format": "Live Try-it editor",
        "groups": [
            "web"
        ],
        "path": "/learning/css/",
        "lessons": [
            {
                "title": "CSS introduction",
                "summary": "What CSS does, the rule syntax and three ways to add it.",
                "path": "/learning/css/introduction/"
            },
            {
                "title": "Selectors",
                "summary": "Element, class, id, descendant and pseudo-class selectors.",
                "path": "/learning/css/selectors/"
            },
            {
                "title": "Colours, fonts & units",
                "summary": "Colour formats, fonts and px / rem / % / vw units.",
                "path": "/learning/css/colors-units/"
            },
            {
                "title": "The box model",
                "summary": "Content, padding, border, margin and box-sizing.",
                "path": "/learning/css/box-model/"
            },
            {
                "title": "Flexbox",
                "summary": "One-dimensional layout: rows, columns, alignment and gaps.",
                "path": "/learning/css/flexbox/"
            },
            {
                "title": "CSS Grid",
                "summary": "Two-dimensional layout with rows and columns.",
                "path": "/learning/css/grid/"
            },
            {
                "title": "Responsive design",
                "summary": "The viewport meta tag, media queries and mobile-first CSS.",
                "path": "/learning/css/responsive/"
            }
        ]
    },
    {
        "id": "javascript",
        "title": "JavaScript",
        "summary": "Make pages interactive.",
        "level": "Beginner",
        "format": "Live Try-it editor",
        "groups": [
            "web"
        ],
        "path": "/learning/javascript/",
        "lessons": [
            {
                "title": "JavaScript introduction",
                "summary": "What JavaScript does, where to write it and console.log.",
                "path": "/learning/javascript/introduction/"
            },
            {
                "title": "Variables & data types",
                "summary": "let, const, strings, numbers, booleans, null and undefined.",
                "path": "/learning/javascript/variables/"
            },
            {
                "title": "Operators & conditions",
                "summary": "Arithmetic, comparison, logical operators and if / else.",
                "path": "/learning/javascript/operators-conditions/"
            },
            {
                "title": "Loops",
                "summary": "for, while, for…of and breaking out of loops.",
                "path": "/learning/javascript/loops/"
            },
            {
                "title": "Functions",
                "summary": "Declaring functions, parameters, return values and arrow functions.",
                "path": "/learning/javascript/functions/"
            },
            {
                "title": "Arrays & objects",
                "summary": "Lists and key/value data, plus map, filter and find.",
                "path": "/learning/javascript/arrays-objects/"
            },
            {
                "title": "The DOM",
                "summary": "Selecting elements and changing text, classes and styles.",
                "path": "/learning/javascript/dom/"
            },
            {
                "title": "Events",
                "summary": "addEventListener, click and input events, forms.",
                "path": "/learning/javascript/events/"
            }
        ]
    },
    {
        "id": "react",
        "title": "React",
        "summary": "Components, state and modern frontends.",
        "level": "Intermediate",
        "format": "Live React preview",
        "groups": [
            "web"
        ],
        "path": "/learning/react/",
        "lessons": [
            {
                "title": "React introduction",
                "summary": "What React is, why teams use it, and rendering your first component.",
                "path": "/learning/react/introduction/"
            },
            {
                "title": "JSX",
                "summary": "Writing HTML-like markup in JavaScript, expressions in braces and JSX rules.",
                "path": "/learning/react/jsx/"
            },
            {
                "title": "Components & props",
                "summary": "Splitting UI into components and passing data with props.",
                "path": "/learning/react/components-props/"
            },
            {
                "title": "State with useState",
                "summary": "Making components interactive with the useState hook.",
                "path": "/learning/react/state/"
            },
            {
                "title": "Events & forms",
                "summary": "Handling clicks and input, and building controlled form fields.",
                "path": "/learning/react/events-forms/"
            },
            {
                "title": "Lists, keys & conditional rendering",
                "summary": "Rendering arrays with map, choosing keys, and showing things conditionally.",
                "path": "/learning/react/lists-keys/"
            },
            {
                "title": "Effects with useEffect",
                "summary": "Running side effects — timers, data loading, subscriptions — and cleaning up.",
                "path": "/learning/react/effects/"
            }
        ]
    },
    {
        "id": "typescript",
        "title": "TypeScript",
        "summary": "Typed JavaScript for real projects.",
        "level": "Beginner → Intermediate",
        "format": "Code + compiler output",
        "groups": [
            "web",
            "code"
        ],
        "path": "/learning/typescript/",
        "lessons": [
            {
                "title": "TypeScript introduction",
                "summary": "What TypeScript adds to JavaScript, why teams use it and how code is compiled.",
                "path": "/learning/typescript/introduction/"
            },
            {
                "title": "Basic types & inference",
                "summary": "string, number, boolean, arrays, tuples, any vs unknown, and letting TypeScript infer types.",
                "path": "/learning/typescript/basic-types/"
            },
            {
                "title": "Interfaces, type aliases & objects",
                "summary": "Describing object shapes, optional and readonly properties, and interface vs type.",
                "path": "/learning/typescript/interfaces-types/"
            },
            {
                "title": "Union types & narrowing",
                "summary": "Values that can be one of several types, literal types and narrowing with checks.",
                "path": "/learning/typescript/unions-narrowing/"
            },
            {
                "title": "Typed functions & generics",
                "summary": "Parameter and return types, optional parameters, function types and reusable generic code.",
                "path": "/learning/typescript/functions-generics/"
            },
            {
                "title": "Utility types & strict mode",
                "summary": "Partial, Pick, Omit, Record, Readonly and the tsconfig settings every project should use.",
                "path": "/learning/typescript/utility-types/"
            },
            {
                "title": "TypeScript with React",
                "summary": "Typing props, state, events and API data in React components.",
                "path": "/learning/typescript/typescript-react/"
            }
        ]
    },
    {
        "id": "nodejs",
        "title": "Node.js",
        "summary": "Backend JavaScript and REST APIs.",
        "level": "Beginner → Intermediate",
        "format": "Code + expected output",
        "groups": [
            "backend"
        ],
        "path": "/learning/nodejs/",
        "lessons": [
            {
                "title": "Node.js introduction",
                "summary": "What Node.js is, why companies use it, installing it and running your first script.",
                "path": "/learning/nodejs/introduction/"
            },
            {
                "title": "Modules & npm",
                "summary": "Splitting code into modules with import/export, package.json and installing packages.",
                "path": "/learning/nodejs/modules-npm/"
            },
            {
                "title": "Async code: callbacks, promises & async/await",
                "summary": "How Node handles slow work, the event loop, and writing clean async code with async/await.",
                "path": "/learning/nodejs/async/"
            },
            {
                "title": "Files, paths & the HTTP module",
                "summary": "Reading and writing files with fs/promises, building paths safely and a basic HTTP server.",
                "path": "/learning/nodejs/files-http/"
            },
            {
                "title": "Express: routes & middleware",
                "summary": "Creating an Express app, route parameters, query strings, JSON bodies and middleware.",
                "path": "/learning/nodejs/express-basics/"
            },
            {
                "title": "Build a REST API (CRUD)",
                "summary": "Create, read, update and delete with Express routers, validation and correct status codes.",
                "path": "/learning/nodejs/rest-api/"
            },
            {
                "title": "Databases, errors & JWT auth",
                "summary": "Connecting to a database, central error handling, environment secrets and protecting routes with JWT.",
                "path": "/learning/nodejs/database-auth/"
            }
        ]
    },
    {
        "id": "python",
        "title": "Python",
        "summary": "Logic, data and automation.",
        "level": "Beginner",
        "format": "Runs Python in browser",
        "groups": [
            "code"
        ],
        "path": "/learning/python/",
        "lessons": [
            {
                "title": "Python introduction",
                "summary": "What Python is used for, running code and the print() function.",
                "path": "/learning/python/introduction/"
            },
            {
                "title": "Variables & data types",
                "summary": "Creating variables, int, float, str, bool and converting between types.",
                "path": "/learning/python/variables/"
            },
            {
                "title": "Strings",
                "summary": "f-strings, common string methods, indexing and slicing.",
                "path": "/learning/python/strings/"
            },
            {
                "title": "Conditions",
                "summary": "if, elif, else, comparison operators and and / or / not.",
                "path": "/learning/python/conditions/"
            },
            {
                "title": "Loops",
                "summary": "for loops with range(), looping over lists, while, break and continue.",
                "path": "/learning/python/loops/"
            },
            {
                "title": "Lists, tuples, sets & dicts",
                "summary": "Python's four everyday collections and list comprehensions.",
                "path": "/learning/python/collections/"
            },
            {
                "title": "Functions",
                "summary": "def, parameters, default values, return and keyword arguments.",
                "path": "/learning/python/functions/"
            },
            {
                "title": "Errors & exceptions",
                "summary": "Reading tracebacks and handling problems with try / except / finally.",
                "path": "/learning/python/errors/"
            },
            {
                "title": "Modules & the standard library",
                "summary": "import, from … import, and useful built-in modules: math, random, datetime, json.",
                "path": "/learning/python/modules/"
            }
        ]
    },
    {
        "id": "java",
        "title": "Java",
        "summary": "OOP and backend foundations.",
        "level": "Beginner",
        "format": "Code + expected output",
        "groups": [
            "backend",
            "code"
        ],
        "path": "/learning/java/",
        "lessons": [
            {
                "title": "Java introduction",
                "summary": "What Java is used for, the JDK, and the structure of a Java program.",
                "path": "/learning/java/introduction/"
            },
            {
                "title": "Variables & data types",
                "summary": "Primitive types, String, type casting and var.",
                "path": "/learning/java/variables-types/"
            },
            {
                "title": "Operators, if & switch",
                "summary": "Comparisons, logical operators, if / else and modern switch expressions.",
                "path": "/learning/java/conditions/"
            },
            {
                "title": "Loops & arrays",
                "summary": "for, enhanced for, while, and working with arrays.",
                "path": "/learning/java/loops-arrays/"
            },
            {
                "title": "Methods",
                "summary": "Defining methods, parameters, return types and overloading.",
                "path": "/learning/java/methods/"
            },
            {
                "title": "Classes & objects",
                "summary": "Fields, constructors, this, encapsulation with getters, and records.",
                "path": "/learning/java/classes-objects/"
            },
            {
                "title": "Inheritance, interfaces & polymorphism",
                "summary": "extends, super, @Override, abstract classes and interfaces.",
                "path": "/learning/java/inheritance-interfaces/"
            },
            {
                "title": "Collections & generics",
                "summary": "List, Set, Map, generics and a first look at streams.",
                "path": "/learning/java/collections/"
            },
            {
                "title": "Exceptions",
                "summary": "try / catch / finally, checked vs unchecked exceptions and try-with-resources.",
                "path": "/learning/java/exceptions/"
            }
        ]
    },
    {
        "id": "spring-boot",
        "title": "Spring Boot",
        "summary": "Java REST APIs and databases.",
        "level": "Intermediate",
        "format": "Code + expected output",
        "groups": [
            "backend"
        ],
        "path": "/learning/spring-boot/",
        "lessons": [
            {
                "title": "Spring Boot introduction",
                "summary": "What Spring and Spring Boot are, creating a project and running your first app.",
                "path": "/learning/spring-boot/introduction/"
            },
            {
                "title": "Beans & dependency injection",
                "summary": "How Spring creates and wires objects, @Component/@Service and constructor injection.",
                "path": "/learning/spring-boot/dependency-injection/"
            },
            {
                "title": "REST controllers",
                "summary": "@RestController, mapping GET/POST/PUT/DELETE, path variables, query parameters and ResponseEntity.",
                "path": "/learning/spring-boot/rest-controllers/"
            },
            {
                "title": "Spring Data JPA & repositories",
                "summary": "Entities, repositories, derived query methods, H2/MySQL configuration and pagination.",
                "path": "/learning/spring-boot/jpa-repositories/"
            },
            {
                "title": "Services, validation & error handling",
                "summary": "Layered architecture, bean validation, @Transactional and global exception handling.",
                "path": "/learning/spring-boot/services-validation-errors/"
            },
            {
                "title": "Security & testing",
                "summary": "Spring Security basics, password hashing, securing endpoints and writing tests with JUnit and MockMvc.",
                "path": "/learning/spring-boot/security-testing/"
            },
            {
                "title": "Profiles, Actuator & deployment",
                "summary": "Environment profiles, health checks with Actuator, building a JAR and running in Docker.",
                "path": "/learning/spring-boot/production/"
            }
        ]
    },
    {
        "id": "sql",
        "title": "SQL",
        "summary": "Query, join and summarise data.",
        "level": "Beginner",
        "format": "Live SQL database",
        "groups": [
            "data"
        ],
        "path": "/learning/sql/",
        "lessons": [
            {
                "title": "SQL introduction",
                "summary": "Databases, tables, rows and columns — and your first SELECT.",
                "path": "/learning/sql/introduction/"
            },
            {
                "title": "SELECT & WHERE",
                "summary": "Choosing columns and filtering rows with WHERE, AND, OR, IN, BETWEEN and LIKE.",
                "path": "/learning/sql/select-where/"
            },
            {
                "title": "ORDER BY, LIMIT & DISTINCT",
                "summary": "Sorting results, taking the top rows and removing duplicates.",
                "path": "/learning/sql/order-limit/"
            },
            {
                "title": "Aggregates & GROUP BY",
                "summary": "COUNT, SUM, AVG, MIN, MAX, grouping rows and filtering groups with HAVING.",
                "path": "/learning/sql/aggregates/"
            },
            {
                "title": "JOINs",
                "summary": "Combining tables with INNER JOIN and LEFT JOIN.",
                "path": "/learning/sql/joins/"
            },
            {
                "title": "INSERT, UPDATE & DELETE",
                "summary": "Adding, changing and removing rows safely.",
                "path": "/learning/sql/modify-data/"
            },
            {
                "title": "Creating tables & constraints",
                "summary": "CREATE TABLE, data types, PRIMARY KEY, NOT NULL, UNIQUE, DEFAULT and FOREIGN KEY.",
                "path": "/learning/sql/create-table/"
            },
            {
                "title": "Subqueries & CTEs",
                "summary": "Queries inside queries, and readable WITH clauses.",
                "path": "/learning/sql/subqueries/"
            }
        ]
    },
    {
        "id": "git",
        "title": "Git",
        "summary": "Track changes and work in teams.",
        "level": "Beginner",
        "format": "Terminal walkthroughs",
        "groups": [
            "backend"
        ],
        "path": "/learning/git/",
        "lessons": [
            {
                "title": "Git introduction",
                "summary": "What version control solves, Git vs GitHub, installing and configuring Git.",
                "path": "/learning/git/introduction/"
            },
            {
                "title": "Repositories & commits",
                "summary": "git init, status, add, commit and log — the everyday cycle.",
                "path": "/learning/git/commits/"
            },
            {
                "title": "Branches & merging",
                "summary": "Creating branches, switching, merging and resolving conflicts.",
                "path": "/learning/git/branches/"
            },
            {
                "title": "Remotes & GitHub",
                "summary": "Connecting to GitHub, push, pull, clone and fetch.",
                "path": "/learning/git/github/"
            },
            {
                "title": "Pull requests & teamwork",
                "summary": "The feature-branch workflow, pull requests and code review.",
                "path": "/learning/git/pull-requests/"
            },
            {
                "title": "Undoing changes & .gitignore",
                "summary": "restore, revert, reset, amend and keeping files out of Git.",
                "path": "/learning/git/undo/"
            }
        ]
    },
    {
        "id": "linux-docker",
        "title": "Linux & Docker",
        "summary": "Shell commands, containers and deployment basics.",
        "level": "Beginner",
        "format": "Terminal walkthroughs",
        "groups": [
            "backend"
        ],
        "path": "/learning/linux-docker/",
        "lessons": [
            {
                "title": "Linux & the terminal",
                "summary": "Why developers use Linux, the file system layout and moving around with pwd, ls and cd.",
                "path": "/learning/linux-docker/linux-basics/"
            },
            {
                "title": "Files, search & permissions",
                "summary": "Creating, copying and viewing files, searching with grep and find, and chmod/chown.",
                "path": "/learning/linux-docker/files-permissions/"
            },
            {
                "title": "Processes, services & networking",
                "summary": "Checking CPU, memory and disk, managing processes and services, and basic network troubleshooting.",
                "path": "/learning/linux-docker/processes-networking/"
            },
            {
                "title": "Shell scripting basics",
                "summary": "Variables, conditions, loops and exit codes to automate repetitive tasks.",
                "path": "/learning/linux-docker/shell-scripting/"
            },
            {
                "title": "Docker: images & containers",
                "summary": "What containers solve, images vs containers, and running, inspecting and stopping containers.",
                "path": "/learning/linux-docker/docker-basics/"
            },
            {
                "title": "Writing a Dockerfile",
                "summary": "Building your own image: FROM, WORKDIR, COPY, RUN, EXPOSE and CMD, layer caching and .dockerignore.",
                "path": "/learning/linux-docker/dockerfile/"
            },
            {
                "title": "Docker Compose, volumes & deployment",
                "summary": "Running an app with a database using Compose, persisting data with volumes and environment variables.",
                "path": "/learning/linux-docker/compose-volumes/"
            }
        ]
    },
    {
        "id": "testing",
        "title": "Software Testing",
        "summary": "Start a QA career with the skills interviews check.",
        "level": "Beginner",
        "format": "Test cases + bug reports",
        "groups": [
            "backend"
        ],
        "path": "/learning/testing/",
        "lessons": [
            {
                "title": "What software testing is",
                "summary": "Why we test, verification vs validation, and where testing fits in the SDLC and STLC.",
                "path": "/learning/testing/what-is-testing/"
            },
            {
                "title": "Writing test scenarios and test cases",
                "summary": "The fields of a good test case, positive and negative cases, and a worked login example.",
                "path": "/learning/testing/test-cases/"
            },
            {
                "title": "Bug life cycle and writing bug reports",
                "summary": "Severity vs priority, the stages a bug moves through, and a bug report developers can act on.",
                "path": "/learning/testing/bug-reports/"
            },
            {
                "title": "Types of testing",
                "summary": "Functional vs non-functional, smoke, sanity, regression, integration, UAT and more — with when to use each.",
                "path": "/learning/testing/types-of-testing/"
            },
            {
                "title": "Test design: boundaries, partitions and decision tables",
                "summary": "Cover more with fewer tests using equivalence partitioning, boundary value analysis and decision tables.",
                "path": "/learning/testing/test-design-techniques/"
            },
            {
                "title": "API testing basics with Postman",
                "summary": "Requests, status codes, assertions and environment variables — testing the backend directly.",
                "path": "/learning/testing/api-testing/"
            },
            {
                "title": "Automation basics with Selenium WebDriver",
                "summary": "Locators, waits and a first automated login test — plus what to automate and what not to.",
                "path": "/learning/testing/selenium-basics/"
            },
            {
                "title": "QA in an Agile team and test tools",
                "summary": "Sprints, user stories and acceptance criteria, Jira workflows, and how testers work day to day.",
                "path": "/learning/testing/qa-in-agile/"
            }
        ]
    },
    {
        "id": "dsa",
        "title": "DSA",
        "summary": "Patterns for coding interviews, in Python.",
        "level": "Intermediate",
        "format": "Runnable Python solutions",
        "groups": [
            "code",
            "prep"
        ],
        "path": "/learning/dsa/",
        "lessons": [
            {
                "title": "Big-O & complexity",
                "summary": "Measuring how time and memory grow with input size.",
                "path": "/learning/dsa/big-o/"
            },
            {
                "title": "Arrays & two pointers",
                "summary": "Solving array problems in one pass with two moving indexes.",
                "path": "/learning/dsa/arrays-two-pointers/"
            },
            {
                "title": "Hash maps & sets",
                "summary": "Constant-time lookups for counting, grouping and finding pairs.",
                "path": "/learning/dsa/hashing/"
            },
            {
                "title": "Stacks & queues",
                "summary": "LIFO and FIFO structures and the problems they solve.",
                "path": "/learning/dsa/stacks-queues/"
            },
            {
                "title": "Linked lists",
                "summary": "Nodes and pointers: reversing, finding the middle and detecting cycles.",
                "path": "/learning/dsa/linked-lists/"
            },
            {
                "title": "Recursion & backtracking",
                "summary": "Functions that call themselves, base cases, memoisation and generating combinations.",
                "path": "/learning/dsa/recursion/"
            },
            {
                "title": "Binary search",
                "summary": "Halving the search space on sorted data — and on answers.",
                "path": "/learning/dsa/binary-search/"
            },
            {
                "title": "Sorting algorithms",
                "summary": "Bubble, merge and quick sort, stability, and using Python's sort with keys.",
                "path": "/learning/dsa/sorting/"
            },
            {
                "title": "Trees & graphs: BFS and DFS",
                "summary": "Traversing trees and graphs, shortest paths in unweighted graphs.",
                "path": "/learning/dsa/trees-graphs/"
            }
        ]
    },
    {
        "id": "excel",
        "title": "Excel",
        "summary": "Formulas, lookups, pivots and reports.",
        "level": "Beginner",
        "format": "Sample sheets + formulas",
        "groups": [
            "data"
        ],
        "path": "/learning/excel/",
        "lessons": [
            {
                "title": "Excel introduction",
                "summary": "Workbooks, sheets, cells, ranges and entering your first formula.",
                "path": "/learning/excel/introduction/"
            },
            {
                "title": "SUM, AVERAGE, COUNT & ROUND",
                "summary": "The everyday functions for totals, averages, counts and rounding.",
                "path": "/learning/excel/basic-functions/"
            },
            {
                "title": "Relative & absolute references",
                "summary": "Why formulas change when copied, and how $ locks a cell.",
                "path": "/learning/excel/references/"
            },
            {
                "title": "IF, AND, OR, IFS & COUNTIF",
                "summary": "Making decisions in formulas and counting or summing with conditions.",
                "path": "/learning/excel/logical/"
            },
            {
                "title": "Lookups: XLOOKUP, VLOOKUP & INDEX/MATCH",
                "summary": "Fetching matching values from another table — the most asked Excel interview topic.",
                "path": "/learning/excel/lookups/"
            },
            {
                "title": "Text & date functions",
                "summary": "Cleaning text and working with dates: TRIM, PROPER, TEXT, LEFT, TODAY, DATEDIF and more.",
                "path": "/learning/excel/text-dates/"
            },
            {
                "title": "Sorting, filtering & pivot tables",
                "summary": "Turning raw data into summaries with tables, filters and PivotTables.",
                "path": "/learning/excel/pivot-tables/"
            },
            {
                "title": "Conditional formatting, validation & charts",
                "summary": "Highlighting what matters, preventing bad input, and presenting with charts.",
                "path": "/learning/excel/formatting-charts/"
            }
        ]
    },
    {
        "id": "power-bi",
        "title": "Power BI",
        "summary": "Dashboards, DAX and data models.",
        "level": "Beginner → Intermediate",
        "format": "Sample data + DAX + results",
        "groups": [
            "data"
        ],
        "path": "/learning/power-bi/",
        "lessons": [
            {
                "title": "Power BI introduction",
                "summary": "What Power BI is, Desktop vs Service, and the get data → model → visualise → share workflow.",
                "path": "/learning/power-bi/introduction/"
            },
            {
                "title": "Cleaning data with Power Query",
                "summary": "Removing duplicates, fixing types, splitting columns, merging and appending queries.",
                "path": "/learning/power-bi/power-query/"
            },
            {
                "title": "Data modelling & relationships",
                "summary": "Fact and dimension tables, the star schema, relationships, cardinality and a date table.",
                "path": "/learning/power-bi/data-modeling/"
            },
            {
                "title": "DAX basics: measures & columns",
                "summary": "Measures vs calculated columns, SUM, COUNTROWS, DIVIDE and simple ratios.",
                "path": "/learning/power-bi/dax-basics/"
            },
            {
                "title": "CALCULATE & time intelligence",
                "summary": "Changing filter context with CALCULATE, year-to-date, last year and growth percentage.",
                "path": "/learning/power-bi/calculate-time-intelligence/"
            },
            {
                "title": "Building reports & dashboards",
                "summary": "Choosing visuals, KPI cards, slicers, drill-down, tooltips and good report design.",
                "path": "/learning/power-bi/reports-dashboards/"
            },
            {
                "title": "Publishing, refresh & security",
                "summary": "Publishing to the Power BI Service, workspaces, scheduled refresh, gateways and row-level security.",
                "path": "/learning/power-bi/publish-share/"
            }
        ]
    },
    {
        "id": "aptitude",
        "title": "Aptitude",
        "summary": "Quant, logical reasoning and shortcuts.",
        "level": "Beginner",
        "format": "Worked examples + shortcuts",
        "groups": [
            "prep"
        ],
        "path": "/learning/aptitude/",
        "lessons": [
            {
                "title": "Percentages",
                "summary": "Percent basics, fraction shortcuts, increase/decrease and successive changes.",
                "path": "/learning/aptitude/percentages/"
            },
            {
                "title": "Profit, loss & discount",
                "summary": "Cost price, selling price, marked price and discount calculations.",
                "path": "/learning/aptitude/profit-loss/"
            },
            {
                "title": "Ratio, proportion & partnership",
                "summary": "Simplifying and combining ratios, dividing amounts and sharing profit.",
                "path": "/learning/aptitude/ratios/"
            },
            {
                "title": "Averages & mixtures",
                "summary": "Average formula, effect of adding/removing items, and weighted averages.",
                "path": "/learning/aptitude/averages/"
            },
            {
                "title": "Time & work",
                "summary": "Work rates, combined work, efficiency and pipes & cisterns.",
                "path": "/learning/aptitude/time-work/"
            },
            {
                "title": "Time, speed & distance",
                "summary": "Speed formula, unit conversion, average speed, relative speed and trains.",
                "path": "/learning/aptitude/speed-distance/"
            },
            {
                "title": "Simple & compound interest",
                "summary": "SI and CI formulas, compounding periods and the CI − SI shortcut.",
                "path": "/learning/aptitude/interest/"
            },
            {
                "title": "Number series & number system",
                "summary": "Spotting patterns in series, divisibility rules, HCF and LCM.",
                "path": "/learning/aptitude/number-series/"
            },
            {
                "title": "Logical reasoning",
                "summary": "Coding-decoding, blood relations, direction sense and syllogisms.",
                "path": "/learning/aptitude/logical-reasoning/"
            }
        ]
    },
    {
        "id": "communication",
        "title": "Communication",
        "summary": "Speak and write with confidence at work.",
        "level": "All levels",
        "format": "Model answers + templates",
        "groups": [
            "prep"
        ],
        "path": "/learning/communication/",
        "lessons": [
            {
                "title": "Tell me about yourself",
                "summary": "A 60–90 second introduction using present → past → future, for freshers and experienced candidates.",
                "path": "/learning/communication/self-introduction/"
            },
            {
                "title": "Answering common HR questions",
                "summary": "Strengths and weaknesses, why this company, career gaps, salary expectations and questions to ask.",
                "path": "/learning/communication/hr-answers/"
            },
            {
                "title": "Behavioural answers with STAR",
                "summary": "Answering 'Tell me about a time…' questions with Situation, Task, Action, Result.",
                "path": "/learning/communication/star-method/"
            },
            {
                "title": "Group discussions",
                "summary": "How GDs are evaluated, starting well, adding value, handling dominant speakers and summarising.",
                "path": "/learning/communication/group-discussion/"
            },
            {
                "title": "Professional emails & messages",
                "summary": "Subject lines, structure, tone and templates for applying, following up and replying to recruiters.",
                "path": "/learning/communication/professional-email/"
            },
            {
                "title": "Workplace communication & meetings",
                "summary": "Daily stand-ups, status updates, asking for help, giving bad news early and speaking in meetings.",
                "path": "/learning/communication/workplace-communication/"
            }
        ]
    },
    {
        "id": "placement",
        "title": "Placement Prep",
        "summary": "Land your first IT job, step by step.",
        "level": "Freshers",
        "format": "Checklists + worked examples",
        "groups": [
            "prep"
        ],
        "path": "/learning/placement/",
        "lessons": [
            {
                "title": "How fresher hiring works",
                "summary": "Campus vs off-campus hiring, the usual rounds, and how service and product companies differ.",
                "path": "/learning/placement/how-hiring-works/"
            },
            {
                "title": "A one-page fresher resume that passes ATS",
                "summary": "The sections, order and wording that both software filters and recruiters read easily.",
                "path": "/learning/placement/fresher-resume/"
            },
            {
                "title": "LinkedIn and job-portal profiles recruiters find",
                "summary": "Headline, skills, keywords and activity that make recruiters contact you.",
                "path": "/learning/placement/linkedin-naukri/"
            },
            {
                "title": "Online assessments: aptitude, coding and proctoring",
                "summary": "What online tests contain, how to manage time, and rules you must not break.",
                "path": "/learning/placement/online-assessment/"
            },
            {
                "title": "The technical interview: what freshers are asked",
                "summary": "A checklist of core subjects and how to answer when you don't know something.",
                "path": "/learning/placement/technical-interview/"
            },
            {
                "title": "Explaining your final-year project",
                "summary": "A two-minute structure, the follow-up questions to expect, and how to show your own contribution.",
                "path": "/learning/placement/explain-your-project/"
            },
            {
                "title": "A 30-day off-campus job search plan",
                "summary": "A weekly routine for applications, referrals, skill building and tracking.",
                "path": "/learning/placement/off-campus-plan/"
            },
            {
                "title": "Offer letters, CTC and in-hand salary",
                "summary": "Read an offer letter, understand CTC vs take-home pay, and check bonds and notice periods.",
                "path": "/learning/placement/offer-ctc-in-hand/"
            },
            {
                "title": "Spotting fake jobs and paid-placement scams",
                "summary": "Warning signs of job fraud and how to verify an opening before you share any details.",
                "path": "/learning/placement/avoid-job-scams/"
            },
            {
                "title": "Follow-ups, rejections and trying again",
                "summary": "When and how to follow up, how to ask for feedback, and how to improve after a no.",
                "path": "/learning/placement/follow-up-and-rejection/"
            }
        ]
    }
];

export const learningPaths = [
    {
        "title": "Frontend developer",
        "summary": "Build websites and web apps.",
        "tutorials": [
            "html",
            "css",
            "javascript",
            "react",
            "typescript",
            "git"
        ]
    },
    {
        "title": "Full-stack JavaScript",
        "summary": "Frontend and backend with one language.",
        "tutorials": [
            "javascript",
            "typescript",
            "react",
            "nodejs",
            "git",
            "linux-docker"
        ]
    },
    {
        "title": "Java backend developer",
        "summary": "The most-hired backend stack in Kerala IT parks.",
        "tutorials": [
            "java",
            "spring-boot",
            "sql",
            "git",
            "linux-docker"
        ]
    },
    {
        "title": "Data analyst",
        "summary": "Turn spreadsheets and databases into answers.",
        "tutorials": [
            "excel",
            "sql",
            "power-bi",
            "python"
        ]
    },
    {
        "title": "Software tester (QA)",
        "summary": "A common first job in IT parks: manual + automation testing.",
        "tutorials": [
            "testing",
            "sql",
            "python",
            "git"
        ]
    },
    {
        "title": "Placement & coding rounds",
        "summary": "Clear aptitude tests, coding and HR interviews.",
        "tutorials": [
            "placement",
            "aptitude",
            "dsa",
            "java",
            "communication"
        ]
    }
];

export const interviewGuides = [
    {
        "title": "Web development",
        "summary": "HTML, CSS, JavaScript, React, backend development, APIs, databases and web security",
        "count": 70,
        "path": "/interview/questions/web-development/"
    },
    {
        "title": "Java backend",
        "summary": "Core Java, OOP, collections, exceptions, multithreading, Spring Boot, REST APIs, JPA and SQL",
        "count": 30,
        "path": "/interview/questions/java-backend/"
    },
    {
        "title": "Python development",
        "summary": "Python basics, data types, functions, OOP, error handling, Django, FastAPI, testing and performance",
        "count": 30,
        "path": "/interview/questions/python-development/"
    },
    {
        "title": "SQL & databases",
        "summary": "SQL queries, joins, aggregation, subqueries, window functions, keys, normalisation, indexes and transactions",
        "count": 30,
        "path": "/interview/questions/sql-databases/"
    },
    {
        "title": "Software testing (QA)",
        "summary": "Testing fundamentals, test design, defects, test types, Agile, Selenium automation, API testing and test strategy",
        "count": 30,
        "path": "/interview/questions/software-testing/"
    },
    {
        "title": "QA automation & SDET",
        "summary": "Java for testers, coding round, advanced Selenium, TestNG and framework design, Playwright, REST API automation, CI and scenario rounds",
        "count": 30,
        "path": "/interview/questions/qa-automation-sdet/"
    },
    {
        "title": "Data analyst",
        "summary": "The analysis process, Excel, SQL for analysis, statistics, Power BI and Tableau, Python (pandas) and business case questions",
        "count": 30,
        "path": "/interview/questions/data-analyst/"
    },
    {
        "title": "DevOps & cloud",
        "summary": "DevOps practices, Linux, Git, CI/CD, Docker, Kubernetes, AWS and cloud basics, Terraform and monitoring",
        "count": 30,
        "path": "/interview/questions/devops-cloud/"
    }
];

export const careerRoadmaps = [
    {
        "title": "Web development (frontend)",
        "summary": "Learn HTML, CSS, JavaScript and React, then build and deploy real projects.",
        "category": "Software & web",
        "field": "it",
        "level": "Beginner",
        "duration": "12–16 weeks",
        "path": "/interview/learning/web-development/"
    },
    {
        "title": "Java backend development",
        "summary": "Core Java, OOP, collections, SQL and Spring Boot REST APIs — the most-hired backend stack in Kerala IT parks.",
        "category": "Software & web",
        "field": "it",
        "level": "Beginner → Intermediate",
        "duration": "16–20 weeks",
        "path": "/interview/learning/java-backend/"
    },
    {
        "title": "Python development",
        "summary": "Python fundamentals, problem-solving, Django or FastAPI, and automation scripts.",
        "category": "Software & web",
        "field": "it",
        "level": "Beginner",
        "duration": "10–14 weeks",
        "path": "/interview/learning/python-development/"
    },
    {
        "title": "Mobile app development",
        "summary": "Dart and Flutter (or Kotlin for Android), state management, APIs and publishing.",
        "category": "Software & web",
        "field": "it",
        "level": "Beginner → Intermediate",
        "duration": "12–16 weeks",
        "path": "/interview/learning/mobile-apps/"
    },
    {
        "title": "Data analyst",
        "summary": "Excel, SQL, Power BI and basic statistics — turn data into decisions.",
        "category": "Data & AI",
        "field": "it",
        "level": "Beginner",
        "duration": "10–12 weeks",
        "path": "/interview/learning/data-analyst/"
    },
    {
        "title": "Data science & AI/ML",
        "summary": "Python, statistics, machine learning with scikit-learn, and an introduction to deep learning and LLMs.",
        "category": "Data & AI",
        "field": "it",
        "level": "Intermediate",
        "duration": "16–24 weeks",
        "path": "/interview/learning/data-science/"
    },
    {
        "title": "SQL & databases",
        "summary": "Write confident queries, design simple schemas and answer the classic SQL interview questions.",
        "category": "Data & AI",
        "field": "it",
        "level": "Beginner",
        "duration": "4–6 weeks",
        "path": "/interview/learning/sql-databases/"
    },
    {
        "title": "DevOps & cloud",
        "summary": "Linux, Git, CI/CD, Docker, Kubernetes and one cloud platform.",
        "category": "Cloud & security",
        "field": "it",
        "level": "Intermediate",
        "duration": "14–18 weeks",
        "path": "/interview/learning/devops-cloud/"
    },
    {
        "title": "Cybersecurity",
        "summary": "Networking, Linux, web security, threats and defensive tools — the foundations for SOC and security roles.",
        "category": "Cloud & security",
        "field": "it",
        "level": "Beginner → Intermediate",
        "duration": "14–20 weeks",
        "path": "/interview/learning/cybersecurity/"
    },
    {
        "title": "Networking & system admin",
        "summary": "Hardware, networking, Windows/Linux administration and troubleshooting.",
        "category": "Cloud & security",
        "field": "it",
        "level": "Beginner",
        "duration": "10–14 weeks",
        "path": "/interview/learning/networking-sysadmin/"
    },
    {
        "title": "Software testing (QA)",
        "summary": "Manual testing, test cases, bug reporting, API testing and Selenium automation.",
        "category": "Testing",
        "field": "it",
        "level": "Beginner",
        "duration": "10–12 weeks",
        "path": "/interview/learning/software-testing/"
    },
    {
        "title": "UI/UX design",
        "summary": "Design principles, user research, wireframes, Figma prototypes and a case-study portfolio.",
        "category": "Design & creative",
        "field": "it",
        "level": "Beginner",
        "duration": "10–14 weeks",
        "path": "/interview/learning/ui-ux-design/"
    },
    {
        "title": "Accounting & finance",
        "summary": "Accounting principles, Tally Prime, GST and TDS basics, reconciliation and Excel.",
        "category": "Business & finance",
        "field": "nonit",
        "level": "Beginner",
        "duration": "8–12 weeks",
        "path": "/interview/learning/accounting-finance/"
    },
    {
        "title": "Banking & financial services",
        "summary": "Banking concepts, products, KYC, regulation, customer service and sales skills.",
        "category": "Business & finance",
        "field": "nonit",
        "level": "Beginner",
        "duration": "8–10 weeks",
        "path": "/interview/learning/banking/"
    },
    {
        "title": "Project management & business analysis",
        "summary": "Requirements, Agile and Scrum, planning, risk and stakeholder management.",
        "category": "Business & finance",
        "field": "nonit",
        "level": "Intermediate",
        "duration": "8–12 weeks",
        "path": "/interview/learning/project-management/"
    },
    {
        "title": "Digital marketing",
        "summary": "SEO, social media, Google and Meta ads, analytics and content.",
        "category": "Marketing & sales",
        "field": "nonit",
        "level": "Beginner",
        "duration": "8–12 weeks",
        "path": "/interview/learning/digital-marketing/"
    },
    {
        "title": "Sales & business development",
        "summary": "Prospecting, pitching, objection handling, CRM and negotiation.",
        "category": "Marketing & sales",
        "field": "nonit",
        "level": "Beginner",
        "duration": "6–8 weeks",
        "path": "/interview/learning/sales-business-development/"
    },
    {
        "title": "HR & recruitment",
        "summary": "Sourcing, screening, onboarding, HR operations, payroll basics and labour-law awareness.",
        "category": "Office & support",
        "field": "nonit",
        "level": "Beginner",
        "duration": "8–10 weeks",
        "path": "/interview/learning/hr-recruitment/"
    },
    {
        "title": "Customer support & BPO",
        "summary": "Communication, empathy, ticketing tools, SLAs and typing speed.",
        "category": "Office & support",
        "field": "nonit",
        "level": "Beginner",
        "duration": "4–6 weeks",
        "path": "/interview/learning/customer-support/"
    },
    {
        "title": "Office administration & MS Excel",
        "summary": "MS Office, Excel formulas and pivots, reporting, records and front-desk skills.",
        "category": "Office & support",
        "field": "nonit",
        "level": "Beginner",
        "duration": "4–6 weeks",
        "path": "/interview/learning/office-admin-excel/"
    },
    {
        "title": "Graphic design",
        "summary": "Design principles, Photoshop, Illustrator, branding and a strong portfolio.",
        "category": "Design & creative",
        "field": "nonit",
        "level": "Beginner",
        "duration": "8–12 weeks",
        "path": "/interview/learning/graphic-design/"
    },
    {
        "title": "Content writing",
        "summary": "Clear writing, SEO content, copywriting and a writing portfolio.",
        "category": "Marketing & sales",
        "field": "nonit",
        "level": "Beginner",
        "duration": "4–8 weeks",
        "path": "/interview/learning/content-writing/"
    },
    {
        "title": "Mechanical engineering (CAD & production)",
        "summary": "Engineering drawing, CAD, manufacturing processes, quality tools and maintenance.",
        "category": "Core engineering",
        "field": "nonit",
        "level": "Beginner → Intermediate",
        "duration": "12–16 weeks",
        "path": "/interview/learning/mechanical-engineering/"
    },
    {
        "title": "Civil engineering (site & design)",
        "summary": "Drawings, concrete technology, estimation, structural software and site management.",
        "category": "Core engineering",
        "field": "nonit",
        "level": "Beginner → Intermediate",
        "duration": "12–16 weeks",
        "path": "/interview/learning/civil-engineering/"
    },
    {
        "title": "Electrical & electronics",
        "summary": "Circuits, machines, wiring and protection, PLCs and safety.",
        "category": "Core engineering",
        "field": "nonit",
        "level": "Beginner → Intermediate",
        "duration": "12–16 weeks",
        "path": "/interview/learning/electrical-engineering/"
    },
    {
        "title": "Hotel & hospitality",
        "summary": "Front office, F&B service, housekeeping standards, food safety and guest service.",
        "category": "Hospitality & retail",
        "field": "nonit",
        "level": "Beginner",
        "duration": "6–10 weeks",
        "path": "/interview/learning/hotel-hospitality/"
    },
    {
        "title": "Retail & store operations",
        "summary": "Customer service, selling, billing, inventory and store KPIs.",
        "category": "Hospitality & retail",
        "field": "nonit",
        "level": "Beginner",
        "duration": "4–6 weeks",
        "path": "/interview/learning/retail-operations/"
    },
    {
        "title": "Logistics & supply chain",
        "summary": "Inventory, warehousing, transport, procurement, documentation and analytics.",
        "category": "Logistics",
        "field": "nonit",
        "level": "Beginner",
        "duration": "6–10 weeks",
        "path": "/interview/learning/logistics-supply-chain/"
    },
    {
        "title": "Nursing & healthcare",
        "summary": "Clinical basics, patient safety, communication, documentation and life-support certification.",
        "category": "Healthcare & education",
        "field": "nonit",
        "level": "Intermediate",
        "duration": "Ongoing",
        "path": "/interview/learning/nursing-healthcare/"
    },
    {
        "title": "Teaching & training",
        "summary": "Lesson planning, classroom management, assessment, edtech and eligibility tests.",
        "category": "Healthcare & education",
        "field": "nonit",
        "level": "Beginner",
        "duration": "8–12 weeks",
        "path": "/interview/learning/teaching-training/"
    },
    {
        "title": "Communication & soft skills",
        "summary": "Spoken English, self-introduction, emails, presentations, teamwork and interview confidence.",
        "category": "Soft skills",
        "field": "nonit",
        "level": "All levels",
        "duration": "4–6 weeks",
        "path": "/interview/learning/communication-soft-skills/"
    }
];
