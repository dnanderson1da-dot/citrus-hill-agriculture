const icons = {
  leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M11 20A7 7 0 0 1 4 13C4 6 12 4 20 4c0 8-2 16-9 16Z"/><path d="M4 20c4-7 9-9 16-16"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  briefcase: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1"/><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 12h18"/><path d="M12 12v2"/></svg>',
  flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 3h6"/><path d="M10 3v6l-5 8a3 3 0 0 0 2.5 4.5h9A3 3 0 0 0 19 17l-5-8V3"/><path d="M8 15h8"/></svg>',
  award: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="8" r="6"/><path d="m9 13-2 8 5-3 5 3-2-8"/></svg>',
  sprout: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22V12"/><path d="M12 12C8 12 5 9 5 5c4 0 7 3 7 7Z"/><path d="M12 14c4 0 7-3 7-7-4 0-7 3-7 7Z"/></svg>',
};

const nav = [
  ["home", "Home"],
  ["about", "About Mr. Anderson"],
  ["agriculture-science", "Ag Science & Why It Matters"],
  ["classes", "Agriculture Classes"],
  ["pathways", "Agriculture Pathways"],
  ["ffa", "FFA"],
  ["degrees", "FFA Degrees"],
  ["sae", "SAE Projects"],
  ["careers", "Careers in Agriculture"],
  ["college", "College & Career Connections"],
  ["parents", "Parent Resources"],
  ["partners", "Community Partners"],
  ["highlights", "Program Highlights"],
  ["contact", "Contact"],
];

const syllabusLinks = {
  "Ag Biology": "https://drive.google.com/file/d/121wva04CeERSZZvK6qhxH5TdqJKVck6Y/view?usp=drive_link",
  "Ag Chemistry": "https://drive.google.com/file/d/1uON1o8SNAi3jGX4yFRe_p31L_8cd2tDV/view?usp=drive_link",
  "Aquaponics": "https://drive.google.com/file/d/1gAEKGGZ496g0DagWfchqJl0p_q5HRRT0/view?usp=drive_link",
  "Veterinary Science": "https://drive.google.com/file/d/1Wx65GQEElsRrfEw8JoqV1-IEfEIyB1oz/view?usp=drive_link",
  "Animal Science": "https://drive.google.com/file/d/1FnumQUHHUzukbsyQjQuAAYmjTePLuPoQ/view?usp=drive_link",
};

const classes = [
  {
    title: "Ag Biology",
    description:
      "Ag Biology introduces students to biological science through the lens of agriculture, living systems, ecosystems, genetics, plants, animals, and environmental connections. Students build a foundation for both agriculture pathways.",
    topics: ["Cells and living systems", "Ecology", "Genetics", "Plants and animals", "Environmental connections"],
    skills: ["Scientific thinking", "Lab safety", "Data collection", "Observation", "Problem-solving"],
    careers: "Prepares students for science, environmental, plant, animal, and agriculture pathway careers.",
  },
  {
    title: "Ag Chemistry",
    description:
      "Ag Chemistry connects chemistry concepts to real-world agriculture, including atoms, bonding, chemical reactions, soil chemistry, water quality, fertilizers, nutrients, acids and bases, and environmental impacts. Students learn how chemistry applies to food production, natural resources, plant growth, and agricultural systems.",
    topics: ["Atoms and bonding", "Reactions", "Soil chemistry", "Water quality", "Fertilizers and nutrients"],
    skills: ["Lab analysis", "Measurement", "Chemical safety", "Water testing", "Evidence-based reasoning"],
    careers: "Connects to food science, soil science, water resources, environmental science, and ag technology.",
  },
  {
    title: "Aquaponics",
    description:
      "Aquaponics focuses on sustainable food production through the connection between fish, plants, bacteria, water quality, and controlled environment agriculture. Students study aquaculture, hydroponics, the nitrogen cycle, fish health, plant growth, system design, and sustainability.",
    topics: ["Aquaculture", "Hydroponics", "Nitrogen cycle", "Fish health", "System design"],
    skills: ["System monitoring", "Water testing", "Troubleshooting", "Plant production", "Sustainability thinking"],
    careers: "Supports careers in controlled environment agriculture, water quality, food production, and sustainability.",
  },
  {
    title: "Veterinary Science",
    description:
      "Veterinary Science introduces students to animal health, anatomy, physiology, disease prevention, veterinary careers, animal handling, clinical skills, and the science behind caring for companion animals, livestock, and other species.",
    topics: ["Animal anatomy", "Physiology", "Disease prevention", "Animal handling", "Veterinary careers"],
    skills: ["Clinical awareness", "Responsible handling", "Observation", "Communication", "Career readiness"],
    careers: "Prepares students for veterinary medicine, animal care, animal health, and animal science fields.",
  },
  {
    title: "Animal Science",
    description:
      "Animal Science explores livestock, companion animals, animal anatomy and physiology, nutrition, reproduction, genetics, health, welfare, animal industries, and career opportunities connected to animal care and production.",
    topics: ["Livestock and companion animals", "Nutrition", "Reproduction", "Genetics", "Animal industries"],
    skills: ["Animal evaluation", "Industry literacy", "Care planning", "Record keeping", "Ethical decision-making"],
    careers: "Connects to animal science, veterinary science, livestock management, nutrition, and animal care careers.",
  },
];

const pageData = {
  about: {
    title: "About Mr. Anderson",
    intro:
      "I teach Agriculture Science at Citrus Hill High School, and my goal is to help students see that agriculture is one of the most important and innovative industries in the world.",
    sections: [
      ["Who I Am", "I am an Agriculture Science teacher at Citrus Hill High School. I support students as they explore science, leadership, career skills, FFA, SAE projects, sustainability, food systems, and the many career pathways connected to agriculture."],
      ["Education, Credentials, and Industry Preparation", ["Master’s in Agricultural Science", "B.S. in Agricultural Science", "A.S. in Agriculture Technology", "Business minor", "Livestock Production Management Certification", "California Teaching Credential", "Agriculture Specialist Credential", "Study Abroad: Costa Rica, Sustainable Agriculture", "Study Abroad: Canada, NPO"]],
      ["What I Teach", "I currently teach Agriculture Chemistry and Soil Science and Aquaponics. Both courses connect science to real agricultural systems, hands-on learning, FFA involvement, SAE experiences, and future college and career opportunities."],
      ["Why I Teach Agriculture", "I teach agriculture because it gives students a place to grow. Whether students are interested in science, animals, business, technology, environmental sustainability, food production, or leadership, agriculture connects their interests to real-world problems and meaningful careers."],
      ["My Teaching Philosophy", "I believe students learn best when classroom ideas connect to real work, real problems, and real opportunities. Agriculture education gives students a reason to take science, responsibility, and leadership seriously because they can see how those skills matter beyond school."],
      ["My Goal for Students", "My goal is for students to leave the program with confidence, technical skills, communication skills, career awareness, leadership experience, and a stronger sense of what they can contribute."],
    ],
  },
  "agriculture-science": {
    title: "Agriculture Science and Why It Matters",
    intro:
      "Agriculture is much bigger than farming. It is science, technology, business, leadership, sustainability, and problem-solving, and every person depends on it every day.",
    sections: [
      ["Agriculture Includes", ["Animal science", "Plant science", "Food science", "Environmental science", "Soil science", "Natural resources", "Agricultural business", "Biotechnology", "Veterinary science", "Welding, mechanics, and construction", "Aquaponics and sustainable food systems", "Ag technology, drones, sensors, and automation"]],
      ["Agriculture Is Bigger Than Most People Realize", "Agriculture is science, technology, business, leadership, sustainability, and problem-solving. Every person depends on agriculture every day through food, clothing, shelter, natural resources, and the environment."],
      ["Agriculture Education Is Important Because", ["Agriculture feeds, clothes, and supports society", "Agriculture connects to science, technology, engineering, and math", "Agriculture careers are essential and constantly changing", "Food security and sustainability are major global issues", "Agriculture teaches responsibility, leadership, problem-solving, and work ethic", "Agriculture helps students explore real careers before graduating high school"]],
      ["Why Students Should Take Agriculture Seriously", "Agriculture is not just about where food comes from. It is about science, innovation, sustainability, business, leadership, and solving real-world problems. Agriculture classes, FFA, and SAE help students build evidence of skills that colleges, employers, scholarship committees, and community partners can recognize."],
    ],
  },
};

const careerGroups = {
  "Animal Science Careers": ["Veterinarian", "Veterinary technician", "Animal nutritionist", "Livestock manager", "Animal breeder", "Zookeeper", "Animal welfare specialist", "Feed sales representative"],
  "Plant and Soil Science Careers": ["Agronomist", "Soil scientist", "Crop advisor", "Greenhouse manager", "Plant breeder", "Horticulturist", "Pest control advisor"],
  "Environmental and Natural Resource Careers": ["Wildlife biologist", "Water quality specialist", "Environmental scientist", "Conservation officer", "Forestry technician", "Sustainability coordinator"],
  "Ag Technology Careers": ["Drone operator", "Precision agriculture specialist", "GIS technician", "Ag robotics technician", "Data analyst for agriculture", "Irrigation technology specialist"],
  "Food Science Careers": ["Food safety inspector", "Food scientist", "Quality control technician", "Product development specialist", "Meat scientist", "Dairy technologist"],
  "Ag Business Careers": ["Farm/ranch manager", "Ag sales representative", "Marketing specialist", "Ag loan officer", "Commodity trader", "Supply chain manager"],
};

