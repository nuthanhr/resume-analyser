// scoringLogic.js - Defines the unique scoring weights and keywords for each company gravity zone

const companyScoringLogic = {
    google: {
        name: "Google",
        themeColor: "#00f3ff", // Will use CSS vars for multi-color but this is base
        weights: { skills: 0.4, experience: 0.3, projects: 0.3 },
        keywords: {
            strong: ["data structures", "algorithms", "dsa", "optimization", "scalability", "open-source", "c++", "go", "kubernetes"],
            weak: ["basic", "beginner", "html", "css"] // Example penalties if only basic skills found
        },
        feedback: {
            high: "Excellent algorithmic problem-solving and open-source presence.",
            low: "Focus more on Data Structures, Algorithms, and system optimization."
        }
    },
    microsoft: {
        name: "Microsoft",
        themeColor: "#00a4ef",
        weights: { skills: 0.3, experience: 0.4, projects: 0.3 },
        keywords: {
            strong: ["c#", ".net", "azure", "collaboration", "teamwork", "internship", "agile", "enterprise"],
            weak: ["solo", "independent"]
        },
        feedback: {
            high: "Strong practical experience and teamwork indicators align with Microsoft's culture.",
            low: "Highlight more collaborative projects, internships, and enterprise technologies."
        }
    },
    apple: {
        name: "Apple",
        themeColor: "#f5f5f7",
        weights: { skills: 0.2, experience: 0.3, projects: 0.5 },
        keywords: {
            strong: ["swift", "objective-c", "ui/ux", "design", "creativity", "innovation", "pixel-perfect", "performance"],
            weak: ["backend only", "data entry"]
        },
        feedback: {
            high: "Outstanding focus on user experience, design, and innovative projects.",
            low: "Apple values design and user-centric innovation. Enhance UI/UX project descriptions."
        }
    },
    oracle: {
        name: "Oracle",
        themeColor: "#f80000",
        weights: { skills: 0.5, experience: 0.3, projects: 0.2 },
        keywords: {
            strong: ["sql", "database", "dbms", "java", "backend", "certification", "cloud", "oci", "enterprise"],
            weak: ["frontend UI"]
        },
        feedback: {
            high: "Solid foundation in enterprise backend technologies and database management.",
            low: "Emphasize backend architecture, SQL proficiency, and enterprise-level system design."
        }
    },
    amazon: {
        name: "Amazon",
        themeColor: "#ffaa00",
        weights: { skills: 0.3, experience: 0.4, projects: 0.3 },
        keywords: {
            strong: ["leadership", "ownership", "impact", "aws", "distributed systems", "scalability", "metrics", "customer"],
            weak: ["assisted", "helped"] // Amazon likes strong action verbs
        },
        feedback: {
            high: "Great alignment with Leadership Principles, focusing on ownership and scalable impact.",
            low: "Quantify your impact more clearly and highlight ownership of scalable projects."
        }
    },
    meta: {
        name: "Meta",
        themeColor: "#bc13fe",
        weights: { skills: 0.4, experience: 0.2, projects: 0.4 },
        keywords: {
            strong: ["react", "graphql", "social", "impact", "full-stack", "millions", "performance", "hackathon"],
            weak: ["legacy"]
        },
        feedback: {
            high: "Strong full-stack capabilities with projects demonstrating real-world social impact.",
            low: "Focus on modern full-stack tools (React/GraphQL) and highlight the scale of user impact."
        }
    }
};

// Dummy Resume Data to simulate the AI parsing
const dummyResumeData = {
    skills: ["React", "Node.js", "Python", "AWS", "SQL", "System Design"],
    experience: "Worked on distributed systems, optimizing backend performance. Led a team of 4 engineers.",
    projects: "Built an open-source scalable social platform using React and GraphQL. Contributed to various hackathons."
};

// Expose globally
window.companyScoringLogic = companyScoringLogic;
window.dummyResumeData = dummyResumeData;
