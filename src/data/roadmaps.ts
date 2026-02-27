import { Node, Edge } from "reactflow";
import { NodeData } from "@/src/components/roadmap/CustomNode";

export const frontendNodes: Node<NodeData>[] = [
    {
        id: "internet",
        type: "custom",
        position: { x: 250, y: 0 },
        data: {
            label: "Internet",
            status: "not-started",
            category: "frontend",
            resources: 4,
            link: "https://roadmap.sh/guides/what-is-internet",
            description: "How does the internet work? What is HTTP? Browsers and how they work. DNS and how it works. Domain Name. What is hosting?",
            resourceLinks: [
                { title: "How does the Internet Work?", url: "https://roadmap.sh/guides/what-is-internet", type: "article" },
                { title: "What is HTTP?", url: "https://roadmap.sh/guides/what-is-http", type: "article" },
                { title: "Browsers and how they work?", url: "https://roadmap.sh/guides/how-web-browsers-work", type: "article" },
                { title: "DNS and how it works?", url: "https://roadmap.sh/guides/dns-in-one-picture", type: "article" }
            ]
        }
    },
    {
        id: "html",
        type: "custom",
        position: { x: 250, y: 100 },
        data: {
            label: "HTML",
            status: "locked",
            category: "frontend",
            resources: 5,
            link: "https://roadmap.sh/html",
            description: "HTML stands for HyperText Markup Language. It is the standard markup language for Web pages.",
            resourceLinks: [
                { title: "W3Schools HTML Tutorial", url: "https://www.w3schools.com/html/", type: "course" },
                { title: "MDN HTML Basics", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/HTML_basics", type: "documentation" },
                { title: "Semantic HTML", url: "https://www.freecodecamp.org/news/semantic-html5-elements/", type: "article" },
                { title: "Forms and Validations", url: "https://developer.mozilla.org/en-US/docs/Learn/Forms", type: "documentation" },
                { title: "SEO Basics", url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide", type: "article" }
            ]
        }
    },
    {
        id: "css",
        type: "custom",
        position: { x: 250, y: 200 },
        data: {
            label: "CSS",
            status: "locked",
            category: "frontend",
            resources: 6,
            link: "https://roadmap.sh/css",
            description: "CSS is the language we use to style an HTML document. CSS describes how HTML elements should be displayed.",
            resourceLinks: [
                { title: "W3Schools CSS Tutorial", url: "https://www.w3schools.com/css/", type: "course" },
                { title: "MDN CSS Basics", url: "https://developer.mozilla.org/en-US/docs/Learn/Getting_started_with_the_web/CSS_basics", type: "documentation" },
                { title: "Flexbox Froggy", url: "https://flexboxfroggy.com/", type: "interactive" },
                { title: "Grid Garden", url: "https://cssgridgarden.com/", type: "interactive" },
                { title: "Responsive Web Design", url: "https://web.dev/responsive-web-design-basics/", type: "article" },
                { title: "Tailwind CSS", url: "https://tailwindcss.com/docs", type: "documentation" }
            ]
        }
    },
    {
        id: "javascript",
        type: "custom",
        position: { x: 250, y: 300 },
        data: {
            label: "JavaScript",
            status: "locked",
            category: "frontend",
            resources: 7,
            link: "https://roadmap.sh/javascript",
            description: "JavaScript is the programming language of the Web. It allows you to add interactivity to your pages.",
            resourceLinks: [
                { title: "JavaScript.info", url: "https://javascript.info/", type: "book" },
                { title: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", type: "documentation" },
                { title: "Eloquent JavaScript", url: "https://eloquentjavascript.net/", type: "book" },
                { title: "Namaste JavaScript (YouTube)", url: "https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP", type: "video" },
                { title: "ES6+ Features", url: "https://www.freecodecamp.org/news/es6-cheatsheet-javascript-es6-features/", type: "article" },
                { title: "Fetch API", url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch", type: "documentation" },
                { title: "DOM Manipulation", url: "https://www.freecodecamp.org/news/what-is-the-dom-document-object-model-meaning-in-javascript/", type: "article" }
            ]
        }
    },
    {
        id: "vcs",
        type: "custom",
        position: { x: 100, y: 300 },
        data: {
            label: "Version Control",
            status: "locked",
            category: "tools",
            resources: 3,
            link: "https://roadmap.sh/git",
            description: "Version control systems are a category of software tools that help a software team manage changes to source code over time.",
            resourceLinks: [
                { title: "Git Documentation", url: "https://git-scm.com/doc", type: "documentation" },
                { title: "Learn Git Branching", url: "https://learngitbranching.js.org/", type: "interactive" },
                { title: "GitHub Guides", url: "https://guides.github.com/", type: "article" }
            ]
        }
    },
    {
        id: "react",
        type: "custom",
        position: { x: 250, y: 400 },
        data: {
            label: "React",
            status: "locked",
            category: "frontend",
            resources: 5,
            link: "https://roadmap.sh/react",
            description: "React is a JavaScript library for building user interfaces.",
            resourceLinks: [
                { title: "Official React Docs", url: "https://react.dev/", type: "documentation" },
                { title: "React Tutorial for Beginners", url: "https://www.youtube.com/watch?v=SqcY0GlETPk", type: "video" },
                { title: "Hooks Guide", url: "https://react.dev/reference/react", type: "documentation" },
                { title: "Redux Toolkit", url: "https://redux-toolkit.js.org/", type: "documentation" },
                { title: "React Router", url: "https://reactrouter.com/", type: "documentation" }
            ]
        }
    },
    {
        id: "package-managers",
        type: "custom",
        position: { x: 400, y: 300 },
        data: {
            label: "Package Managers",
            status: "locked",
            category: "tools",
            resources: 2,
            link: "https://roadmap.sh/guides/npm-yarn-pnpm",
            description: "Package managers allow you to manage the dependencies (external code written by you or someone else) that your project needs to work correctly.",
            resourceLinks: [
                { title: "NPM Docs", url: "https://docs.npmjs.com/", type: "documentation" },
                { title: "Yarn vs NPM", url: "https://www.freecodecamp.org/news/npm-vs-yarn-which-one-to-choose/", type: "article" }
            ]
        }
    }
];

export const frontendEdges: Edge[] = [
    { id: "e-internet-html", source: "internet", target: "html", animated: true },
    { id: "e-html-css", source: "html", target: "css", animated: true },
    { id: "e-css-js", source: "css", target: "javascript", animated: true },
    { id: "e-js-react", source: "javascript", target: "react", animated: true },
    { id: "e-vcs-js", source: "vcs", target: "javascript", animated: true },
    { id: "e-pm-js", source: "package-managers", target: "javascript", animated: true },
];
