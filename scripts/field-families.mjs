// The curated list of field families: which O*NET occupations stand for each kind of work.
// This is the only hand-written input of scripts/build-fields.mjs. After changing it, run
// `npm run build:fields`, read the sanity report, and add the new names to content/fields/*.json.
//
// Rules (the script checks them):
// - 5 to 8 occupations per family, each in one family only.
// - Codes are O*NET-SOC codes that have interest ratings in the O*NET version we use.
// - The comment after a code is its O*NET title, for the reader only. The script prints the real
//   titles, so a wrong comment is easy to spot.
//
// Choose occupations that people around the world would recognise, at different levels of schooling.

export const FIELD_FAMILIES = [
  {
    id: "health",
    occupations: [
      "29-1141.00", // Registered Nurses
      "29-1215.00", // Family Medicine Physicians
      "29-1021.00", // Dentists, General
      "29-1051.00", // Pharmacists
      "29-1123.00", // Physical Therapists
      "29-2043.00", // Paramedics
      "31-1131.00", // Nursing Assistants
    ],
  },
  {
    id: "education",
    occupations: [
      "25-2021.00", // Elementary School Teachers, Except Special Education
      "25-2031.00", // Secondary School Teachers, Except Special and Career/Technical Education
      "25-2011.00", // Preschool Teachers, Except Special Education
      "25-2056.00", // Special Education Teachers, Elementary School
      "21-1012.00", // Educational, Guidance, and Career Counselors and Advisors
      "25-9031.00", // Instructional Coordinators
      "25-4022.00", // Librarians and Media Collections Specialists
    ],
  },
  {
    id: "social-care",
    occupations: [
      "21-1021.00", // Child, Family, and School Social Workers
      "21-1014.00", // Mental Health Counselors
      "19-3033.00", // Clinical and Counseling Psychologists
      "21-1093.00", // Social and Human Service Assistants
      "21-1015.00", // Rehabilitation Counselors
      "39-9011.00", // Childcare Workers
      "31-1122.00", // Personal Care Aides
    ],
  },
  {
    id: "science",
    occupations: [
      "19-1029.04", // Biologists
      "19-2031.00", // Chemists
      "19-2012.00", // Physicists
      "19-2041.00", // Environmental Scientists and Specialists, Including Health
      "19-1042.00", // Medical Scientists, Except Epidemiologists
      "19-2042.00", // Geoscientists, Except Hydrologists and Geographers
      "15-2021.00", // Mathematicians
    ],
  },
  {
    id: "engineering",
    occupations: [
      "17-2141.00", // Mechanical Engineers
      "17-2051.00", // Civil Engineers
      "17-2071.00", // Electrical Engineers
      "17-2011.00", // Aerospace Engineers
      "17-2041.00", // Chemical Engineers
      "17-2112.00", // Industrial Engineers
    ],
  },
  {
    id: "software-data",
    occupations: [
      "15-1252.00", // Software Developers
      "15-1254.00", // Web Developers
      "15-2051.00", // Data Scientists
      "15-1212.00", // Information Security Analysts
      "15-1244.00", // Network and Computer Systems Administrators
      "15-1232.00", // Computer User Support Specialists
      "15-1211.00", // Computer Systems Analysts
    ],
  },
  {
    id: "construction",
    occupations: [
      "47-2031.00", // Carpenters
      "47-2111.00", // Electricians
      "47-2152.00", // Plumbers, Pipefitters, and Steamfitters
      "47-2061.00", // Construction Laborers
      "47-2073.00", // Operating Engineers and Other Construction Equipment Operators
      "47-2021.00", // Brickmasons and Blockmasons
      "11-9021.00", // Construction Managers
    ],
  },
  {
    id: "trades",
    occupations: [
      "49-3023.00", // Automotive Service Technicians and Mechanics
      "51-4121.00", // Welders, Cutters, Solderers, and Brazers
      "51-4041.00", // Machinists
      "49-9021.00", // Heating, Air Conditioning, and Refrigeration Mechanics and Installers
      "49-9041.00", // Industrial Machinery Mechanics
      "49-9071.00", // Maintenance and Repair Workers, General
      "51-6052.00", // Tailors, Dressmakers, and Custom Sewers
    ],
  },
  {
    id: "nature",
    occupations: [
      "11-9013.00", // Farmers, Ranchers, and Other Agricultural Managers
      "29-1131.00", // Veterinarians
      "19-1032.00", // Foresters
      "45-2092.00", // Farmworkers and Laborers, Crop, Nursery, and Greenhouse
      "45-2093.00", // Farmworkers, Farm, Ranch, and Aquacultural Animals
      "37-3011.00", // Landscaping and Groundskeeping Workers
      "19-1023.00", // Zoologists and Wildlife Biologists
    ],
  },
  {
    id: "transport",
    occupations: [
      "53-3032.00", // Heavy and Tractor-Trailer Truck Drivers
      "53-2011.00", // Airline Pilots, Copilots, and Flight Engineers
      "53-2021.00", // Air Traffic Controllers
      "53-4011.00", // Locomotive Engineers
      "53-5021.00", // Captains, Mates, and Pilots of Water Vessels
      "53-3052.00", // Bus Drivers, Transit and Intercity
      "13-1081.00", // Logisticians
    ],
  },
  {
    id: "design",
    occupations: [
      "27-1024.00", // Graphic Designers
      "27-1025.00", // Interior Designers
      "27-1022.00", // Fashion Designers
      "17-1011.00", // Architects, Except Landscape and Naval
      "27-1021.00", // Commercial and Industrial Designers
      "15-1255.00", // Web and Digital Interface Designers
      "27-1014.00", // Special Effects Artists and Animators
    ],
  },
  {
    id: "media",
    occupations: [
      "27-3023.00", // News Analysts, Reporters, and Journalists
      "27-3041.00", // Editors
      "27-3043.00", // Writers and Authors
      "27-4021.00", // Photographers
      "27-4032.00", // Film and Video Editors
      "27-3091.00", // Interpreters and Translators
      "27-3031.00", // Public Relations Specialists
    ],
  },
  {
    id: "performing-arts",
    occupations: [
      "27-2011.00", // Actors
      "27-2042.00", // Musicians and Singers
      "27-2031.00", // Dancers
      "27-2012.00", // Producers and Directors
      "27-2041.00", // Music Directors and Composers
      "27-2032.00", // Choreographers
    ],
  },
  {
    id: "business",
    occupations: [
      "11-1021.00", // General and Operations Managers
      "11-1011.00", // Chief Executives
      "13-1111.00", // Management Analysts
      "13-1071.00", // Human Resources Specialists
      "13-1082.00", // Project Management Specialists
      "11-3121.00", // Human Resources Managers
    ],
  },
  {
    id: "sales-marketing",
    occupations: [
      "41-2031.00", // Retail Salespersons
      "41-4012.00", // Sales Representatives, Wholesale and Manufacturing, Except Technical and Scientific Products
      "11-2021.00", // Marketing Managers
      "13-1161.00", // Market Research Analysts and Marketing Specialists
      "41-9022.00", // Real Estate Sales Agents
      "11-2022.00", // Sales Managers
      "41-3011.00", // Advertising Sales Agents
    ],
  },
  {
    id: "finance",
    occupations: [
      "13-2011.00", // Accountants and Auditors
      "13-2051.00", // Financial and Investment Analysts
      "13-2052.00", // Personal Financial Advisors
      "13-2072.00", // Loan Officers
      "43-3031.00", // Bookkeeping, Accounting, and Auditing Clerks
      "15-2011.00", // Actuaries
      "43-3071.00", // Tellers
    ],
  },
  {
    id: "law-public",
    occupations: [
      "23-1011.00", // Lawyers
      "23-1023.00", // Judges, Magistrate Judges, and Magistrates
      "23-2011.00", // Paralegals and Legal Assistants
      "19-3051.00", // Urban and Regional Planners
      "13-1041.00", // Compliance Officers
      "19-3094.00", // Political Scientists
      "13-2081.00", // Tax Examiners and Collectors, and Revenue Agents
    ],
  },
  {
    id: "safety",
    occupations: [
      "33-3051.00", // Police and Sheriff's Patrol Officers
      "33-2011.00", // Firefighters
      "33-3021.00", // Detectives and Criminal Investigators
      "33-9032.00", // Security Guards
      "33-3012.00", // Correctional Officers and Jailers
      "43-5031.00", // Public Safety Telecommunicators
      "33-9092.00", // Lifeguards, Ski Patrol, and Other Recreational Protective Service Workers
    ],
  },
  {
    id: "hospitality",
    occupations: [
      "35-1011.00", // Chefs and Head Cooks
      "35-2014.00", // Cooks, Restaurant
      "35-3031.00", // Waiters and Waitresses
      "11-9081.00", // Lodging Managers
      "43-4081.00", // Hotel, Motel, and Resort Desk Clerks
      "39-7011.00", // Tour Guides and Escorts
      "51-3011.00", // Bakers
      "53-2031.00", // Flight Attendants
    ],
  },
  {
    id: "sports",
    occupations: [
      "27-2021.00", // Athletes and Sports Competitors
      "27-2022.00", // Coaches and Scouts
      "39-9031.00", // Exercise Trainers and Group Fitness Instructors
      "27-2023.00", // Umpires, Referees, and Other Sports Officials
      "29-9091.00", // Athletic Trainers
      "39-9032.00", // Recreation Workers
    ],
  },
];
