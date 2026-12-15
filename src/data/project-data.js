const projectData = [
    {
        id: 13,
        title: "The Shark Tank Playbook",
        category: "business",
        image: "shark-tank.png",
        technologies: "Data Analytics & Regression",
        description: "Analyzed 1,485 Shark Tank pitches to show founders their odds of a deal, how much equity they give up, and which Sharks negotiate hardest. QM716 team project.",
        github: null,
        website: "/projects_pdf/Shark_Tank.pdf",
        website2: null
    },
    {
        id: 12,
        title: "Hoka vs On",
        category: "business",
        image: "hoka-vs-on.png",
        technologies: "Marketing Analytics",
        description: "Used 574 social posts and five years of search data to recommend Hoka's next marketing move. MK723 Social Media Listening.",
        github: null,
        website: "/projects_pdf/Hoka_vs_On.pdf",
        website2: null
    },
    {
        id: 11,
        title: "JetBlue Turnaround",
        category: "business",
        image: "jetblue.png",
        technologies: "Strategy & Finance",
        description: "Diagnosed why JetBlue loses money on $9B+ revenue and stress-tested its turnaround plan. MBA Integrated Project.",
        github: null,
        website: "/projects_pdf/JetBlue.pdf",
        website2: null
    },
    {
        id: 0,
        title: "Personal Portfolio",
        category: "app",
        image: "portfolio.png",
        technologies: "React, Gatsby",
        description: "My very own personal portfolio website, the one you are on right now.",
        github: "https://github.com/itsraveen/personal-portfolio"
    },
    {
        id: 1,
        title: "Car Care",
        category: "app",
        image: "carcare2.png",
        technologies: "React, Machine Learning & AWS",
        description: "Using historical bidding data and analyzing economic and political factors through machine learning, CarCare provides users with the optimal bidding price",
        github: "https://github.com/itsraveen/carcare",
        website: "https://docs.google.com/document/d/1qxtsVngabveqGmdvxjh2HRt_FJtxhZKhmqdwThPKvWo/edit?usp=sharing",
        website2: "https://drive.google.com/file/d/1gRz5KwPy61Di5bX-yJOruODTvDtaZnq9/view?usp=sharing"
    },
    {
        id: 2,
        title: "tApp",
        category: "app",
        image: "tApp.png",
        technologies: "Java, JavaFX",
        description: "tApp is a desktop application for tutors to manage your students. While it has a GUI, most of the user interactions happen using a CLI (Command Line Interface).",
        github: "https://github.com/AY2122S1-CS2103-W14-4/tp",
        website: "https://ay2122s1-cs2103-w14-4.github.io/tp/",
        website2: null
    },
    {
        id: 3,
        title: "HOwGO",
        category: "app",
        image: "NUSHOwGO.png",
        technologies: "Flutter, Firebase",
        description: "HOwGO, aims to facilitate ease of navigation across NUS campus using campus street view while providing relevant information regarding the facilities. Additionally, however also aims to provide users with possible nearby study areas that they could visit in between lessons.",
        github: "https://github.com/itsraveen/AY20-21_HOwGO_Orbital",
        website: null,
        website2: null // No website provided
    },
    {
        id: 4,
        title: "Habitouch",
        category: "app",
        image: "habitouch.png",
        technologies: "Flutter, Firebase",
        description: "Habitouch is a one stop application that connects non-profit organisations with interested volunteers. Habitouch provides a unified platform that allows these organisations to promote their projects to willing contributors and volunteers through relevant information and engaging videos. <br> Google Students' Developer Club Hack For Good Finalist.",
        github: "https://github.com/itsraveen/hack-for-good",
        website: null,
        website2: null // No website provided
    },
    {
        id: 5,
        title: "HomeQuest",
        category: "uiux",
        image: "HomeQuest.png",
        technologies: "Figma, UiUx Design",
        description: "HomeQuest, is an Figma prototype application that provides location rankings for people looking to rent an appartment/room both long term. It is carefully designed with the users in mind, allowing them to find appartments based on their needs, and also liaise with the owners.",
        github: null,
        website: "https://bit.ly/raveen-homequest",
        website2: null // No website provided
    },
    {
        id: 6,
        title: "FlutTile",
        category: "app",
        image: "FlutTile.png",
        technologies: "Flutter, Firebase",
        description: "FlutTile is a simple and straightforward puzzle game, while having varying difficulty levels and different game modes. This Flutter mobile game was developed with the use of some Flutter Animations as part of the Flutter Puzzle Hack.",
        github: "https://github.com/itsraveen/Flutter_Puzzle_Hack",
        website: null,
        website2: null // No website provided
    },
    {
        id: 7,
        title: "NUwhereS",
        category: "uiux",
        image: "NUwhereS.png",
        technologies: "Figma, UiUx Design",
        description: "NUwhereS is a mobile application that provides accurate navigation services so that NUS students can travel around NUS with ease and explore the campus venues and facilites. Other than that, NUwhereS also acts as a social media platform for students to share about the various facilities in NUS.",
        github: null,
        website: "https://nuwherescs3240.wordpress.com",
        website2: null // No website provided
    },
    {
        id: 8,
        title: "Optimizing Home Layout with CNNs",
        category: "others",
        image: "3244ml.png",
        technologies: "Machine Learning Research Paper",
        description: "Small apartments and rooms are common in Singapore due to its limited land. To optimize the home layout, we trained a machine learning model with CNNs to predict the ideal location to position furniture for a given 2D floor plan. Our model allows users to visualize potential optimized layout of their homes before they commit to furnishing.",
        github: null,
        website: "https://drive.google.com/file/d/1lDaoAyG5urdbkJPfs_csqEFm2G4JfZ_h/view?usp=sharing",
        website2: null // No website provided
    },
    {
        id: 9,
        title: "AlFresco",
        category: "app",
        image: "alfresco.png",
        technologies: "Web Scraping, Sentiment Analysis",
        description: "Inspired by all the ruined outings we had, my team and I made a Telegram Bot that one can use before heading out. It gives timely updates on the current weather and uses web scraping and sentiment analysis algorithms to provide an overall review of the places one intends to head to.",
        github: null,
        website: "https://drive.google.com/file/d/1lDaoAyG5urdbkJPfs_csqEFm2G4JfZ_h/view?usp=sharing",
        website2: null // No website provided
    },
    {
        id: 10,
        title: "CheckMed",
        category: "business",
        image: "checkmed.png",
        technologies: "Start-up Pitch Deck",
        description: "CheckMed is a MedTech Startup which uses Artificial Intelligence to provide personalized guidance and ongoing support to better plan and manage Medical Screenings to increase the uptake of medical screenings in Singapore.",
        github: null,
        website: "https://docs.google.com/presentation/d/12pTUQCoou2asPTnm_92mHXmIL7d9b47M/edit?usp=sharing&ouid=110786964280197235786&rtpof=true&sd=true",
        website2: null // No website provided
    },
];
  
export default projectData;
  