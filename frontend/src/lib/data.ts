export const portfolioData = {
  home: {
    name: "Suneetha Tadi",
    title: "Software Engineer – Full-Stack & AI/ML",
    location: "Los Angeles, CA",
    phone: "(669) 269-1838",
    email: "tadi.suneetha25@gmail.com",
    linkedin: "https://www.linkedin.com/in/suneethatadi",
    summary: "Dynamic Software Engineer with over 3 years of hands-on experience in architecting scalable full-stack web applications and microservices using React, Spring Boot, and FastAPI. Expertise in elevating product performance, reliability, and developer productivity across fintech, education, and enterprise sectors. Pioneers in embedding NLP and LLM-driven innovations (via Hugging Face, TensorFlow, PyTorch) to deliver personalized user experiences, advanced analytics, and sentiment-driven insights, resulting in measurable boosts like 30%+ retention rates and 40% faster development cycles.",
    heroImage: "https://images.unsplash.com/photo-1615965763777-785b2b0e9162?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1ODF8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbmRpYW4lMjB3b21hbiUyMHNvZnR3YXJlJTIwZW5naW5lZXIlMjBwb3J0cmFpdHxlbnwwfHx8fDE3NzA0MDg1MTN8MA&ixlib=rb-4.1.0&q=85",
    ctaButton: "Get in Touch"
  },
  experience: [
    {
      role: "Software Developer",
      company: "iCode School Franchise",
      location: "Dallas, TX",
      dates: "Sep 2024 – Current",
      achievements: [
        "Engineered core AI-driven personalization platform using React, FastAPI, and TensorFlow on AWS Lambda, serving 2,000+ students and driving a 25% increase in lesson completion rates, which translated to 30% higher student retention and enhanced educational outcomes over 6 months.",
        "Developed generative AI features with TensorFlow and Hugging Face LLMs for real-time lesson adaptations and recommendations, empowering students and instructors with tailored content that improved engagement and learning efficiency.",
        "Architected NLP pipelines leveraging Hugging Face (BERT/DistilBERT) for real-time sentiment and intent analysis on 15,000+ feedback records, automating workflows to slash model update cycles by 40% (from 10 to 6 days), enabling faster iterations and data-driven improvements.",
        "Implemented scalable inference layer with FastAPI and AWS autoscaling, achieving <200ms p95 latency for ~500 concurrent requests and 99.5% uptime, with robust model versioning for seamless rollbacks, minimizing downtime and enhancing system reliability.",
        "Advanced MLOps and CI/CD for AI services using Docker, GitHub Actions, and Jenkins, incorporating automated evaluations and one-click deploys to reduce time-to-production by 85% (from 4 hours to 30 minutes) and significantly lower incident rates."
      ]
    },
    {
      role: "Java Full Stack Developer",
      company: "Sagent",
      location: "Irving, TX",
      dates: "Jul 2024 – Jun 2025",
      achievements: [
        "Delivered comprehensive full-stack mortgage SaaS features with Spring Boot backend and React/TypeScript UI, integrated with PostgreSQL and Elasticsearch, handling over $1M in annual transactions for 10,000+ users, ensuring secure and efficient financial operations.",
        "Managed end-to-end development from database schema design to responsive React components, enhancing data consistency and reducing production issues by 50%, leading to smoother user experiences and lower maintenance costs.",
        "Constructed CI/CD pipelines using Jenkins, Docker, Kubernetes, and AWS CloudWatch, elevating automated test coverage to 95% and cutting deployment times by 83% (from 2 hours to 20 minutes), accelerating release velocity and team productivity.",
        "Optimized backend performance with Spring Boot profiling and connection pooling, boosting throughput by 40% and service availability from 94% to 98.5%, resulting in more reliable services and improved customer satisfaction."
      ]
    },
    {
      role: "Software Engineer Intern",
      company: "UL Solutions",
      location: "Fremont, CA",
      dates: "May 2024 – Jul 2024",
      achievements: [
        "Optimized React application for 5,000+ concurrent users by implementing lazy loading, code splitting, and request throttling, reducing page load times by 30% and elevating Core Web Vitals, which enhanced user retention and SEO rankings.",
        "Automated AWS EC2 and RDS provisioning with Terraform and Jenkins, slashing environment setup time by 95% (from 3 hours to 10 minutes) and standardizing stacks across dev, test, and production for consistent, error-free deployments."
      ]
    },
    {
      role: "Software Engineer",
      company: "Accenture",
      location: "Hyderabad, India",
      dates: "Nov 2021 – Jul 2022",
      achievements: [
        "Developed full-stack features for Fortune 500 clients using Java/J2EE backends and React frontends, optimizing Oracle and PostgreSQL databases to improve throughput by 20%, enabling faster data processing and scalable enterprise solutions.",
        "Applied SSR, async data fetching, and code splitting to decrease initial React page load times by 30%, contributing to superior customer feedback and higher engagement on critical application pages.",
        "Built CI/CD pipelines for Spring Boot and Node.js services with Docker, Jenkins, Azure, and Terraform, standardizing deployments and shortening release cycles by 25%, fostering agile development across teams.",
        "Automated schema migrations and data transforms with Python, reducing manual release work by 20% and minimizing errors in production environments."
      ]
    },
    {
      role: "Web Developer Intern",
      company: "Technical Hub, Aditya University",
      location: "India",
      dates: "May 2020 - Oct 2021",
      achievements: [
        "Designed and deployed full-stack web platforms with Python (Django/Flask) backends, JavaScript/React frontends, and MySQL, providing real-time analytics dashboards for 500+ projects and 3,000+ students, streamlining educational tracking.",
        "Created responsive, interactive dashboards for student progress, incorporating lazy loading and optimized state management to boost frontend responsiveness, reducing load times and improving usability.",
        "Collaborated with stakeholders to refine requirements, iterate on UI/UX, and manage releases, increasing dashboard adoption by 40% and cutting support requests for progress tracking by 50%."
      ]
    }
  ],
  skills: {
    programmingLanguages: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "C++"],
    frontend: ["React.js", "Next.js", "Angular", "TypeScript", "Redux", "React Router", "SSR", "Performance Optimization", "Responsive UI"],
    backendAndApis: ["Spring Boot", "FastAPI", "Node.js", "Express.js", "Django", "REST", "Microservices", "Event-Driven Architecture", "OAuth2", "RBAC"],
    cloudAndDevops: ["AWS (Lambda, EC2, S3, CloudWatch)", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "CI/CD Pipelines"],
    dataAndStorage: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Elasticsearch", "Schema Design", "Query Optimization"],
    aiAndMl: ["Generative AI", "LLMs", "BERT/DistilBERT", "TensorFlow", "PyTorch", "Scikit-Learn", "Hugging Face", "Sentiment Analysis", "RAG", "Prompt Engineering"],
    additional: ["gRPC", "GraphQL", "WebSockets", "Kafka", "RabbitMQ", "ELK", "Prometheus", "Grafana", "Terraform", "TDD", "Automated Testing"]
  },
  projects: [
    {
      title: "Local LLM Code Augmentation CLI",
      description: "Developed a privacy-focused CLI tool using Python, Ollama, and Hugging Face transformers for on-device code completion, refactoring, and documentation, ideal for secure development workflows.",
      technologies: ["Python", "Ollama", "Hugging Face Transformers"],
      achievements: ["Supported per-repository configs and batch processing, cutting routine editing time by 30-40%, enhancing developer productivity in sensitive environments."],
      image: "https://images.unsplash.com/photo-1620555791739-438a95e7ff65?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBuZXVyYWwlMjBuZXR3b3JrJTIwYmx1ZSUyMG5hdnklMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3MDQwODUxOHww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "Continual Learning-Based Stock Price Predictor",
      description: "Created a Python-based pipeline with Scikit-Learn, TensorFlow, and LSTM models for daily stock forecasting, incorporating ensemble techniques for robust predictions.",
      technologies: ["Python", "Scikit-Learn", "TensorFlow", "LSTM"],
      achievements: ["Achieved ~12% accuracy gain over baselines on historical data; implemented sliding-window features and automated retraining to adapt to real-time market shifts, aiding informed investment decisions."],
      image: "https://images.unsplash.com/photo-1748362904327-a58fc1f0bced?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBuZXVyYWwlMjBuZXR3b3JrJTIwYmx1ZSUyMG5hdnklMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3MDQwODUxOHww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "Context-Aware Sentiment Analysis Engine",
      description: "Built a BERT/DistilBERT + bidirectional LSTM model for multi-turn sentiment analysis in dialogues, capturing conversation history for nuanced insights.",
      technologies: ["BERT/DistilBERT", "LSTM", "TensorFlow/PyTorch"],
      achievements: ["Improved F1-score by 8-10% on 5,000+ labeled examples; boosted performance on domain-specific conversations, enabling applications in customer service and social analytics."],
      image: "https://images.unsplash.com/photo-1582613051119-76ac733b8678?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHw0fHxhYnN0cmFjdCUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBuZXVyYWwlMjBuZXR3b3JrJTIwYmx1ZSUyMG5hdnklMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3MDQwODUxOHww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "AI-Powered Chatbot for Customer Support",
      description: "Designed a full-stack chatbot using Next.js frontend, FastAPI backend, and fine-tuned LLMs from Hugging Face, integrated with RAG for context-aware responses in e-commerce.",
      technologies: ["Next.js", "FastAPI", "Hugging Face LLMs", "RAG", "PostgreSQL"],
      achievements: ["Reduced customer query resolution time by 50%, handling 1,000+ daily interactions with 95% accuracy; deployed on AWS for scalability, driving 25% higher satisfaction scores."],
      featured: true,
      image: "https://images.unsplash.com/photo-1620555791739-438a95e7ff65?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBuZXVyYWwlMjBuZXR3b3JrJTIwYmx1ZSUyMG5hdnklMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3MDQwODUxOHww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "RAG-Based Knowledge Search Engine",
      description: "Engineered a search platform leveraging Pinecone vector DB, LangChain, and OpenAI embeddings for enterprise knowledge management, with React UI for intuitive querying.",
      technologies: ["React", "LangChain", "Pinecone", "OpenAI", "FastAPI"],
      achievements: ["Enhanced search relevance by 35% over traditional methods; supported 10,000+ documents, reducing research time for teams and improving decision-making efficiency."],
      featured: true,
      image: "https://images.unsplash.com/photo-1748362904327-a58fc1f0bced?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBuZXVyYWwlMjBuZXR3b3JrJTIwYmx1ZSUyMG5hdnklMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3MDQwODUxOHww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "Computer Vision App for Object Detection",
      description: "Developed a mobile-web hybrid app using TensorFlow.js and Next.js for real-time object detection, optimized for low-latency on edge devices.",
      technologies: ["TensorFlow.js", "Next.js", "YOLO Model", "WebRTC"],
      achievements: ["Achieved 90% detection accuracy on diverse datasets; integrated with AWS IoT for smart home applications, cutting response times by 60% and enabling practical AR experiences."],
      image: "https://images.unsplash.com/photo-1582613051119-76ac733b8678?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHw0fHxhYnN0cmFjdCUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBuZXVyYWwlMjBuZXR3b3JrJTIwYmx1ZSUyMG5hdnklMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3MDQwODUxOHww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "Blockchain-Integrated Fintech Wallet",
      description: "Built a secure wallet app with Next.js, Solidity smart contracts, and Ethereum integration, featuring AI-driven fraud detection via ML models.",
      technologies: ["Next.js", "Solidity", "Web3.js", "Scikit-Learn", "MongoDB"],
      achievements: ["Processed $500K+ in simulated transactions with zero breaches; AI layer reduced fraud incidents by 40%, promoting trust in decentralized finance."],
      image: "https://images.unsplash.com/photo-1620555791739-438a95e7ff65?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwzfHxhYnN0cmFjdCUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBuZXVyYWwlMjBuZXR3b3JrJTIwYmx1ZSUyMG5hdnklMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3MDQwODUxOHww&ixlib=rb-4.1.0&q=85"
    },
    {
      title: "Sustainable AI Model for Climate Prediction",
      description: "Created an energy-efficient ML pipeline using PyTorch and satellite data for climate forecasting, optimized for low-carbon footprints.",
      technologies: ["PyTorch", "Satellite APIs", "Scikit-Learn", "Docker"],
      achievements: ["Predicted weather patterns with 15% better accuracy than baselines; reduced computational energy use by 50%, supporting eco-friendly AI research and policy-making."],
      image: "https://images.unsplash.com/photo-1748362904327-a58fc1f0bced?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NTYxODd8MHwxfHNlYXJjaHwyfHxhYnN0cmFjdCUyMGFydGlmaWNpYWwlMjBpbnRlbGxpZ2VuY2UlMjBuZXVyYWwlMjBuZXR3b3JrJTIwYmx1ZSUyMG5hdnklMjBiYWNrZ3JvdW5kfGVufDB8fHx8MTc3MDQwODUxOHww&ixlib=rb-4.1.0&q=85"
    }
  ],
  contact: {
    formFields: ["name", "email", "message"],
    submissionMessage: "Thank you for reaching out! I'll get back to you soon.",
    socialLinks: {
      linkedin: "https://www.linkedin.com/in/suneethatadi",
      github: "https://github.com/suneethatadi",
      twitter: "https://twitter.com/suneethatadi"
    }
  },
  education: [
    {
      degree: "Master of Science in Computer Science",
      institution: "California State University, Chico",
      dates: "Aug 2024"
    },
    {
      degree: "Bachelor of Engineering in Computer Science and Engineering",
      institution: "Aditya University, Surampalem, Andhra Pradesh",
      dates: "Aug 2021"
    }
  ]
};