const collegeGroups = {
  "If You Like Animals": ["Animal Science", "Veterinary Science", "Zoology", "Biology", "Animal Nutrition", "Dairy Science", "Equine Science", "Poultry Science"],
  "If You Like Plants": ["Plant Science", "Crop Science", "Horticulture", "Soil Science", "Agronomy", "Botany", "Environmental Horticulture"],
  "If You Like the Environment": ["Environmental Science", "Natural Resources", "Forestry", "Wildlife Biology", "Water Resource Management", "Sustainability Studies"],
  "If You Like Business": ["Agricultural Business", "Agricultural Economics", "Marketing", "Business Administration", "Supply Chain Management"],
  "If You Like Technology": ["Agricultural Engineering", "Biological Systems Engineering", "Precision Agriculture", "GIS/Geospatial Science", "Computer Science", "Data Science"],
  "If You Like Food": ["Food Science", "Nutrition", "Meat Science", "Dairy Science", "Food Safety"],
};

const emergingCareers = ["Drone mapping specialist", "Precision agriculture technician", "Hydroponic systems manager", "Aquaponic systems manager", "Controlled environment agriculture specialist", "Ag robotics technician", "Vertical farming manager", "Sustainable agriculture consultant", "Carbon and climate-smart agriculture specialist", "Food safety technology specialist", "Agricultural data analyst", "Water efficiency specialist", "Regenerative agriculture specialist", "Alternative protein researcher", "Animal health technology specialist"];

const majorDetails = {
  "Animal Science": ["Focuses on animal care, nutrition, reproduction, genetics, health, welfare, and livestock or companion animal industries.", "Veterinary medicine, livestock management, animal nutrition, animal health, feed sales, ranch management.", "Hands-on animal labs, livestock facilities, internship options, anatomy/physiology, nutrition, and pre-vet advising if needed."],
  "Veterinary Science": ["Connects animal anatomy, disease prevention, clinical skills, and animal care to veterinary and animal-health careers.", "Veterinary assistant, veterinary technician, animal health specialist, pre-veterinary pathway, shelter medicine support.", "Animal handling, clinical skill practice, vet clinic experience, medical terminology, and clear transfer options."],
  Zoology: ["Studies animals, evolution, behavior, anatomy, ecology, and how species interact with environments.", "Wildlife biology, zoo work, research, conservation, animal care, graduate school pathways.", "Field biology, ecology, internships, museum/zoo partnerships, and research opportunities."],
  Biology: ["Builds a broad science foundation in living systems, cells, genetics, ecology, anatomy, and physiology.", "Pre-vet, medicine, wildlife biology, biotechnology, environmental science, research, teaching.", "Strong lab courses, advising for graduate/professional school, undergraduate research, and internship support."],
  "Animal Nutrition": ["Studies how feed, nutrients, digestion, and ration design affect animal health, growth, production, and performance.", "Animal nutritionist, feed company roles, livestock production, dairy/poultry/equine nutrition, research.", "Nutrition labs, animal science foundation, feed formulation, chemistry, and industry internship options."],
  "Dairy Science": ["Focuses on dairy cattle, milk production, herd health, nutrition, reproduction, dairy foods, and dairy business.", "Dairy management, dairy nutrition, milk quality, food processing, herd health, sales and consulting.", "Dairy facilities, animal management courses, food safety, reproduction, and agriculture business classes."],
  "Equine Science": ["Connects horse care, nutrition, reproduction, behavior, training, facility management, and equine business.", "Equine management, breeding, training support, therapy programs, sales, nutrition, veterinary support.", "Horse facilities, hands-on labs, equine health, business courses, and internship placement."],
  "Poultry Science": ["Studies poultry production, nutrition, genetics, health, welfare, food safety, and poultry business systems.", "Poultry production, flock management, hatchery work, food safety, animal nutrition, quality assurance.", "Animal science, disease prevention, food safety, production management, and industry connections."],
  "Plant Science": ["Studies how plants grow, reproduce, respond to pests, use nutrients, and support food, fiber, nursery, and landscape systems.", "Plant scientist, greenhouse manager, crop advisor, plant breeder, nursery production, research.", "Greenhouse labs, plant physiology, pest management, soil science, crop production, and internships."],
  "Crop Science": ["Focuses on field crops, crop improvement, pest management, irrigation, soil fertility, and production decisions.", "Agronomist, crop advisor, seed industry, pest management, farm management, agricultural research.", "Field labs, crop production, irrigation, soils, pest management, and precision agriculture tools."],
  Horticulture: ["Centers on fruits, vegetables, nursery plants, greenhouse crops, landscapes, and controlled plant production.", "Greenhouse manager, nursery manager, horticulturist, landscape production, hydroponics, plant sales.", "Greenhouse experience, plant propagation, irrigation, pest management, and business/marketing courses."],
  "Soil Science": ["Studies soil chemistry, fertility, biology, structure, mapping, erosion, water movement, and land-use decisions.", "Soil scientist, conservation technician, crop advisor, environmental consultant, water quality specialist.", "Soil labs, field mapping, chemistry, environmental science, GIS, and natural resource coursework."],
  Agronomy: ["Combines crops, soils, irrigation, fertility, pest management, and data to improve field production.", "Agronomist, crop consultant, seed sales, farm management, precision agriculture, research technician.", "Crop science, soil fertility, field scouting, pest management, and data/technology skills."],
  Botany: ["Studies plant biology in depth, including plant anatomy, physiology, classification, genetics, and ecology.", "Plant research, conservation, greenhouse work, restoration, biotechnology, graduate study.", "Plant labs, herbarium or research opportunities, ecology, genetics, and field botany."],
  "Environmental Horticulture": ["Applies plant science to landscapes, nurseries, restoration, urban environments, and sustainable plant systems.", "Nursery production, landscape management, restoration, greenhouse work, urban agriculture, consulting.", "Sustainable landscapes, irrigation, plant identification, nursery production, and design/management courses."],
  "Environmental Science": ["Connects biology, chemistry, ecology, policy, and data to environmental issues like water, land, pollution, and sustainability.", "Environmental scientist, water quality specialist, sustainability coordinator, compliance, conservation.", "Fieldwork, chemistry, GIS, environmental law/policy, lab work, and internship options."],
  "Natural Resources": ["Focuses on managing land, water, forests, wildlife, recreation, and conservation decisions.", "Natural resource technician, conservation officer, forestry technician, watershed work, land management.", "Field courses, GIS, ecology, conservation planning, agency internships, and outdoor labs."],
  Forestry: ["Studies forest ecosystems, tree health, fire ecology, timber, restoration, watershed protection, and forest management.", "Forestry technician, forester, fire prevention, restoration, conservation, public agency roles.", "Field forestry, GIS, fire science, ecology, chainsaw/safety training, and agency connections."],
  "Wildlife Biology": ["Studies wildlife populations, habitat, behavior, conservation, human impacts, and field research methods.", "Wildlife biologist, zookeeper, conservation technician, environmental consultant, research assistant.", "Field research, ecology, statistics, GIS, internships, and wildlife handling/permit experience."],
  "Water Resource Management": ["Focuses on water supply, water quality, irrigation, watersheds, conservation, and policy.", "Water quality specialist, irrigation specialist, watershed technician, environmental planner, utility roles.", "Hydrology, chemistry, GIS, water law/policy, irrigation, and field sampling."],
  "Sustainability Studies": ["Looks at how communities, businesses, farms, and governments can use resources responsibly.", "Sustainability coordinator, climate-smart agriculture, conservation, environmental planning, consulting.", "Data analysis, communication, environmental science, policy, business, and project-based work."],
  "Agricultural Business": ["Combines agriculture with management, finance, marketing, sales, economics, and operations.", "Ag sales, farm/ranch management, ag finance, marketing, supply chain, entrepreneurship.", "Accounting, economics, sales, marketing, ag law, internships, and industry networking."],
  "Agricultural Economics": ["Uses economics and data to understand agriculture markets, prices, policy, trade, risk, and business decisions.", "Commodity trading, ag finance, policy analysis, market research, supply chain, consulting.", "Statistics, economics, finance, data tools, policy, and internship opportunities."],
  Marketing: ["Focuses on understanding audiences, building messages, promoting products, and communicating value.", "Ag marketing, communications, social media, product promotion, sales support, event marketing.", "Portfolio projects, design/media tools, business courses, internships, and communication practice."],
  "Business Administration": ["Builds broad skills in management, finance, operations, entrepreneurship, leadership, and decision-making.", "Management, entrepreneurship, ag business, operations, sales, human resources, supply chain.", "Accounting, management, finance, communication, internships, and leadership opportunities."],
  "Supply Chain Management": ["Studies how products move from producers to processors, distributors, retailers, and customers.", "Food/ag supply chain, logistics, procurement, operations, inventory management, transportation.", "Analytics, operations, logistics software, business courses, internships, and problem-solving projects."],
  "Agricultural Engineering": ["Applies engineering to agriculture systems like irrigation, equipment, structures, automation, water, and processing.", "Ag engineer, irrigation design, equipment systems, robotics, controlled environment agriculture.", "Calculus/physics readiness, design projects, CAD, mechanics, water systems, and engineering accreditation."],
  "Biological Systems Engineering": ["Uses engineering to solve problems involving living systems, water, food, energy, environment, and agriculture.", "Water systems, environmental engineering, food processing, bioenergy, ag technology, sustainability.", "Engineering math/science, design labs, biology/chemistry, coding/data, and hands-on projects."],
  "Precision Agriculture": ["Uses sensors, GPS, drones, data, maps, and equipment to make agriculture more efficient and sustainable.", "Precision ag specialist, drone mapping, irrigation technology, data analyst, equipment technology.", "GIS, drones, data, equipment, agronomy, remote sensing, and software skills."],
  "GIS/Geospatial Science": ["Uses mapping, satellite imagery, GPS, and spatial data to understand land, water, crops, and communities.", "GIS technician, environmental mapping, water planning, drone mapping, natural resource analysis.", "ArcGIS/QGIS, remote sensing, field mapping, data management, and portfolio projects."],
  "Computer Science": ["Builds software, apps, databases, automation, and systems that can support modern agriculture technology.", "Ag software, robotics, data systems, sensors, automation, app development, AI tools.", "Programming, data structures, projects, internships, math, and problem-solving practice."],
  "Data Science": ["Uses statistics, coding, and visualization to turn large data sets into decisions.", "Agricultural data analyst, food systems analyst, precision ag, climate data, supply chain analytics.", "Statistics, Python/R, databases, dashboards, machine learning, and real-world data projects."],
  "Food Science": ["Applies chemistry, biology, microbiology, and processing to make food safe, high quality, and innovative.", "Food scientist, quality assurance, product development, food safety, processing, sensory science.", "Chemistry, microbiology, lab work, food processing, internships, and food safety training."],
  Nutrition: ["Studies how food affects health, growth, performance, and wellness in people or animals depending on the program focus.", "Dietitian pathway, public health nutrition, animal nutrition support, food education, wellness programs.", "Chemistry, biology, anatomy, dietetics requirements if needed, and supervised practice pathways."],
  "Meat Science": ["Focuses on meat quality, processing, food safety, animal products, inspection, and product development.", "Meat scientist, quality control, food safety, processing management, product development.", "Animal science, food science, microbiology, processing labs, and industry internships."],
  "Food Safety": ["Focuses on preventing foodborne illness through sanitation, inspection, testing, regulation, and quality systems.", "Food safety inspector, quality assurance, compliance, lab technician, processing facility roles.", "Microbiology, HACCP/food safety training, lab skills, regulations, and documentation practice."],
};

const coursePurpose = {
  "Ag Biology": "Introduces living systems through agriculture, including ecology, genetics, plants, animals, and environmental connections. This gives students the science foundation needed for both agriculture pathways.",
  "Ag Chemistry": "Connects chemistry to soil, water, nutrients, fertilizers, reactions, and environmental impacts so students can explain how science drives agricultural decisions.",
  Aquaponics: "Serves as the Agriscience capstone by applying biology and chemistry to fish, plants, bacteria, water quality, system design, and sustainable food production.",
  "Veterinary Science": "Applies biology and chemistry to animal health, anatomy, disease prevention, clinical skills, animal handling, and veterinary career preparation.",
  "Animal Science": "Expands students into livestock, companion animals, nutrition, reproduction, genetics, welfare, animal industries, and animal-related career pathways.",
};

const careerDetails = {
  "Environmental scientist": ["Studies environmental conditions, collects data, reviews impacts, and helps organizations meet environmental rules.", "$65k-$115k", "Bachelor’s degree in environmental science, biology, chemistry, natural resources, or a related field; field/lab experience helps."],
  "Water quality specialist": ["Tests and monitors water for agriculture, cities, watersheds, aquaponics, or environmental programs.", "$55k-$100k", "Associate or bachelor’s degree in environmental science, chemistry, water technology, or natural resources; sampling and lab skills are valuable."],
  "Soil scientist": ["Studies soil properties, nutrients, fertility, erosion, and land-use decisions for farms, agencies, or conservation work.", "$65k-$110k", "Bachelor’s degree in soil science, plant science, agronomy, environmental science, or natural resources; graduate study can help."],
  "Plant scientist": ["Improves plant growth, crop quality, pest resistance, and production systems through research and field work.", "$65k-$120k", "Bachelor’s degree in plant science, biology, agronomy, horticulture, or crop science; research experience is useful."],
  "Plant breeder": ["Develops improved plant varieties for yield, disease resistance, flavor, nutrition, climate resilience, or production needs.", "$65k-$125k", "Bachelor’s degree for entry roles; master’s or Ph.D. often preferred for breeding, genetics, and research leadership."],
  "Greenhouse manager": ["Runs greenhouse production, crop scheduling, irrigation, pest control, staff, and plant quality.", "$50k-$95k", "Experience plus a degree/certificate in horticulture, plant science, or controlled environment agriculture; leadership skills matter."],
  "Aquaponics systems manager": ["Maintains fish, plants, bacteria, water chemistry, pumps, filtration, harvest schedules, and system performance.", "$45k-$90k", "Hands-on aquaponics/hydroponics experience, water quality skills, food safety awareness, and agriculture or science coursework."],
  "Agricultural technician": ["Supports agricultural labs, field trials, soil/water testing, crop scouting, data collection, and equipment use.", "$42k-$75k", "Certificate, associate degree, or bachelor’s coursework in agriculture, biology, plant science, chemistry, or environmental science."],
  "Sustainability specialist": ["Helps schools, businesses, farms, or agencies reduce waste, conserve resources, and track sustainability goals.", "$60k-$105k", "Bachelor’s degree in sustainability, environmental science, business, natural resources, or agriculture; data/reporting skills help."],
  "Food production specialist": ["Supports safe, efficient production of food products, crops, or controlled-environment systems.", "$45k-$90k", "Food safety training, agriculture or food science coursework, production experience, and strong problem-solving skills."],
  "Conservation technician": ["Assists with habitat restoration, soil/water conservation, field surveys, mapping, and natural resource projects.", "$40k-$75k", "Associate or bachelor’s coursework in natural resources, environmental science, biology, or conservation; field experience helps."],
  "Agricultural researcher": ["Designs studies, collects data, and tests ways to improve food production, sustainability, crops, animals, or technology.", "$65k-$125k", "Bachelor’s degree for entry roles; master’s or Ph.D. often needed for advanced research leadership."],
  "Hydroponics or controlled environment agriculture specialist": ["Grows crops indoors or in greenhouses using nutrient systems, lighting, climate controls, and data monitoring.", "$48k-$95k", "Hands-on greenhouse/hydroponics experience, plant science knowledge, water/nutrient management, and technical troubleshooting."],
  Veterinarian: ["Diagnoses and treats animals, performs medical procedures, advises owners, and may work with pets, livestock, wildlife, or public health.", "$120k-$200k+", "Doctor of Veterinary Medicine degree, state license, strong animal/science background, and extensive clinical training."],
  "Veterinary technician": ["Assists veterinarians with exams, lab tests, imaging, anesthesia, records, and animal care.", "$40k-$70k", "Usually an accredited veterinary technology program and RVT licensing; animal handling and medical terminology help."],
  "Animal scientist": ["Studies animal nutrition, genetics, reproduction, welfare, behavior, and production systems.", "$65k-$120k", "Bachelor’s degree in animal science or biology; graduate degree often helps for research or advanced industry roles."],
  "Livestock manager": ["Oversees animal care, feeding, breeding, health records, staff, facilities, and production goals.", "$50k-$100k", "Hands-on livestock experience plus animal science, ag business, or production coursework; leadership and record keeping are key."],
  "Animal nutritionist": ["Designs feed programs to support animal health, growth, production, and performance.", "$65k-$125k", "Bachelor’s degree in animal science or nutrition; master’s or Ph.D. often preferred for formulation and consulting roles."],
  "Animal breeder": ["Uses genetics, selection, records, and reproductive planning to improve animal traits and herd/flock quality.", "$45k-$95k", "Animal science, genetics, reproduction, and livestock experience; degree requirements vary by employer."],
  "Animal health specialist": ["Supports disease prevention, animal care protocols, biosecurity, vaccines, records, or animal-health product programs.", "$55k-$105k", "Animal science, veterinary science, biology, or related degree; certifications and industry experience help."],
  "Ranch manager": ["Manages livestock, pasture, equipment, employees, budgets, animal health, and day-to-day ranch operations.", "$50k-$100k", "Livestock experience, ag business skills, animal science knowledge, equipment skills, and leadership."],
  Zookeeper: ["Cares for animals in zoos or wildlife facilities, prepares diets, monitors behavior, maintains habitats, and educates visitors.", "$38k-$65k", "Bachelor’s degree in zoology, biology, animal science, or wildlife plus animal care experience and internships."],
  "Wildlife rehabilitation specialist": ["Cares for injured, orphaned, or sick wildlife with the goal of safe recovery and release when possible.", "$35k-$65k", "Wildlife biology, animal care, permits, volunteer experience, and facility-specific training; many roles begin through volunteering."],
  "Animal control officer": ["Responds to animal-related calls, enforces local ordinances, handles animals safely, and supports public safety.", "$45k-$80k", "High school diploma or college coursework, animal handling experience, local agency training, and communication skills."],
  "Feed sales representative": ["Helps livestock owners, farms, and animal businesses choose feed products and nutrition programs.", "$55k-$110k", "Animal science, ag business, sales experience, nutrition knowledge, and strong communication skills."],
  "Companion animal care specialist": ["Works in pet care, boarding, grooming, training, shelters, clinics, or animal service businesses.", "$35k-$65k", "Animal handling experience, customer service, safety training, and optional certificates depending on the role."],
  "Animal welfare specialist": ["Promotes humane animal care by inspecting conditions, supporting shelters, training staff, reviewing practices, or helping organizations meet animal-care standards.", "$45k-$85k", "Animal science, biology, veterinary technology, shelter experience, or animal-control experience; some roles prefer certifications."],
  Agronomist: ["Advises growers on crops, soil fertility, irrigation, pests, planting decisions, and field productivity.", "$65k-$125k", "Bachelor’s degree in agronomy, plant science, crop science, soil science, or agricultural science; field scouting experience is important."],
  "Crop advisor": ["Helps farms make decisions about crop health, fertilizer, irrigation, pests, and production planning.", "$55k-$105k", "Agriculture degree or field experience; Certified Crop Adviser credentials can help."],
  Horticulturist: ["Works with fruits, vegetables, greenhouse crops, nursery plants, landscapes, or plant production systems.", "$45k-$90k", "Certificate, associate, or bachelor’s degree in horticulture, plant science, or nursery/greenhouse production."],
  "Pest control advisor": ["Recommends safe, legal pest-management strategies for farms, nurseries, landscapes, or crop systems.", "$65k-$120k", "California PCA license, college coursework in biology/chemistry/pest management, and field experience."],
  "Wildlife biologist": ["Studies wildlife populations, habitats, conservation issues, human-wildlife conflicts, and environmental impacts.", "$55k-$95k", "Bachelor’s degree in wildlife biology, ecology, zoology, or natural resources; many advancement roles prefer graduate study."],
  "Conservation officer": ["Protects natural resources by enforcing laws, educating the public, investigating violations, and supporting habitat/wildlife conservation.", "$60k-$110k", "Agency academy/training, physical requirements, background check, and coursework or experience in natural resources, law enforcement, or wildlife."],
  "Forestry technician": ["Supports forest management, fire prevention, surveys, restoration, mapping, and field operations.", "$42k-$75k", "Certificate, associate, or bachelor’s coursework in forestry, natural resources, GIS, fire science, or conservation."],
  "Sustainability coordinator": ["Helps organizations reduce waste, track energy/water use, improve purchasing, and communicate sustainability progress.", "$55k-$100k", "Bachelor’s degree in sustainability, environmental science, business, public policy, or agriculture; data/reporting skills help."],
  "Drone operator": ["Uses drones for mapping, crop scouting, inspections, photography, irrigation checks, or natural-resource monitoring.", "$45k-$90k", "FAA Part 107 Remote Pilot Certificate, flight practice, safety knowledge, mapping/software skills, and industry experience."],
  "Precision agriculture specialist": ["Uses GPS, sensors, data maps, drones, irrigation technology, and equipment systems to improve farm decisions.", "$60k-$110k", "Agriculture technology, agronomy, GIS, equipment, data, or engineering coursework plus strong troubleshooting skills."],
  "GIS technician": ["Creates maps and spatial data layers for agriculture, water, environmental planning, utilities, or public agencies.", "$50k-$90k", "GIS certificate or degree coursework, ArcGIS/QGIS skills, data management, and mapping experience."],
  "Ag robotics technician": ["Installs, maintains, tests, or troubleshoots automation equipment used in agriculture and food production.", "$55k-$100k", "Mechatronics, electronics, robotics, ag mechanics, computer science, or engineering technology training."],
  "Data analyst for agriculture": ["Turns farm, sensor, sales, production, weather, or food-system data into decisions and reports.", "$65k-$120k", "Data analytics, statistics, agriculture, business, computer science, or GIS training; Excel, SQL, Python, or dashboard skills help."],
  "Irrigation technology specialist": ["Designs, monitors, repairs, or improves irrigation systems, controllers, sensors, and water-use efficiency.", "$50k-$95k", "Irrigation technology, water management, ag engineering, or field experience; certifications can help."],
  "Food safety inspector": ["Checks food facilities, processes, records, and products to help protect public health and food quality.", "$50k-$90k", "Food science, biology, public health, agriculture, or inspection training; government roles may require exams."],
  "Food scientist": ["Develops, tests, and improves food products, ingredients, safety systems, processing methods, and quality standards.", "$70k-$125k", "Bachelor’s degree in food science, chemistry, biology, microbiology, or related science; lab experience is important."],
  "Quality control technician": ["Tests products, checks records, monitors standards, and helps keep food or agriculture products consistent and safe.", "$40k-$70k", "Certificate, associate degree, or science coursework; lab, documentation, and attention-to-detail skills are valuable."],
  "Product development specialist": ["Creates or improves food, agriculture, or consumer products by testing formulas, ingredients, packaging, and market fit.", "$65k-$120k", "Food science, chemistry, marketing, business, or product experience; strong communication and testing skills help."],
  "Meat scientist": ["Works with meat quality, processing, food safety, animal products, research, product development, or inspection systems.", "$65k-$120k", "Animal science, meat science, food science, or biology degree; graduate study helps for research and leadership roles."],
  "Dairy technologist": ["Works with milk processing, dairy products, quality control, sanitation, food safety, and production systems.", "$55k-$105k", "Food science, dairy science, microbiology, or production training; plant experience and safety knowledge help."],
  "Farm/ranch manager": ["Manages people, animals or crops, equipment, budgets, records, production goals, and daily operations.", "$55k-$120k", "Agriculture experience plus ag business, animal science, crop science, or farm management training."],
  "Ag sales representative": ["Sells seed, feed, equipment, fertilizer, animal health products, technology, or services to agriculture customers.", "$55k-$120k", "Agriculture knowledge, sales skills, communication, product training, and often a degree or strong industry experience."],
  "Marketing specialist": ["Promotes agriculture products, programs, brands, events, services, or businesses through campaigns and communication.", "$50k-$95k", "Marketing, business, communications, agriculture, or design/media training; portfolio experience helps."],
  "Ag loan officer": ["Helps farms, ranches, agriculture businesses, or rural clients apply for loans and manage financing.", "$65k-$130k", "Business, finance, agricultural business, economics, or banking experience; strong math and communication skills."],
  "Commodity trader": ["Buys, sells, or manages risk for crops, livestock, feed, or food commodities based on markets and supply/demand.", "$70k-$150k+", "Agricultural economics, business, finance, statistics, or supply-chain training; internships and market analysis skills matter."],
  "Supply chain manager": ["Coordinates the movement of products, supplies, transportation, inventory, vendors, and timelines in agriculture or food systems.", "$75k-$140k", "Business, supply chain, logistics, agricultural business, data, or operations experience; leadership and software skills help."],
  "Drone mapping specialist": ["Uses drones, GPS, and mapping software to collect aerial imagery for crops, irrigation, construction, natural resources, and environmental monitoring.", "$50k-$95k", "FAA Part 107 Remote Pilot Certificate, drone flight practice, GIS/mapping software, safety training, and a strong portfolio."],
  "Precision agriculture technician": ["Installs, maintains, and supports GPS, monitors, sensors, variable-rate equipment, field maps, and farm data systems.", "$50k-$90k", "Agriculture technology, equipment, GIS, electronics, agronomy, or precision ag certificate/degree training."],
  "Hydroponic systems manager": ["Manages soilless plant production using nutrient solutions, lighting, climate controls, food safety practices, and crop schedules.", "$45k-$90k", "Greenhouse or hydroponics experience, plant science, water chemistry, nutrient management, and controlled environment agriculture training."],
  "Aquaponic systems manager": ["Runs integrated fish and plant systems by managing water quality, fish health, plant growth, bacteria, filtration, and harvest planning.", "$45k-$90k", "Aquaponics experience, water testing, fish/plant biology, system troubleshooting, and food safety awareness."],
  "Controlled environment agriculture specialist": ["Uses greenhouses, indoor farms, sensors, lighting, climate controls, and data to grow crops in carefully managed environments.", "$55k-$105k", "Plant science, horticulture, engineering technology, data systems, climate controls, and greenhouse/CEA experience."],
  "Vertical farming manager": ["Manages stacked indoor crop production with LED lighting, nutrient systems, climate control, food safety, labor, and production targets.", "$55k-$105k", "CEA or hydroponics experience, plant science, operations management, data monitoring, and food safety training."],
  "Sustainable agriculture consultant": ["Advises farms or organizations on practices that improve soil health, water efficiency, climate resilience, profitability, and resource use.", "$60k-$115k", "Agricultural science, environmental science, soil science, sustainability, or agronomy degree plus field experience."],
  "Carbon and climate-smart agriculture specialist": ["Helps farms document and improve climate-smart practices such as soil carbon, water efficiency, nutrient management, and emissions reduction.", "$65k-$120k", "Environmental science, soil science, agronomy, sustainability, data/reporting skills, and knowledge of incentive or conservation programs."],
  "Food safety technology specialist": ["Uses digital records, sensors, traceability tools, testing systems, and software to help food businesses prevent contamination and prove compliance.", "$55k-$105k", "Food science, microbiology, quality assurance, data systems, HACCP/food safety training, and strong documentation skills."],
  "Agricultural data analyst": ["Analyzes crop, livestock, weather, sensor, sales, supply chain, or sustainability data to help agriculture businesses make better decisions.", "$65k-$120k", "Data science, statistics, agriculture, business, GIS, SQL, Python/R, Excel, dashboards, and communication skills."],
  "Water efficiency specialist": ["Helps farms, schools, agencies, or businesses measure water use, improve irrigation scheduling, and reduce waste.", "$55k-$105k", "Water technology, irrigation, environmental science, agriculture, GIS, soil-water knowledge, and field sampling experience."],
  "Regenerative agriculture specialist": ["Supports practices such as soil health building, cover cropping, biodiversity, compost use, grazing management, and ecosystem-based planning.", "$55k-$110k", "Soil science, agronomy, sustainable agriculture, natural resources, farm experience, and program documentation skills."],
  "Alternative protein researcher": ["Works on new protein sources such as plant-based proteins, fermentation-derived ingredients, cultivated products, or novel food ingredients.", "$70k-$130k", "Food science, biology, chemistry, biotechnology, microbiology, engineering, or graduate research experience."],
  "Animal health technology specialist": ["Works with tools like wearable sensors, digital records, diagnostics, telehealth platforms, and data systems that support animal health decisions.", "$55k-$110k", "Animal science, veterinary science, biology, data systems, animal handling, and technology/product training."],
};

const careerYears = {
  Veterinarian: "8+ years after high school: bachelor’s/pre-vet coursework plus a 4-year DVM program and licensing.",
  "Veterinary technician": "2-4 years after high school depending on the veterinary technology program and licensing path.",
  "Animal scientist": "4 years for entry roles; 6+ years for research, nutrition, or advanced industry positions.",
  "Animal nutritionist": "4-6+ years; many formulation or consulting roles prefer a master’s degree.",
  "Wildlife biologist": "4 years for entry roles; 6+ years often helps for agency biology or research positions.",
  "Food scientist": "4 years for entry roles; 6+ years can help for research, product development, or management.",
  "Plant breeder": "4 years for entry support roles; 6-10+ years for advanced breeding research or leadership.",
  "Pest control advisor": "Usually 4 years of related coursework/experience plus California licensing requirements.",
  "Drone operator": "Can start with certification and practice; 1-2 years to build a strong portfolio and mapping skills.",
  "Drone mapping specialist": "Can start with FAA certification; 1-2 years to build mapping, GIS, and flight experience.",
  "Precision agriculture technician": "Often 1-4 years depending on certificate, associate degree, bachelor’s degree, equipment training, and field experience.",
  "Hydroponic systems manager": "Often 1-4 years through greenhouse experience, certificates, associate degree, or plant science coursework.",
  "Aquaponic systems manager": "Often 1-4 years through aquaponics experience, water-quality training, certificates, or agriculture science coursework.",
  "Controlled environment agriculture specialist": "Often 2-4+ years; advanced roles may prefer a bachelor’s degree and greenhouse/automation experience.",
  "GIS technician": "1-4 years depending on certificate, associate degree, bachelor’s degree, and portfolio work.",
  "Vertical farming manager": "Often 2-4+ years with hydroponics, CEA, operations, or plant science experience.",
  "Carbon and climate-smart agriculture specialist": "Usually 4+ years; advanced consulting or program roles may prefer graduate coursework or strong field experience.",
  "Alternative protein researcher": "Usually 4-6+ years; research roles often prefer a master’s degree, Ph.D., or lab experience.",
  "Commodity trader": "4 years is common, plus internships and strong market/finance experience.",
  "Ag loan officer": "4 years is common, plus banking, finance, agriculture, or credit-analysis experience.",
};

const careerFit = {
  Veterinarian: "Best for students who like science, animals, medicine, problem-solving, and long-term academic goals.",
  "Veterinary technician": "Good fit for students who want hands-on animal medical work sooner than becoming a veterinarian.",
  "Drone operator": "Good fit for students who like technology, maps, photography, data, and field work.",
  "Drone mapping specialist": "Good fit for students who like drones, maps, field work, computers, and visual problem-solving.",
  "Precision agriculture technician": "Good fit for students who like equipment, sensors, troubleshooting, maps, and helping farms make data-based decisions.",
  "Controlled environment agriculture specialist": "Good fit for students who like plants, technology, climate control, water quality, and production systems.",
  "Vertical farming manager": "Good fit for students who like indoor farming, technology, plant production, business operations, and sustainability.",
  "Agricultural data analyst": "Good fit for students who like agriculture, spreadsheets, coding, maps, statistics, and turning data into decisions.",
  "Water efficiency specialist": "Good fit for students who care about water, sustainability, irrigation, field work, and solving resource problems.",
  "Regenerative agriculture specialist": "Good fit for students who like soil health, ecosystems, conservation, farming, and sustainability.",
  "GIS technician": "Good fit for students who like maps, computers, data, environmental science, and problem-solving.",
  "Ag sales representative": "Good fit for students who like agriculture, people, communication, business, and travel.",
  "Farm/ranch manager": "Good fit for students who like leadership, responsibility, outdoor work, animals or crops, and operations.",
  "Food scientist": "Good fit for students who like chemistry, biology, food, lab testing, and product design.",
  "Sustainability coordinator": "Good fit for students who care about resources, climate, business decisions, and communication.",
};

const careerTrends = {
  "Drone mapping specialist": "Drones are increasingly paired with GIS, multispectral imagery, AI crop scouting, and water-stress maps.",
  "Precision agriculture technician": "Adoption continues to grow around GPS guidance, yield maps, soil maps, sensors, automation, and variable-rate application.",
  "Hydroponic systems manager": "Demand is tied to local food production, water efficiency, specialty crops, and greenhouse/indoor farming operations.",
  "Aquaponic systems manager": "Growth is connected to sustainable food systems, water reuse, STEM education, and controlled environment agriculture.",
  "Controlled environment agriculture specialist": "AI, computer vision, robotics, sensor networks, LED optimization, and energy/water efficiency are major CEA trends.",
  "Ag robotics technician": "Labor shortages and specialty crop costs are pushing more interest in robotic harvesting, sorting, weeding, and monitoring.",
  "Vertical farming manager": "The field is moving toward more efficient lighting, automation, crop analytics, and better energy management.",
  "Sustainable agriculture consultant": "Farms increasingly need help balancing soil health, profitability, water limits, climate pressure, and conservation funding.",
  "Carbon and climate-smart agriculture specialist": "Climate-smart programs need people who can document practices, measure outcomes, and explain soil, water, and emissions data.",
  "Food safety technology specialist": "Traceability, digital records, rapid testing, sensor systems, and compliance software are becoming more important in food systems.",
  "Agricultural data analyst": "Agriculture is producing more data from sensors, drones, equipment, weather tools, markets, and supply chains.",
  "Water efficiency specialist": "Water scarcity keeps irrigation scheduling, soil moisture sensors, plant-water stress tools, and efficient delivery systems in high demand.",
  "Regenerative agriculture specialist": "California policy conversations are formalizing regenerative agriculture around soil health, biodiversity, climate, water, and measurable outcomes.",
  "Alternative protein researcher": "Food companies are exploring plant proteins, precision fermentation, cultivated products, and new ingredients to meet sustainability and nutrition goals.",
  "Animal health technology specialist": "Wearables, digital health records, diagnostics, precision livestock tools, and herd-level data systems are expanding.",
};

const majorColleges = {
  "Agricultural Science": ["Cal Poly San Luis Obispo", "UC Davis", "Chico State", "Fresno State", "Cal Poly Pomona"],
  "Environmental Science": ["UC Riverside", "UC Davis", "UCLA", "Cal Poly Pomona", "San Diego State"],
  "Plant Science": ["UC Davis", "Cal Poly San Luis Obispo", "Cal Poly Pomona", "Fresno State", "Chico State"],
  "Soil Science": ["UC Davis", "Cal Poly San Luis Obispo", "Cal Poly Pomona", "Fresno State"],
  Biology: ["UC Riverside", "UC Davis", "Cal State San Bernardino", "Cal Poly Pomona", "UCLA"],
  Chemistry: ["UC Riverside", "UC Irvine", "Cal State San Bernardino", "Cal Poly Pomona", "UCLA"],
  "Sustainable Agriculture": ["UC Davis", "Cal Poly San Luis Obispo", "Cal Poly Humboldt", "Chico State", "Cal Poly Pomona"],
  "Natural Resources": ["Cal Poly Humboldt", "UC Davis", "Cal Poly San Luis Obispo", "Chico State", "UC Berkeley"],
  "Water Resource Management": ["UC Riverside", "UC Davis", "Cal Poly Pomona", "San Diego State", "Cal State Long Beach"],
  Horticulture: ["Cal Poly San Luis Obispo", "Cal Poly Pomona", "Fresno State", "Mt. San Antonio College", "Chico State"],
  "Agricultural Engineering": ["Cal Poly San Luis Obispo", "UC Davis", "Cal Poly Pomona", "Fresno State"],
  "Food Science": ["UC Davis", "Cal Poly San Luis Obispo", "Cal Poly Pomona", "Fresno State", "Chapman University"],
  "Animal Science": ["Cal Poly San Luis Obispo", "UC Davis", "Cal Poly Pomona", "Fresno State", "Chico State"],
  "Veterinary Science": ["Cal Poly Pomona", "Cal Poly San Luis Obispo", "UC Davis", "Mt. San Antonio College", "Pierce College"],
  "Pre-Veterinary Medicine": ["UC Davis", "Cal Poly San Luis Obispo", "Cal Poly Pomona", "UC Riverside", "Cal State San Marcos"],
  Zoology: ["UC Davis", "Cal Poly Pomona", "Humboldt", "UC Santa Barbara", "San Diego State"],
  "Animal Nutrition": ["UC Davis", "Cal Poly San Luis Obispo", "Cal Poly Pomona", "Fresno State"],
  "Dairy Science": ["Cal Poly San Luis Obispo", "UC Davis", "Fresno State", "Modesto Junior College"],
  "Poultry Science": ["UC Davis", "Cal Poly San Luis Obispo", "Fresno State"],
  "Equine Science": ["Cal Poly Pomona", "Cal Poly San Luis Obispo", "Fresno State", "Mt. San Antonio College", "Pierce College"],
  "Livestock Production": ["Cal Poly San Luis Obispo", "Fresno State", "Cal Poly Pomona", "Chico State", "Modesto Junior College"],
  "Wildlife Biology": ["UC Davis", "Cal Poly Humboldt", "Cal Poly San Luis Obispo", "UC Berkeley", "San Diego State"],
};

function icon(name) {
  return `<span class="icon" aria-hidden="true">${icons[name] || icons.leaf}</span>`;
}

function list(items) {
  return `<ul class="list-grid">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function detailGrid(items, type) {
  return `<div class="detail-grid">${items.map((item) => {
    if (type === "career") {
      const [description, pay, path] = careerDetails[item] || ["Career description placeholder.", "Pay varies by employer and experience.", "Training requirements vary by employer."];
      const years = careerYears[item] || "Often 2-4+ years after high school depending on whether the role needs a certificate, associate degree, bachelor’s degree, license, or experience.";
      const fit = careerFit[item] || "Good fit for students who like agriculture, responsibility, problem-solving, communication, and hands-on career skills.";
      const trend = careerTrends[item] ? `<div><dt>Trend to watch</dt><dd>${careerTrends[item]}</dd></div>` : "";
      return `<details class="detail-item"><summary>${item}</summary><p>${description}</p><dl><div><dt>Estimated Southern California pay</dt><dd>${pay}</dd></div><div><dt>Education or training</dt><dd>${path}</dd></div><div><dt>Typical time after high school</dt><dd>${years}</dd></div><div><dt>Good fit if</dt><dd>${fit}</dd></div>${trend}</dl></details>`;
    }
    const colleges = majorColleges[item] || ["College options vary by program and transfer pathway."];
    return `<details class="detail-item"><summary>${item}</summary><p>Colleges to explore for this major or a closely related program:</p><ul>${colleges.map((college) => `<li>${college}</li>`).join("")}</ul></details>`;
  }).join("")}</div>`;
}

function majorConnectionGrid(items) {
  return `<div class="major-grid">${items.map((major) => {
    const [connects, careers, lookFor] = majorDetails[major] || ["This major can connect student interests to agriculture, science, business, technology, or natural resource careers.", "Career options vary by program and experience.", "Look for advising, internships, hands-on courses, and transfer support."];
    return `<article class="major-item"><h3>${major}</h3><p>${connects}</p><dl><div><dt>Career connections</dt><dd>${careers}</dd></div><div><dt>Look for programs with</dt><dd>${lookFor}</dd></div></dl></article>`;
  }).join("")}</div>`;
}

function resourceLinks(items) {
  return `<div class="resource-grid">${items.map(([label, href = "#contact"]) => `<a class="resource-link" href="${href}" ${href.startsWith("http") || href.endsWith(".pdf") ? 'target="_blank" rel="noreferrer"' : ""}><span>${label}</span><span>Open</span></a>`).join("")}</div>`;
}

function syllabusHref(course) {
  return syllabusLinks[course] || "#contact";
}

function renderNav() {
  const current = location.hash.replace("#", "") || "home";
  document.getElementById("site-nav").innerHTML = nav.map(([id, label]) => `<a class="${id === current ? "active" : ""}" href="#${id}">${label}</a>`).join("");
}

function home() {
  return `
    <section class="hero page">
      <div class="hero-inner">
        <span class="eyebrow">Citrus Hill High School</span>
        <h1>Agriculture Science for the Future of Food, Leadership, and Sustainability</h1>
        <p>Preparing students for careers in agriculture, science, leadership, sustainability, animal care, technology, and the future of food systems.</p>
        <div class="cta-row">
          ${["Meet Mr. Anderson|about", "Explore Agriculture Classes|classes", "Learn About FFA|ffa", "Start an SAE Project|sae", "Explore Ag Careers|careers", "View Pathways|pathways"].map((item, index) => {
            const [label, route] = item.split("|");
            return `<a class="button ${index === 0 ? "primary" : "secondary"}" href="#${route}">${label}</a>`;
          }).join("")}
        </div>
      </div>
    </section>
    <section class="section white">
      <div class="section-inner feature-band">
        <div>
          <div class="section-header">
            <span class="eyebrow">Welcome</span>
            <h2>A hands-on career pathway with serious real-world value.</h2>
            <p>Agriculture Science is more than plants, animals, and farming. It is a hands-on career pathway that connects science, technology, business, natural resources, food systems, animal care, environmental science, and leadership. Through agriculture classes, FFA, and SAE projects, students build real-world skills that can help them in college, careers, and life.</p>
          </div>
          <div class="stats">
            <div class="stat"><strong>2</strong>Pathways</div>
            <div class="stat"><strong>5</strong>Ag Classes</div>
            <div class="stat"><strong>3</strong>FFA + SAE + Class</div>
            <div class="stat"><strong>100+</strong>Career Links</div>
          </div>
        </div>
        <img src="assets/aquaponics-greenhouse.png" alt="Aquaponics and greenhouse agriculture learning environment" />
      </div>
    </section>
    <section class="section">
      <div class="section-inner">
        <div class="section-header">
          <span class="eyebrow">Agricultural Education</span>
          <h2>The Three Parts of Agricultural Education</h2>
          <p>Students grow through classroom instruction, FFA leadership, and SAE experience. Together, these three parts help agriculture become more than a class on a transcript.</p>
        </div>
        <div class="grid three">
          <article class="card">${icon("flask")}<h3>Classroom Instruction</h3><p>Students learn science, agriculture, leadership, and career skills through hands-on lessons, labs, projects, and real-world applications.</p></article>
          <article class="card">${icon("award")}<h3>FFA</h3><p>Students develop leadership, communication, career readiness, teamwork, and confidence through meetings, conferences, competitions, service, and awards.</p></article>
          <article class="card">${icon("briefcase")}<h3>SAE</h3><p>Students complete real-world supervised agricultural experience projects that allow them to apply what they learn outside the classroom.</p></article>
        </div>
      </div>
    </section>
    <section class="section green">
      <div class="section-inner">
        <div class="section-header">
          <h2>Why should students take agriculture seriously?</h2>
          <p>Agriculture classes build real-world skills. FFA builds leaders. SAE builds experience. Pathway completion helps students stand out for jobs, internships, scholarships, college programs, and leadership opportunities.</p>
        </div>
      </div>
    </section>`;
}

function simplePage(key) {
  const page = pageData[key];
  return `
    ${pageHero(page.title, page.intro)}
    <div class="page-content page">
      ${key === "about" ? aboutExtras() : ""}
      ${page.sections.map(([title, content]) => `<section class="page-section"><h2>${title}</h2>${Array.isArray(content) ? list(content) : `<p>${content}</p>`}</section>`).join("")}
    </div>`;
}

function aboutExtras() {
  return `<section class="page-section about-intro-grid">
    <figure class="about-photo portrait">
      <img src="assets/mr-anderson-portrait.jpg" alt="Mr. Anderson outdoors in a natural landscape" />
      <figcaption>Mr. Anderson</figcaption>
    </figure>
    <figure class="about-photo">
      <img src="assets/citrus-hill-garden.jpg" alt="Citrus Hill agriculture garden beds with vegetables growing on campus" />
      <figcaption>Citrus Hill Agriculture learning space</figcaption>
    </figure>
    <div class="cta-row"><a class="button green" href="mailto:danderson@valverde.edu">Email Mr. Anderson</a><a class="button light" href="#contact">Contact Information</a></div>
  </section>`;
}

function pageHero(title, intro) {
  return `<section class="page-hero page"><div class="section-inner"><span class="eyebrow">Citrus Hill Agriculture Science</span><h1>${title}</h1><p>${intro}</p></div></section>`;
}

function classesPage() {
  return `${pageHero("Agriculture Classes", "Each agriculture class connects academic science to hands-on skills, industry awareness, leadership, and future opportunities.")}
  <div class="page-content page"><div class="grid two">${classes.map((course) => `
    <article class="card course-card">
      ${icon(course.title.includes("Animal") || course.title.includes("Veterinary") ? "users" : "sprout")}
      <h2>${course.title}</h2><p>${course.description}</p>
      <div class="course-meta">
        <div class="mini-panel"><strong>Major Topics</strong><p>${course.topics.join(", ")}</p></div>
        <div class="mini-panel"><strong>Skills Students Learn</strong><p>${course.skills.join(", ")}</p></div>
        <div class="mini-panel"><strong>Career Connection</strong><p>${course.careers}</p></div>
      </div>
      <div class="cta-row"><a class="button green" href="${syllabusHref(course.title)}" ${syllabusHref(course.title).endsWith(".pdf") ? 'target="_blank" rel="noreferrer"' : ""}>${course.title} Syllabus</a></div>
    </article>`).join("")}</div></div>`;
}

function pathwaysPage() {
  const agCareers = ["Environmental scientist", "Water quality specialist", "Soil scientist", "Plant scientist", "Greenhouse manager", "Aquaponics systems manager", "Agricultural technician", "Sustainability specialist", "Food production specialist", "Conservation technician", "Agricultural researcher", "Hydroponics or controlled environment agriculture specialist"];
  const agMajors = ["Agricultural Science", "Environmental Science", "Plant Science", "Soil Science", "Biology", "Chemistry", "Sustainable Agriculture", "Natural Resources", "Water Resource Management", "Horticulture", "Agricultural Engineering", "Food Science"];
  const animalCareers = ["Veterinarian", "Veterinary technician", "Animal scientist", "Livestock manager", "Animal nutritionist", "Animal breeder", "Animal health specialist", "Ranch manager", "Zookeeper", "Wildlife rehabilitation specialist", "Animal control officer", "Feed sales representative", "Companion animal care specialist"];
  const animalMajors = ["Animal Science", "Veterinary Science", "Pre-Veterinary Medicine", "Biology", "Zoology", "Animal Nutrition", "Dairy Science", "Poultry Science", "Equine Science", "Livestock Production", "Wildlife Biology"];
  return `${pageHero("Agriculture Pathways at Citrus Hill High School", "Agriculture courses at Citrus Hill High School are part of a Career Technical Education pathway. These pathways help students build real-world skills, explore career options, participate in FFA, complete SAE projects, and prepare for college, careers, and future opportunities in agriculture, science, animal care, environmental science, and related industries.")}
  <div class="page-content page">
    ${pathwayBlock("Agriscience Pathway", "The Agriscience Pathway is designed for students interested in science, sustainability, environmental systems, food production, aquaponics, plant systems, water quality, chemistry, and agriculture technology.", ["Ag Biology", "Ag Chemistry", "Aquaponics"], "The Agriscience Pathway helps students connect science to real-world agriculture issues such as food production, water quality, sustainability, soil and plant health, environmental impacts, and controlled environment agriculture. This pathway is a strong fit for students interested in environmental science, biology, chemistry, agriculture technology, plant science, aquaponics, or sustainability-related careers.", agCareers, agMajors)}
    ${pathwayBlock("Animal Science Pathway", "The Animal Science Pathway is designed for students interested in animals, veterinary science, livestock production, animal health, animal behavior, anatomy, physiology, nutrition, and careers connected to animal care.", ["Ag Biology", "Ag Chemistry", "Veterinary Science", "Animal Science"], "The Animal Science Pathway helps students understand how science applies to animal care, veterinary medicine, livestock management, nutrition, reproduction, anatomy, disease prevention, and animal-related careers. This pathway is a strong fit for students interested in veterinary medicine, animal care, livestock industries, companion animals, wildlife, animal research, or college animal science programs.", animalCareers, animalMajors)}
    <section class="page-section callout"><h2>Why Complete an Agriculture Pathway?</h2><p>Completing an agriculture pathway helps students show that they have committed to a focused career area and developed skills beyond a single class. This can help students stand out when applying for jobs, internships, scholarships, college programs, and leadership opportunities.</p>${list(["Completed multiple agriculture courses", "Built technical knowledge in a career field", "Participated in hands-on learning", "Developed leadership through FFA", "Completed real-world SAE experience", "Practiced communication, responsibility, teamwork, and problem-solving", "Explored possible careers before graduating high school"])}</section>
    <section class="page-section"><h2>Which Pathway Is Right for Me?</h2><div class="grid two"><article class="card"><h3>Choose Agriscience if you are interested in:</h3>${list(["Plants", "Water quality", "Aquaponics", "Sustainability", "Environmental science", "Food production", "Chemistry", "Agriculture technology", "Greenhouse systems", "Natural resources"])}</article><article class="card"><h3>Choose Animal Science if you are interested in:</h3>${list(["Animals", "Veterinary medicine", "Livestock", "Anatomy and physiology", "Animal health", "Animal nutrition", "Animal behavior", "Companion animals", "Wildlife", "Animal-related careers"])}</article></div></section>
  </div>`;
}

function pathwayBlock(title, intro, sequence, why, careers, majors) {
  return `<section class="page-section"><h2>${title}</h2><p>${intro}</p><div class="table-wrap"><table><thead><tr><th>Year / Step</th><th>Course</th><th>Purpose</th></tr></thead><tbody>${sequence.map((course, i) => `<tr><td>${i + 1}</td><td>${course}</td><td>${coursePurpose[course] || "Connects classroom learning to agriculture skills, FFA, SAE, and career exploration."}</td></tr>`).join("")}</tbody></table></div><div class="grid two" style="margin-top:1rem"><article class="card"><h3>Why This Pathway Matters</h3><p>${why}</p></article><article class="card"><h3>Syllabus Links</h3>${resourceLinks(sequence.map((course) => [`${course} Syllabus`, syllabusHref(course)]))}</article></div><div class="grid two" style="margin-top:1rem"><article class="card"><h3>Possible Careers</h3><p class="helper-text">Select a career to see what the job does, an estimated Southern California pay range, and common preparation.</p>${detailGrid(careers, "career")}</article><article class="card"><h3>College Majors</h3><p class="helper-text">Select a major to see colleges that offer that major or a closely related program.</p>${detailGrid(majors, "major")}</article></div></section>`;
}

function ffaPage() {
  const sections = [
    ["What is FFA?", "FFA is the leadership organization connected to agriculture classes. It gives students a place to practice leadership, communication, career skills, service, and teamwork while learning how agriculture connects to the real world."],
    ["Why should students participate?", "FFA helps students build confidence, meet new people, compete in career-based events, attend conferences, earn awards, and develop skills that can strengthen resumes, job applications, and college applications."],
    ["Chapter meetings", "Chapter meetings help students stay connected to events, leadership opportunities, service projects, deadlines, awards, and chapter business."],
    ["Leadership opportunities", "Students can serve on committees, run for office, lead events, represent the chapter, and practice public speaking and professional communication."],
    ["Conferences", "FFA conferences expose students to leadership training, college and career connections, chapter networking, and opportunities beyond the classroom."],
    ["Competitions", "Career and Leadership Development Events help students practice real industry skills in areas such as public speaking, veterinary science, livestock, environmental science, agriculture mechanics, and more."],
    ["Community service", "Service projects help students give back, represent Citrus Hill Agriculture, and understand how agriculture programs can support the community."],
    ["Awards and recognition", "Students can earn degrees, proficiency awards, chapter awards, competition recognition, and scholarships through active participation and strong SAE records."],
    ["How FFA connects to class", "FFA gives students a real place to use the communication, science, teamwork, record keeping, and career skills they practice in agriculture classes."],
    ["How FFA helps students", "FFA participation helps students build resumes, college applications, job skills, interview confidence, leadership evidence, and a stronger sense of responsibility."],
  ];
  return `${pageHero("FFA", "FFA is the leadership organization connected to agriculture classes. Students do not need to live on a farm or raise animals to be successful in FFA.")}
  <div class="page-content page"><section class="page-section"><p class="lede">FFA helps students build confidence, leadership, communication skills, career readiness, and real-world experience.</p></section>${detailCards(sections)}</div>`;
}

function degreesPage() {
  const degrees = [
    ["Greenhand Degree", "The first major FFA degree for new members.", "It shows that a student has started agriculture education, understands the basics of FFA, and is beginning an SAE project.", "Enrollment in an agriculture class, FFA knowledge, chapter participation, and a beginning SAE plan.", "Helps students start building leadership habits and understand how class, FFA, and SAE connect."],
    ["Chapter Degree", "A chapter-level degree for students who continue growing in FFA and SAE.", "It recognizes stronger participation, responsibility, leadership, and progress beyond the first year.", "Continued agriculture coursework, chapter involvement, SAE records, leadership activities, and service.", "Helps students show commitment, reliability, and growth over time."],
    ["State Degree", "A higher level of recognition earned through sustained FFA involvement and SAE development.", "It shows that a student has developed meaningful experience, leadership, and achievement beyond the local chapter.", "Strong SAE records, leadership, service, participation, and state-level requirements.", "Can strengthen scholarship, college, internship, and job applications."],
    ["American Degree", "The highest FFA degree, earned after significant long-term achievement.", "It represents exceptional commitment to agriculture education, SAE, leadership, and career development.", "Extended SAE achievement, FFA participation, graduation/post-high-school eligibility, and national requirements.", "Shows employers and colleges that a student has followed through on a major multi-year goal."],
  ];
  return `${pageHero("FFA Degrees", "FFA degrees recognize growth in leadership, SAE, agriculture education, responsibility, and career readiness.")}
  <div class="page-content page"><section class="page-section callout"><p>FFA degrees are more than awards. They show that a student has completed leadership activities, maintained an SAE project, participated in agriculture education, and developed responsibility over time. These are the same traits employers look for when hiring students for jobs, internships, and leadership roles.</p></section><div class="grid two">${degrees.map(([degree, what, why, requirements, help]) => `<article class="card">${icon("award")}<h2>${degree}</h2><div class="mini-panel"><strong>What it is</strong><p>${what}</p></div><div class="mini-panel"><strong>Why it matters</strong><p>${why}</p></div><div class="mini-panel"><strong>Basic requirements</strong><p>${requirements}</p></div><div class="mini-panel"><strong>How it can help students</strong><p>${help}</p></div><div class="mini-panel"><strong>Leadership, SAE, and career readiness</strong><p>Each degree pushes students to participate, keep records, communicate clearly, and build evidence of real growth.</p></div></article>`).join("")}</div></div>`;
}

function saePage() {
  const sections = [
    ["What is SAE?", "SAE stands for Supervised Agricultural Experience. It is a real-world project connected to agriculture where students apply skills outside regular class time."],
    ["Why SAE matters", "SAE helps students build responsibility, work ethic, career awareness, record keeping, problem-solving, and evidence of experience."],
    ["How SAE connects to agriculture classes", "Students use class concepts like animal care, plant growth, business planning, water quality, environmental science, and communication in practical settings."],
    ["How SAE connects to FFA degrees", "FFA degrees require SAE planning, records, hours, earnings, skills, or project growth. Strong records make awards and recognition possible."],
    ["How SAE connects to careers", "SAE projects help students test interests, build job skills, document experience, and talk about real work in interviews or applications."],
    ["How to log SAE hours in AET", "Students should use The AET to record project descriptions, hours, income, expenses, photos, skills, and reflections throughout the year."],
    ["Parent/guardian support", "Families can help students choose realistic projects, set reminders to log hours, take appropriate photos, and connect projects to safe home, school, work, or community opportunities."],
    ["Common mistakes to avoid", "Do not wait until the end of the grading period, forget photos, choose a project that is too broad, skip reflections, or log vague entries that do not show real learning."],
    ["Student checklist", "Choose a project, get approval, set a schedule, log hours regularly, add photos, track skills, reflect on learning, and ask for help before deadlines."],
  ];
  return `${pageHero("SAE Projects", "SAE stands for Supervised Agricultural Experience. SAE projects allow students to apply what they learn in agriculture class to real-world experiences outside the classroom.")}
  <div class="page-content page"><section class="page-section"><p>Students can complete SAE projects at home, at school, at work, through research, through entrepreneurship, or through community-based projects.</p></section>${detailCards(sections)}<section class="page-section"><h2>SAE Project Examples</h2>${list(["Animal care", "Gardening", "Aquaponics", "Greenhouse work", "Farm stand", "Coffee cart/business entrepreneurship", "Ag mechanics", "Job placement", "Research project", "Environmental service project", "School farm support", "Home-based projects", "Veterinary shadowing or animal care", "Plant growth experiments", "Water quality monitoring", "Agricultural business project"])}</section><section class="page-section final-cta"><a class="button green" href="https://theaet.com/" target="_blank" rel="noreferrer">Open The AET</a></section></div>`;
}

function careersPage() {
  return `${pageHero("Careers in Agriculture", "Agriculture has career options in science, technology, animals, plants, food, natural resources, business, engineering, and leadership.")}
  <div class="page-content page"><section class="page-section"><p class="lede">Select a career to see what the job does, estimated Southern California pay, education or training, typical time after high school, and whether it might be a good fit.</p></section><div class="grid two">${Object.entries(careerGroups).map(([title, items]) => `<article class="card"><h2>${title}</h2>${detailGrid(items, "career")}</article>`).join("")}</div></div>`;
}

function collegePage() {
  return `${pageHero("College and Career Connections", "Students can connect their interests to college majors, training programs, internships, and modern agriculture careers.")}
  <div class="page-content page"><section class="page-section"><p class="lede">A major is not just a subject. It is a doorway into labs, internships, professors, industry connections, transfer options, and career skills. Students should compare majors by asking: What will I learn? What careers can it lead to? What hands-on experiences does the program offer?</p></section><div class="grid two">${Object.entries(collegeGroups).map(([title, items]) => `<article class="card"><h2>${title}</h2>${majorConnectionGrid(items)}</article>`).join("")}</div><section class="page-section"><h2>New and Emerging Careers in Agriculture</h2><p>Modern agriculture is changing quickly. These careers connect agriculture with technology, sustainability, data, climate, food systems, and innovation.</p>${detailGrid(emergingCareers, "career")}</section></div>`;
}

function parentsPage() {
  const sections = [
    ["What agriculture classes are", "Agriculture classes are hands-on Career Technical Education courses that connect science, leadership, career skills, natural resources, food systems, animal care, and technology."],
    ["How FFA works", "FFA is connected to agriculture classes and gives students opportunities for leadership, meetings, conferences, competitions, service, awards, and career preparation."],
    ["How SAE works", "SAE projects are supervised real-world experiences that students complete outside class. Projects can be home-based, school-based, work-based, research-based, entrepreneurship-based, or community-based."],
    ["How parents can support students", "Parents can help students track deadlines, choose realistic SAE projects, encourage FFA participation, review AET records, and contact Mr. Anderson when questions come up."],
    ["Important expectations", "Students are expected to participate safely, communicate respectfully, complete assignments, maintain SAE records, engage in FFA opportunities, and take responsibility for program requirements."],
    ["How to contact Mr. Anderson", "Email danderson@valverde.edu or use the contact page. For urgent school matters, contact the school office directly."],
  ];
  const faqs = [
    ["Does my student have to raise an animal?", "No. Animal projects are one option, but SAE and FFA success can come from many project types including plants, aquaponics, work experience, research, service, or entrepreneurship."],
    ["Does my student have to be in FFA?", "FFA is part of the complete agriculture education model. Students benefit most when they participate in class, FFA, and SAE together."],
    ["What is SAE?", "SAE is a supervised project where students apply agriculture learning outside the classroom and document their experience."],
    ["Why does my student need FFA participation points?", "Participation points encourage students to practice leadership, communication, responsibility, and career skills beyond regular class assignments."],
    ["Can students earn awards or scholarships?", "Yes. Active students can earn FFA degrees, chapter recognition, competition awards, proficiency awards, and scholarship opportunities."],
    ["How can parents help?", "Encourage attendance, help students log SAE hours regularly, ask about deadlines, support professional communication, and celebrate progress."],
    ["What is a pathway completer?", "A pathway completer is a student who finishes the planned course sequence in a Career Technical Education pathway."],
    ["What careers connect to agriculture?", "Agriculture connects to veterinary medicine, environmental science, food science, plant science, business, technology, natural resources, and many more fields."],
    ["How do I contact Mr. Anderson?", "Email danderson@valverde.edu or use the contact page for current contact options."],
  ];
  return `${pageHero("Parent Resources", "A parent-friendly guide to agriculture classes, FFA, SAE, expectations, and ways to support student success.")}
  <div class="page-content page">${detailCards(sections)}<section class="page-section"><h2>Common Questions</h2>${detailCards(faqs)}</section></div>`;
}

function partnersPage() {
  const sections = [
    ["Ways local businesses can support the program", "Businesses can provide guest speakers, workplace tours, career advice, supplies, sponsorships, student project support, and industry feedback."],
    ["Guest speaking opportunities", "Professionals can visit classes or FFA meetings to explain career paths, workplace expectations, training options, and current industry needs."],
    ["Field trip partnerships", "Local farms, labs, clinics, parks, nurseries, businesses, colleges, and agencies can help students see agriculture careers in action."],
    ["Donations of supplies/equipment", "Useful support may include classroom materials, greenhouse supplies, aquaponics equipment, lab materials, safety supplies, tools, feed, or event support."],
    ["Internship/job shadowing opportunities", "Work-based learning helps students understand professionalism, career options, employability skills, and the value of pathway completion."],
    ["Advisory committee involvement", "Industry and community advisors help the program stay relevant, safe, career-connected, and aligned to student opportunity."],
    ["FFA sponsorships", "Sponsors can support travel, conferences, competitions, awards, chapter events, official dress, and student leadership opportunities."],
    ["SAE support", "Partners can help students identify realistic projects, mentorship, placement experiences, research ideas, and supervised career exploration."],
    ["Career day participation", "Community professionals can help students connect classroom learning to actual jobs, training programs, college majors, and industry expectations."],
  ];
  return `${pageHero("Community Partners", "Local businesses, parents, alumni, and community members can help students connect classroom learning to real careers.")}
  <div class="page-content page">${detailCards(sections)}<section class="page-section callout"><h2>Interested in supporting Citrus Hill Agriculture?</h2><p>Contact Mr. Anderson to learn how you can partner with our students and program.</p><a class="button primary" href="mailto:danderson@valverde.edu">Email Mr. Anderson</a></section></div>`;
}

function highlightsPage() {
  const items = ["Greenhouse work", "Aquaponics systems", "FFA events", "Labs", "Career activities", "Farm projects", "Field trips", "Student projects", "Banquet/awards", "SAE spotlights", "Chapter accomplishments", "Pathway completers", "FFA degree recipients"];
  return `${pageHero("Program Highlights", "A place to showcase student work, program events, pathway success, FFA recognition, SAE spotlights, and agriculture learning in action.")}
  <div class="page-content page"><section class="page-section"><p>Photos will be added only when appropriate and with school/photo permission.</p></section><div class="grid three">${items.map((item, i) => `<article class="card image-card">${i === 0 ? '<img src="assets/aquaponics-greenhouse.png" alt="Greenhouse and aquaponics program visual" />' : i === 1 ? '<img src="assets/animal-science-lab.png" alt="Animal science and veterinary classroom visual" />' : `<div class="placeholder-photo">${item}<br>Photo placeholder</div>`}<div class="card-body"><h3>${item}</h3><p>Placeholder for photos, student work, captions, dates, and program accomplishments.</p></div></article>`).join("")}</div></div>`;
}

function contactPage() {
  return `${pageHero("Contact Mr. Anderson", "Questions about agriculture classes, FFA, SAE, pathway planning, or community partnerships can start here.")}
  <div class="page-content page contact-layout"><article class="card contact-card"><h2>Contact Information</h2>${list(["Name: Mr. Anderson", "School: Citrus Hill High School", "Role: Agriculture Science Teacher and FFA Advisor", "Email: danderson@valverde.edu", "Room: 224", "Office hours/availability: 7:15am-8:25am M-F or by appointment after school"]) }<div class="cta-row"><a class="button green" href="mailto:danderson@valverde.edu">Email Mr. Anderson</a></div><p>For urgent school matters, contact the school office directly.</p></article></div>`;
}

function cardSections(items) {
  return `<div class="grid two">${items.map((title) => `<article class="card">${icon("leaf")}<h2>${title}</h2><p>Use this section to add program-specific details, expectations, examples, dates, links, and student guidance. This page is built as an editable placeholder with professional structure already in place.</p></article>`).join("")}</div>`;
}

function detailCards(items) {
  return `<div class="grid two">${items.map(([title, body]) => `<article class="card">${icon("leaf")}<h2>${title}</h2><p>${body}</p></article>`).join("")}</div>`;
}

const routes = {
  home,
  about: () => simplePage("about"),
  "agriculture-science": () => simplePage("agriculture-science"),
  "why-matters": () => simplePage("agriculture-science"),
  classes: classesPage,
  pathways: pathwaysPage,
  ffa: ffaPage,
  degrees: degreesPage,
  sae: saePage,
  careers: careersPage,
  college: collegePage,
  parents: parentsPage,
  partners: partnersPage,
  highlights: highlightsPage,
  contact: contactPage,
};

function render() {
  const route = location.hash.replace("#", "") || "home";
  const view = routes[route] ? route : "home";
  document.getElementById("main").innerHTML = routes[view]();
  renderNav();
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  document.getElementById("site-nav").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "auto" });
}

document.querySelector(".menu-toggle").addEventListener("click", () => {
  const navEl = document.getElementById("site-nav");
  const isOpen = navEl.classList.toggle("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", String(isOpen));
});

window.addEventListener("hashchange", render);
render();
