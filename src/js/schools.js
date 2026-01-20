/**
 * High School Football Sim - Schools & Logos Data
 * Real school data from MaxPreps with logo URLs
 */

// =============================================
// SCHOOL LOGOS (50 Schools from MaxPreps)
// =============================================

const SchoolLogos = [
    { rank: 1, school: "Buford", mascot: "Wolves", state: "GA", city: "Buford", logoUrl: "https://image.maxpreps.io/school-mascot/6/d/0/6d00b044-607e-4dee-aa9b-e1fc2c6a87bc.gif" },
    { rank: 2, school: "St. Frances Academy", mascot: "Panthers", state: "MD", city: "Baltimore", logoUrl: "https://image.maxpreps.io/school-mascot/c/1/7/c1783fb0-c965-42a0-abe3-41fbe7641303.gif" },
    { rank: 3, school: "Bishop Gorman", mascot: "Gaels", state: "NV", city: "Las Vegas", logoUrl: "https://image.maxpreps.io/school-mascot/0/3/c/03c125d3-5255-4e5d-8991-5e543fe741d2.gif" },
    { rank: 4, school: "Santa Margarita", mascot: "Eagles", state: "CA", city: "Rancho Santa Margarita", logoUrl: "https://image.maxpreps.io/school-mascot/f/f/4/ff429903-681b-4ad1-abd7-356a7492395e.gif" },
    { rank: 5, school: "Carrollton", mascot: "Trojans", state: "GA", city: "Carrollton", logoUrl: "https://image.maxpreps.io/school-mascot/2/c/6/2c66e977-fcec-48c5-9f86-062a506b700c.gif" },
    { rank: 6, school: "Edna Karr", mascot: "Cougars", state: "LA", city: "New Orleans", logoUrl: "https://image.maxpreps.io/school-mascot/3/d/b/3dbf5a43-de1f-4696-b9a6-cf3fee0ab234.gif" },
    { rank: 7, school: "IMG Academy", mascot: "Ascenders", state: "FL", city: "Bradenton", logoUrl: "https://image.maxpreps.io/school-mascot/7/b/d/7bdc339f-7cbf-4728-b0c8-ed898929cf68.gif" },
    { rank: 8, school: "Centennial", mascot: "Huskies", state: "CA", city: "Corona", logoUrl: "https://image.maxpreps.io/school-mascot/b/7/0/b700374b-e564-4aee-a01b-f5d363d642b9.gif" },
    { rank: 9, school: "Mater Dei", mascot: "Monarchs", state: "CA", city: "Santa Ana", logoUrl: "https://image.maxpreps.io/school-mascot/2/b/6/2b6b45d3-4465-4750-ba48-a273b674e37c.gif" },
    { rank: 10, school: "St. Thomas Aquinas", mascot: "Raiders", state: "FL", city: "Fort Lauderdale", logoUrl: "https://image.maxpreps.io/school-mascot/b/d/1/bd12f619-3d60-413e-a9ef-5742cd4a21bb.gif" },
    { rank: 11, school: "Thomas County Central", mascot: "Yellow Jackets", state: "GA", city: "Thomasville", logoUrl: "https://image.maxpreps.io/school-mascot/a/1/e/a1ebf8be-9abc-48be-a64f-f29630826189.gif" },
    { rank: 12, school: "Grimsley", mascot: "Whirlies", state: "NC", city: "Greensboro", logoUrl: "https://image.maxpreps.io/school-mascot/8/6/c/86cd69cb-275e-450e-82b6-e3c0a3746382.gif" },
    { rank: 13, school: "Grayson", mascot: "Rams", state: "GA", city: "Loganville", logoUrl: "https://image.maxpreps.io/school-mascot/f/1/b/f1bb5b85-e938-4368-b146-6d7ae5cfd51f.gif" },
    { rank: 14, school: "DeMatha", mascot: "Stags", state: "MD", city: "Hyattsville", logoUrl: "https://image.maxpreps.io/school-mascot/f/0/d/f0d82e69-dabf-44e0-a131-32581fac97dc.gif" },
    { rank: 15, school: "Bixby", mascot: "Spartans", state: "OK", city: "Bixby", logoUrl: "https://image.maxpreps.io/school-mascot/5/d/2/5d2fd0ac-98d4-4a9d-8b67-3721b7af6e99.gif" },
    { rank: 16, school: "Baylor", mascot: "Red Raiders", state: "TN", city: "Chattanooga", logoUrl: "https://image.maxpreps.io/school-mascot/5/f/2/5f2d9046-3d33-4dfc-8628-1abcfb96d21a.gif" },
    { rank: 17, school: "Sierra Canyon", mascot: "Trailblazers", state: "CA", city: "Chatsworth", logoUrl: "https://image.maxpreps.io/school-mascot/3/e/6/3e6d32d9-9a21-4391-aba1-d59804bf82e6.gif" },
    { rank: 18, school: "St. John Bosco", mascot: "Braves", state: "CA", city: "Bellflower", logoUrl: "https://image.maxpreps.io/school-mascot/2/2/9/229cf8e5-737c-418e-8f4e-f3ac3d566af4.gif" },
    { rank: 19, school: "Creekside", mascot: "Seminoles", state: "GA", city: "Fairburn", logoUrl: "https://image.maxpreps.io/school-mascot/8/2/7/827f16df-20c0-4157-99da-c39633b66ae9.gif" },
    { rank: 20, school: "Clay-Chalkville", mascot: "Cougars", state: "AL", city: "Pinson", logoUrl: "https://image.maxpreps.io/school-mascot/d/1/0/d10ba1be-e353-4009-bd7b-99311091eeb0.gif" },
    { rank: 21, school: "South Oak Cliff", mascot: "Bears", state: "TX", city: "Dallas", logoUrl: "https://image.maxpreps.io/school-mascot/7/c/b/7cb7e6a9-f837-4204-8c37-f9cb9dd17ce8.gif" },
    { rank: 22, school: "Brownsburg", mascot: "Bulldogs", state: "IN", city: "Brownsburg", logoUrl: "https://image.maxpreps.io/school-mascot/f/f/f/fffd75cb-8399-40ed-91b3-96f77700c51d.gif" },
    { rank: 23, school: "DeSoto", mascot: "Eagles", state: "TX", city: "DeSoto", logoUrl: "https://image.maxpreps.io/school-mascot/9/a/0/9a075e03-96fb-4f90-9768-1541d5385443.gif" },
    { rank: 24, school: "Basha", mascot: "Bears", state: "AZ", city: "Chandler", logoUrl: "https://image.maxpreps.io/school-mascot/a/9/4/a9439e73-249d-4e8c-872b-f8f4ffe9252a.gif" },
    { rank: 25, school: "Raines", mascot: "Vikings", state: "FL", city: "Jacksonville", logoUrl: "https://image.maxpreps.io/school-mascot/7/7/4/774c9f71-2a64-4e55-a5b5-a072c71a9c8a.gif" },
    { rank: 26, school: "De La Salle", mascot: "Spartans", state: "CA", city: "Concord", logoUrl: "https://image.maxpreps.io/school-mascot/c/5/1/c510b298-3a73-4bcf-8855-96c998d8e26e.gif" },
    { rank: 27, school: "Folsom", mascot: "Bulldogs", state: "CA", city: "Folsom", logoUrl: "https://image.maxpreps.io/school-mascot/f/6/0/f609f271-97c9-4af9-bda1-b4250bb3f146.gif" },
    { rank: 28, school: "Orange Lutheran", mascot: "Lancers", state: "CA", city: "Orange", logoUrl: "https://image.maxpreps.io/school-mascot/0/9/8/098e1491-1717-4088-b7a0-55e47c8e1d17.gif" },
    { rank: 29, school: "Mission Viejo", mascot: "Diablos", state: "CA", city: "Mission Viejo", logoUrl: "https://image.maxpreps.io/school-mascot/3/d/8/3d826abe-7d55-4a8e-a911-c11f4990aa07.gif" },
    { rank: 30, school: "Archbishop Riordan", mascot: "Crusaders", state: "CA", city: "San Francisco", logoUrl: "https://image.maxpreps.io/school-mascot/e/a/8/ea81d3e5-b4ae-4673-afda-207b10865ffe.gif" },
    { rank: 31, school: "Cathedral Catholic", mascot: "Dons", state: "CA", city: "San Diego", logoUrl: "https://image.maxpreps.io/school-mascot/1/5/c/15c34e49-1a29-4298-8a84-00a2ec6ae36b.gif" },
    { rank: 32, school: "Central East", mascot: "Bengals", state: "CA", city: "Fresno", logoUrl: "https://image.maxpreps.io/school-mascot/6/a/6/6a60da72-1f39-4e93-b1ee-8784d933457e.gif" },
    { rank: 33, school: "Granite Hills", mascot: "Eagles", state: "CA", city: "El Cajon", logoUrl: "https://image.maxpreps.io/school-mascot/a/a/2/aa2f89a2-0150-4223-89b4-ac73cbf343e9.gif" },
    { rank: 34, school: "Los Alamitos", mascot: "Griffins", state: "CA", city: "Los Alamitos", logoUrl: "https://image.maxpreps.io/school-mascot/8/9/c/89c3c2f2-7adc-4b39-9391-7b73ec069794.gif" },
    { rank: 35, school: "Mission Hills", mascot: "Grizzlies", state: "CA", city: "San Marcos", logoUrl: "https://image.maxpreps.io/school-mascot/6/4/3/643a8f19-47aa-42a2-b5a4-0f52421f80b9.gif" },
    { rank: 36, school: "Servite", mascot: "Friars", state: "CA", city: "Anaheim", logoUrl: "https://image.maxpreps.io/school-mascot/c/0/1/c012507d-edac-46bd-93c2-7661a61b96b2.gif" },
    { rank: 37, school: "Carlsbad", mascot: "Lancers", state: "CA", city: "Carlsbad", logoUrl: "https://image.maxpreps.io/school-mascot/4/d/a/4da93598-1256-4435-a5ff-9977bc572ea9.gif" },
    { rank: 38, school: "San Clemente", mascot: "Tritons", state: "CA", city: "San Clemente", logoUrl: "https://image.maxpreps.io/school-mascot/e/9/2/e920cde1-f829-4482-87c4-916697aa30a1.gif" },
    { rank: 39, school: "La Costa Canyon", mascot: "Mavericks", state: "CA", city: "Carlsbad", logoUrl: "https://image.maxpreps.io/school-mascot/7/8/a/78ad824a-61a0-462b-aa6f-1d5f6fb1bd5f.gif" },
    { rank: 40, school: "Murrieta Valley", mascot: "Nighthawks", state: "CA", city: "Murrieta", logoUrl: "https://image.maxpreps.io/school-mascot/2/5/4/2547be44-91f7-4130-8c5b-7f96492657a6.gif" },
    { rank: 41, school: "Pittsburg", mascot: "Pirates", state: "CA", city: "Pittsburg", logoUrl: "https://image.maxpreps.io/school-mascot/c/e/a/ceae31e6-bcbb-4762-8063-3f569621e5b2.gif" },
    { rank: 42, school: "St. Mary's", mascot: "Rams", state: "CA", city: "Stockton", logoUrl: "https://image.maxpreps.io/school-mascot/e/d/b/edb194cb-a04d-44bf-a09f-fc78a93e8c6f.gif" },
    { rank: 43, school: "Oak Ridge", mascot: "Trojans", state: "CA", city: "El Dorado Hills", logoUrl: "https://image.maxpreps.io/school-mascot/7/4/c/74c1621c-e0cf-4821-b5e1-3c8170c8125a.gif" },
    { rank: 44, school: "Lincoln", mascot: "Hornets", state: "CA", city: "San Diego", logoUrl: "https://image.maxpreps.io/school-mascot/0/7/8/07859ad1-be4e-4969-be8b-28c0871933b0.gif" },
    { rank: 45, school: "Pacifica", mascot: "Tritons", state: "CA", city: "Oxnard", logoUrl: "https://image.maxpreps.io/school-mascot/7/d/a/7da6a8ac-6b3f-42bf-ba86-3081e7baad00.gif" }
];

// =============================================
// FULL SCHOOL DATABASE (From schools_complete.json)
// =============================================

const SchoolDatabase = [
    // === NATIONAL TOP 25 SCHOOLS ===
    {
        id: "ga_buford_buford",
        name: "Buford",
        fullName: "Buford High School",
        mascot: "Wolves",
        colors: ["#006633", "#FFFFFF"],
        city: "Buford",
        state: "GA",
        section: "GHSA",
        division: "6A",
        enrollment: 1850,
        schoolType: "public",
        nationalRank: 1,
        overall: 99,
        prestige: 98,
        tradition: 95,
        logoUrl: "https://image.maxpreps.io/school-mascot/6/d/0/6d00b044-607e-4dee-aa9b-e1fc2c6a87bc.gif",
        rivalries: [
            {schoolId: "ga_loganville_grayson", name: "Gwinnett Rivalry", intensity: 90},
            {schoolId: "ga_jefferson_jefferson", name: "Classic City Clash", intensity: 85}
        ],
        history: {stateChampionships: 13, nflAlumni: 15, recentRecord: "14-1"},
        tags: ["powerhouse", "dynasty", "national_contender"]
    },
    {
        id: "md_baltimore_st_frances_academy",
        name: "St. Frances Academy",
        fullName: "St. Frances Academy",
        mascot: "Panthers",
        colors: ["#000000", "#FFD700"],
        city: "Baltimore",
        state: "MD",
        section: "MIAA",
        division: "A Conference",
        enrollment: 250,
        schoolType: "private",
        nationalRank: 2,
        overall: 98,
        prestige: 95,
        tradition: 75,
        logoUrl: "https://image.maxpreps.io/school-mascot/c/1/7/c1783fb0-c965-42a0-abe3-41fbe7641303.gif",
        rivalries: [
            {schoolId: "md_hyattsville_dematha", name: "DMV Showdown", intensity: 95},
            {schoolId: "dc_washington_gonzaga", name: "Catholic League Battle", intensity: 85}
        ],
        history: {stateChampionships: 8, nflAlumni: 12, recentRecord: "13-0"},
        tags: ["powerhouse", "rising", "nfl_factory", "national_contender"]
    },
    {
        id: "nv_las_vegas_bishop_gorman",
        name: "Bishop Gorman",
        fullName: "Bishop Gorman High School",
        mascot: "Gaels",
        colors: ["#003366", "#CC0000"],
        city: "Las Vegas",
        state: "NV",
        section: "NIAA",
        division: "5A",
        enrollment: 1100,
        schoolType: "private",
        nationalRank: 3,
        overall: 98,
        prestige: 97,
        tradition: 90,
        logoUrl: "https://image.maxpreps.io/school-mascot/0/3/c/03c125d3-5255-4e5d-8991-5e543fe741d2.gif",
        rivalries: [
            {schoolId: "nv_las_vegas_liberty", name: "Vegas Showdown", intensity: 85},
            {schoolId: "ca_santa_ana_mater_dei", name: "National Showcase", intensity: 80}
        ],
        history: {stateChampionships: 13, nflAlumni: 25, recentRecord: "12-2"},
        tags: ["powerhouse", "dynasty", "recruiting_hotbed", "national_contender"]
    },
    {
        id: "ca_rancho_santa_margarita_santa_margarita",
        name: "Santa Margarita",
        fullName: "Santa Margarita Catholic High School",
        mascot: "Eagles",
        colors: ["#003399", "#FFD700"],
        city: "Rancho Santa Margarita",
        state: "CA",
        section: "CIF Southern Section",
        league: "Trinity League",
        division: "1",
        enrollment: 1700,
        schoolType: "private",
        nationalRank: 4,
        overall: 97,
        prestige: 92,
        tradition: 85,
        logoUrl: "https://image.maxpreps.io/school-mascot/f/f/4/ff429903-681b-4ad1-abd7-356a7492395e.gif",
        rivalries: [
            {schoolId: "ca_santa_ana_mater_dei", name: "Trinity League Battle", intensity: 90},
            {schoolId: "ca_bellflower_st_john_bosco", name: "Trinity League Battle", intensity: 88},
            {schoolId: "ca_anaheim_servite", name: "Trinity League Battle", intensity: 85}
        ],
        history: {stateChampionships: 3, nflAlumni: 8, recentRecord: "13-1"},
        tags: ["powerhouse", "rising", "state_contender"]
    },
    {
        id: "ga_carrollton_carrollton",
        name: "Carrollton",
        fullName: "Carrollton High School",
        mascot: "Trojans",
        colors: ["#CC0000", "#000000"],
        city: "Carrollton",
        state: "GA",
        section: "GHSA",
        division: "6A",
        enrollment: 2200,
        schoolType: "public",
        nationalRank: 5,
        overall: 97,
        prestige: 88,
        tradition: 82,
        logoUrl: "https://image.maxpreps.io/school-mascot/2/c/6/2c66e977-fcec-48c5-9f86-062a506b700c.gif",
        rivalries: [
            {schoolId: "ga_newnan_newnan", name: "Coweta County Clash", intensity: 90},
            {schoolId: "ga_rome_rome", name: "Northwest Georgia Battle", intensity: 80}
        ],
        history: {stateChampionships: 5, nflAlumni: 10, recentRecord: "14-1"},
        tags: ["powerhouse", "rising", "state_contender"]
    },
    {
        id: "la_new_orleans_edna_karr",
        name: "Edna Karr",
        fullName: "Edna Karr High School",
        mascot: "Cougars",
        colors: ["#800020", "#FFD700"],
        city: "New Orleans",
        state: "LA",
        section: "LHSAA",
        division: "4A",
        enrollment: 950,
        schoolType: "public",
        nationalRank: 6,
        overall: 96,
        prestige: 90,
        tradition: 85,
        logoUrl: "https://image.maxpreps.io/school-mascot/3/d/b/3dbf5a43-de1f-4696-b9a6-cf3fee0ab234.gif",
        rivalries: [
            {schoolId: "la_new_orleans_warren_easton", name: "NOLA Showdown", intensity: 95},
            {schoolId: "la_new_orleans_st_augustine", name: "Crescent City Classic", intensity: 90}
        ],
        history: {stateChampionships: 8, nflAlumni: 15, recentRecord: "13-1"},
        tags: ["powerhouse", "dynasty", "nfl_factory"]
    },
    {
        id: "fl_bradenton_img_academy",
        name: "IMG Academy",
        fullName: "IMG Academy",
        mascot: "Ascenders",
        colors: ["#000000", "#FFD700"],
        city: "Bradenton",
        state: "FL",
        section: "Independent",
        division: "National",
        enrollment: 1200,
        schoolType: "prep",
        nationalRank: 7,
        overall: 96,
        prestige: 95,
        tradition: 70,
        logoUrl: "https://image.maxpreps.io/school-mascot/7/b/d/7bdc339f-7cbf-4728-b0c8-ed898929cf68.gif",
        rivalries: [],
        history: {stateChampionships: 0, nflAlumni: 30, recentRecord: "9-1"},
        tags: ["prep_school", "recruiting_hotbed", "nfl_factory", "national_contender"],
        notes: "National schedule, not eligible for state playoffs"
    },
    {
        id: "ca_corona_centennial",
        name: "Centennial",
        fullName: "Centennial High School",
        mascot: "Huskies",
        colors: ["#003366", "#C0C0C0"],
        city: "Corona",
        state: "CA",
        section: "CIF Southern Section",
        league: "Big VIII League",
        division: "1",
        enrollment: 3200,
        schoolType: "public",
        nationalRank: 8,
        overall: 96,
        prestige: 92,
        tradition: 88,
        logoUrl: "https://image.maxpreps.io/school-mascot/b/7/0/b700374b-e564-4aee-a01b-f5d363d642b9.gif",
        rivalries: [
            {schoolId: "ca_corona_corona", name: "Corona Cup", intensity: 95, trophy: "Corona Cup"},
            {schoolId: "ca_norco_norco", name: "Big VIII Battle", intensity: 85}
        ],
        history: {stateChampionships: 4, nflAlumni: 12, recentRecord: "12-2"},
        tags: ["powerhouse", "state_contender", "recruiting_hotbed"]
    },
    {
        id: "ca_santa_ana_mater_dei",
        name: "Mater Dei",
        fullName: "Mater Dei High School",
        mascot: "Monarchs",
        colors: ["#CC0000", "#FFFFFF"],
        city: "Santa Ana",
        state: "CA",
        section: "CIF Southern Section",
        league: "Trinity League",
        division: "1",
        enrollment: 2100,
        schoolType: "private",
        nationalRank: 9,
        overall: 96,
        prestige: 99,
        tradition: 100,
        logoUrl: "https://image.maxpreps.io/school-mascot/2/b/6/2b6b45d3-4465-4750-ba48-a273b674e37c.gif",
        rivalries: [
            {schoolId: "ca_bellflower_st_john_bosco", name: "Battle for the Bell", intensity: 100, trophy: "The Bell"},
            {schoolId: "ca_anaheim_servite", name: "Trinity League Battle", intensity: 90},
            {schoolId: "ca_rancho_santa_margarita_santa_margarita", name: "Trinity League Battle", intensity: 88},
            {schoolId: "ca_long_beach_poly", name: "SoCal Classic", intensity: 85}
        ],
        history: {stateChampionships: 12, nflAlumni: 50, recentRecord: "11-3"},
        tags: ["legendary", "powerhouse", "national_champion", "nfl_factory", "recruiting_hotbed"]
    },
    {
        id: "fl_fort_lauderdale_st_thomas_aquinas",
        name: "St. Thomas Aquinas",
        fullName: "St. Thomas Aquinas High School",
        mascot: "Raiders",
        colors: ["#CC0000", "#000000"],
        city: "Fort Lauderdale",
        state: "FL",
        section: "FHSAA",
        division: "3A",
        enrollment: 2400,
        schoolType: "private",
        nationalRank: 10,
        overall: 95,
        prestige: 98,
        tradition: 95,
        logoUrl: "https://image.maxpreps.io/school-mascot/b/d/1/bd12f619-3d60-413e-a9ef-5742cd4a21bb.gif",
        rivalries: [
            {schoolId: "fl_hollywood_chaminade_madonna", name: "Broward Catholic Clash", intensity: 90},
            {schoolId: "fl_miami_northwestern", name: "South Florida Showdown", intensity: 85},
            {schoolId: "fl_miami_central", name: "Dade-Broward Battle", intensity: 82}
        ],
        history: {stateChampionships: 14, nflAlumni: 60, recentRecord: "12-2"},
        tags: ["legendary", "powerhouse", "national_champion", "nfl_factory"]
    },
    {
        id: "ga_thomasville_thomas_county_central",
        name: "Thomas County Central",
        fullName: "Thomas County Central High School",
        mascot: "Yellow Jackets",
        colors: ["#FFD700", "#000000"],
        city: "Thomasville",
        state: "GA",
        section: "GHSA",
        division: "4A",
        enrollment: 1400,
        schoolType: "public",
        nationalRank: 11,
        overall: 95,
        prestige: 82,
        tradition: 78,
        logoUrl: "https://image.maxpreps.io/school-mascot/a/1/e/a1ebf8be-9abc-48be-a64f-f29630826189.gif",
        rivalries: [
            {schoolId: "ga_cairo_cairo", name: "South Georgia Rivalry", intensity: 88},
            {schoolId: "ga_valdosta_valdosta", name: "Southwest Georgia Classic", intensity: 80}
        ],
        history: {stateChampionships: 3, nflAlumni: 5, recentRecord: "14-1"},
        tags: ["rising", "state_contender"]
    },
    {
        id: "nc_greensboro_grimsley",
        name: "Grimsley",
        fullName: "Grimsley High School",
        mascot: "Whirlies",
        colors: ["#800000", "#FFD700"],
        city: "Greensboro",
        state: "NC",
        section: "NCHSAA",
        division: "4A",
        enrollment: 2100,
        schoolType: "public",
        nationalRank: 12,
        overall: 95,
        prestige: 85,
        tradition: 88,
        logoUrl: "https://image.maxpreps.io/school-mascot/8/6/c/86cd69cb-275e-450e-82b6-e3c0a3746382.gif",
        rivalries: [
            {schoolId: "nc_greensboro_page", name: "City Rivalry", intensity: 95},
            {schoolId: "nc_high_point_central", name: "Triad Battle", intensity: 80}
        ],
        history: {stateChampionships: 10, nflAlumni: 8, recentRecord: "14-1"},
        tags: ["historic", "state_contender"]
    },
    {
        id: "ga_loganville_grayson",
        name: "Grayson",
        fullName: "Grayson High School",
        mascot: "Rams",
        colors: ["#002366", "#C0C0C0"],
        city: "Loganville",
        state: "GA",
        section: "GHSA",
        division: "7A",
        enrollment: 2800,
        schoolType: "public",
        nationalRank: 13,
        overall: 95,
        prestige: 90,
        tradition: 75,
        logoUrl: "https://image.maxpreps.io/school-mascot/f/1/b/f1bb5b85-e938-4368-b146-6d7ae5cfd51f.gif",
        rivalries: [
            {schoolId: "ga_buford_buford", name: "Gwinnett Rivalry", intensity: 90},
            {schoolId: "ga_snellville_brookwood", name: "Gwinnett County Clash", intensity: 88},
            {schoolId: "ga_suwanee_north_gwinnett", name: "Gwinnett Showdown", intensity: 85}
        ],
        history: {stateChampionships: 2, nflAlumni: 12, recentRecord: "12-2"},
        tags: ["powerhouse", "recruiting_hotbed", "state_contender"]
    },
    {
        id: "md_hyattsville_dematha",
        name: "DeMatha",
        fullName: "DeMatha Catholic High School",
        mascot: "Stags",
        colors: ["#003366", "#CC0000"],
        city: "Hyattsville",
        state: "MD",
        section: "WCAC",
        division: "A",
        enrollment: 900,
        schoolType: "private",
        nationalRank: 14,
        overall: 94,
        prestige: 95,
        tradition: 98,
        logoUrl: "https://image.maxpreps.io/school-mascot/f/0/d/f0d82e69-dabf-44e0-a131-32581fac97dc.gif",
        rivalries: [
            {schoolId: "md_baltimore_st_frances_academy", name: "DMV Showdown", intensity: 95},
            {schoolId: "dc_washington_gonzaga", name: "WCAC Rivalry", intensity: 92},
            {schoolId: "md_largo_good_counsel", name: "WCAC Rivalry", intensity: 88}
        ],
        history: {stateChampionships: 15, nflAlumni: 35, recentRecord: "10-2"},
        tags: ["legendary", "historic", "nfl_factory"]
    },
    {
        id: "ok_bixby_bixby",
        name: "Bixby",
        fullName: "Bixby High School",
        mascot: "Spartans",
        colors: ["#006633", "#FFD700"],
        city: "Bixby",
        state: "OK",
        section: "OSSAA",
        division: "6A-II",
        enrollment: 2200,
        schoolType: "public",
        nationalRank: 15,
        overall: 94,
        prestige: 88,
        tradition: 70,
        logoUrl: "https://image.maxpreps.io/school-mascot/5/d/2/5d2fd0ac-98d4-4a9d-8b67-3721b7af6e99.gif",
        rivalries: [
            {schoolId: "ok_jenks_jenks", name: "Tulsa Suburbs Showdown", intensity: 95, trophy: "Backyard Bowl"},
            {schoolId: "ok_broken_arrow_broken_arrow", name: "Tulsa Metro Battle", intensity: 88}
        ],
        history: {stateChampionships: 5, nflAlumni: 3, recentRecord: "14-0"},
        tags: ["dynasty", "rising", "state_contender"]
    },
    {
        id: "tn_chattanooga_baylor",
        name: "Baylor School",
        fullName: "Baylor School",
        mascot: "Red Raiders",
        colors: ["#CC0000", "#000000"],
        city: "Chattanooga",
        state: "TN",
        section: "TSSAA",
        division: "D-II AAA",
        enrollment: 1100,
        schoolType: "private",
        nationalRank: 16,
        overall: 94,
        prestige: 88,
        tradition: 90,
        logoUrl: "https://image.maxpreps.io/school-mascot/5/f/2/5f2d9046-3d33-4dfc-8628-1abcfb96d21a.gif",
        rivalries: [
            {schoolId: "tn_chattanooga_mccallie", name: "Chattanooga Rivalry", intensity: 100},
            {schoolId: "tn_nashville_mba", name: "Private School Classic", intensity: 85}
        ],
        history: {stateChampionships: 6, nflAlumni: 8, recentRecord: "13-1"},
        tags: ["prep_school", "historic", "state_contender"]
    },
    {
        id: "ca_chatsworth_sierra_canyon",
        name: "Sierra Canyon",
        fullName: "Sierra Canyon School",
        mascot: "Trailblazers",
        colors: ["#000000", "#FFD700"],
        city: "Chatsworth",
        state: "CA",
        section: "CIF Southern Section",
        league: "Mission League",
        division: "2",
        enrollment: 1100,
        schoolType: "private",
        nationalRank: 17,
        overall: 94,
        prestige: 85,
        tradition: 65,
        logoUrl: "https://image.maxpreps.io/school-mascot/3/e/6/3e6d32d9-9a21-4391-aba1-d59804bf82e6.gif",
        rivalries: [
            {schoolId: "ca_woodland_hills_chaminade", name: "San Fernando Valley Battle", intensity: 85},
            {schoolId: "ca_encino_crespi", name: "Mission League Rivalry", intensity: 80}
        ],
        history: {stateChampionships: 2, nflAlumni: 5, recentRecord: "12-2"},
        tags: ["rising", "recruiting_hotbed", "celebrity_school"]
    },
    {
        id: "ca_bellflower_st_john_bosco",
        name: "St. John Bosco",
        fullName: "St. John Bosco High School",
        mascot: "Braves",
        colors: ["#003366", "#FFD700"],
        city: "Bellflower",
        state: "CA",
        section: "CIF Southern Section",
        league: "Trinity League",
        division: "1",
        enrollment: 950,
        schoolType: "private",
        nationalRank: 18,
        overall: 93,
        prestige: 97,
        tradition: 85,
        logoUrl: "https://image.maxpreps.io/school-mascot/2/2/9/229cf8e5-737c-418e-8f4e-f3ac3d566af4.gif",
        rivalries: [
            {schoolId: "ca_santa_ana_mater_dei", name: "Battle for the Bell", intensity: 100, trophy: "The Bell"},
            {schoolId: "ca_anaheim_servite", name: "Trinity League Battle", intensity: 88},
            {schoolId: "ca_rancho_santa_margarita_santa_margarita", name: "Trinity League Battle", intensity: 85}
        ],
        history: {stateChampionships: 6, nflAlumni: 28, recentRecord: "10-4"},
        tags: ["powerhouse", "national_contender", "nfl_factory"]
    },
    {
        id: "ga_fairburn_creekside",
        name: "Creekside",
        fullName: "Creekside High School",
        mascot: "Seminoles",
        colors: ["#800020", "#FFD700"],
        city: "Fairburn",
        state: "GA",
        section: "GHSA",
        division: "7A",
        enrollment: 2400,
        schoolType: "public",
        nationalRank: 19,
        overall: 93,
        prestige: 75,
        tradition: 50,
        logoUrl: "https://image.maxpreps.io/school-mascot/8/2/7/827f16df-20c0-4157-99da-c39633b66ae9.gif",
        rivalries: [
            {schoolId: "ga_college_park_westlake", name: "South Fulton Battle", intensity: 90},
            {schoolId: "ga_atlanta_booker_t_washington", name: "Metro Atlanta Classic", intensity: 80}
        ],
        history: {stateChampionships: 1, nflAlumni: 3, recentRecord: "14-1"},
        tags: ["rising", "up-and-coming"]
    },
    {
        id: "al_pinson_clay_chalkville",
        name: "Clay-Chalkville",
        fullName: "Clay-Chalkville High School",
        mascot: "Cougars",
        colors: ["#000080", "#FFD700"],
        city: "Pinson",
        state: "AL",
        section: "AHSAA",
        division: "6A",
        enrollment: 1600,
        schoolType: "public",
        nationalRank: 20,
        overall: 93,
        prestige: 85,
        tradition: 75,
        logoUrl: "https://image.maxpreps.io/school-mascot/d/1/0/d10ba1be-e353-4009-bd7b-99311091eeb0.gif",
        rivalries: [
            {schoolId: "al_birmingham_ramsay", name: "Birmingham Metro Rivalry", intensity: 85},
            {schoolId: "al_birmingham_parker", name: "Jefferson County Battle", intensity: 80}
        ],
        history: {stateChampionships: 4, nflAlumni: 8, recentRecord: "13-1"},
        tags: ["rising", "state_contender"]
    },
    {
        id: "tx_dallas_south_oak_cliff",
        name: "South Oak Cliff",
        fullName: "South Oak Cliff High School",
        mascot: "Bears",
        colors: ["#FFD700", "#000000"],
        city: "Dallas",
        state: "TX",
        section: "UIL",
        division: "5A-II",
        enrollment: 1500,
        schoolType: "public",
        nationalRank: 21,
        overall: 93,
        prestige: 82,
        tradition: 80,
        logoUrl: "https://image.maxpreps.io/school-mascot/7/c/b/7cb7e6a9-f837-4204-8c37-f9cb9dd17ce8.gif",
        rivalries: [
            {schoolId: "tx_dallas_kimball", name: "South Dallas Showdown", intensity: 95},
            {schoolId: "tx_dallas_carter", name: "Dallas ISD Battle", intensity: 90},
            {schoolId: "tx_dallas_lincoln", name: "Oak Cliff Classic", intensity: 88}
        ],
        history: {stateChampionships: 3, nflAlumni: 20, recentRecord: "14-2"},
        tags: ["rising", "dynasty", "inner_city"]
    },
    {
        id: "in_brownsburg_brownsburg",
        name: "Brownsburg",
        fullName: "Brownsburg High School",
        mascot: "Bulldogs",
        colors: ["#000080", "#FFD700"],
        city: "Brownsburg",
        state: "IN",
        section: "IHSAA",
        division: "6A",
        enrollment: 2800,
        schoolType: "public",
        nationalRank: 22,
        overall: 92,
        prestige: 80,
        tradition: 70,
        logoUrl: "https://image.maxpreps.io/school-mascot/f/f/f/fffd75cb-8399-40ed-91b3-96f77700c51d.gif",
        rivalries: [
            {schoolId: "in_avon_avon", name: "Hendricks County Rivalry", intensity: 92},
            {schoolId: "in_zionsville_zionsville", name: "Suburban Showdown", intensity: 80}
        ],
        history: {stateChampionships: 2, nflAlumni: 4, recentRecord: "14-1"},
        tags: ["rising", "state_contender"]
    },
    {
        id: "tx_desoto_desoto",
        name: "DeSoto",
        fullName: "DeSoto High School",
        mascot: "Eagles",
        colors: ["#800020", "#C0C0C0"],
        city: "DeSoto",
        state: "TX",
        section: "UIL",
        division: "6A-I",
        enrollment: 2600,
        schoolType: "public",
        nationalRank: 23,
        overall: 92,
        prestige: 90,
        tradition: 78,
        logoUrl: "https://image.maxpreps.io/school-mascot/9/a/0/9a075e03-96fb-4f90-9768-1541d5385443.gif",
        rivalries: [
            {schoolId: "tx_duncanville_duncanville", name: "Best Southwest Championship", intensity: 100, trophy: "Best Southwest Trophy"},
            {schoolId: "tx_cedar_hill_cedar_hill", name: "District Rivalry", intensity: 88},
            {schoolId: "tx_lancaster_lancaster", name: "Ellis County Battle", intensity: 85}
        ],
        history: {stateChampionships: 2, nflAlumni: 15, recentRecord: "11-2"},
        tags: ["powerhouse", "recruiting_hotbed", "state_contender"]
    },
    {
        id: "az_chandler_basha",
        name: "Basha",
        fullName: "Basha High School",
        mascot: "Bears",
        colors: ["#4B0082", "#FFD700"],
        city: "Chandler",
        state: "AZ",
        section: "AIA",
        division: "6A",
        enrollment: 3200,
        schoolType: "public",
        nationalRank: 24,
        overall: 92,
        prestige: 82,
        tradition: 65,
        logoUrl: "https://image.maxpreps.io/school-mascot/a/9/4/a9439e73-249d-4e8c-872b-f8f4ffe9252a.gif",
        rivalries: [
            {schoolId: "az_chandler_chandler", name: "Chandler Clash", intensity: 95},
            {schoolId: "az_chandler_hamilton", name: "East Valley Showdown", intensity: 90},
            {schoolId: "az_gilbert_higley", name: "Suburban Battle", intensity: 80}
        ],
        history: {stateChampionships: 2, nflAlumni: 5, recentRecord: "13-1"},
        tags: ["rising", "state_contender"]
    },
    {
        id: "fl_jacksonville_raines",
        name: "Raines",
        fullName: "William M. Raines High School",
        mascot: "Vikings",
        colors: ["#4B0082", "#FFD700"],
        city: "Jacksonville",
        state: "FL",
        section: "FHSAA",
        division: "3A",
        enrollment: 1000,
        schoolType: "public",
        nationalRank: 25,
        overall: 92,
        prestige: 85,
        tradition: 90,
        logoUrl: "https://image.maxpreps.io/school-mascot/7/7/4/774c9f71-2a64-4e55-a5b5-a072c71a9c8a.gif",
        rivalries: [
            {schoolId: "fl_jacksonville_lee", name: "Gateway Rivalry", intensity: 95},
            {schoolId: "fl_jacksonville_ribault", name: "Northside Battle", intensity: 92},
            {schoolId: "fl_jacksonville_first_coast", name: "Jacksonville Showdown", intensity: 85}
        ],
        history: {stateChampionships: 7, nflAlumni: 25, recentRecord: "12-2"},
        tags: ["historic", "nfl_factory", "inner_city"]
    },
    // === RANKED 26-45 SCHOOLS ===
    {
        id: "ca_concord_de_la_salle",
        name: "De La Salle",
        fullName: "De La Salle High School",
        mascot: "Spartans",
        colors: ["#006400", "#FFFFFF"],
        city: "Concord",
        state: "CA",
        section: "North Coast Section",
        league: "East Bay Athletic League",
        division: "Open",
        enrollment: 1050,
        schoolType: "private",
        nationalRank: 26,
        overall: 91,
        prestige: 95,
        tradition: 100,
        logoUrl: "https://image.maxpreps.io/school-mascot/c/5/1/c510b298-3a73-4bcf-8855-96c998d8e26e.gif",
        rivalries: [
            {schoolId: "ca_pittsburg_pittsburg", name: "Rivalry Renewed", intensity: 92},
            {schoolId: "ca_antioch_antioch", name: "East Bay Battle", intensity: 85},
            {schoolId: "ca_concord_clayton_valley", name: "Concord Classic", intensity: 80}
        ],
        history: {stateChampionships: 12, nflAlumni: 40, recentRecord: "10-3"},
        tags: ["legendary", "streak_holders", "national_champion"],
        notes: "Famous 151-game winning streak (1992-2004)"
    },
    {
        id: "ca_folsom_folsom",
        name: "Folsom",
        fullName: "Folsom High School",
        mascot: "Bulldogs",
        colors: ["#000080", "#FFD700"],
        city: "Folsom",
        state: "CA",
        section: "Sac-Joaquin Section",
        league: "Sierra Foothill League",
        division: "1",
        enrollment: 2200,
        schoolType: "public",
        nationalRank: 27,
        overall: 91,
        prestige: 88,
        tradition: 75,
        logoUrl: "https://image.maxpreps.io/school-mascot/f/6/0/f609f271-97c9-4af9-bda1-b4250bb3f146.gif",
        rivalries: [
            {schoolId: "ca_granite_bay_granite_bay", name: "Folsom Lake Rivalry", intensity: 95},
            {schoolId: "ca_elk_grove_elk_grove", name: "Sacramento Suburbs Battle", intensity: 85}
        ],
        history: {stateChampionships: 5, nflAlumni: 5, recentRecord: "11-2"},
        tags: ["powerhouse", "state_contender"]
    },
    {
        id: "ca_orange_orange_lutheran",
        name: "Orange Lutheran",
        fullName: "Orange Lutheran High School",
        mascot: "Lancers",
        colors: ["#FF6600", "#000000"],
        city: "Orange",
        state: "CA",
        section: "CIF Southern Section",
        league: "Trinity League",
        division: "1",
        enrollment: 1400,
        schoolType: "private",
        nationalRank: 28,
        overall: 91,
        prestige: 82,
        tradition: 70,
        logoUrl: "https://image.maxpreps.io/school-mascot/0/9/8/098e1491-1717-4088-b7a0-55e47c8e1d17.gif",
        rivalries: [
            {schoolId: "ca_santa_ana_mater_dei", name: "Trinity League Battle", intensity: 85},
            {schoolId: "ca_bellflower_st_john_bosco", name: "Trinity League Battle", intensity: 82},
            {schoolId: "ca_anaheim_servite", name: "Orange County Catholic", intensity: 80}
        ],
        history: {stateChampionships: 1, nflAlumni: 3, recentRecord: "9-4"},
        tags: ["rising", "private"]
    },
    {
        id: "ca_mission_viejo_mission_viejo",
        name: "Mission Viejo",
        fullName: "Mission Viejo High School",
        mascot: "Diablos",
        colors: ["#800000", "#FFD700"],
        city: "Mission Viejo",
        state: "CA",
        section: "CIF Southern Section",
        league: "South Coast League",
        division: "2",
        enrollment: 2800,
        schoolType: "public",
        nationalRank: 29,
        overall: 91,
        prestige: 85,
        tradition: 88,
        logoUrl: "https://image.maxpreps.io/school-mascot/3/d/8/3d826abe-7d55-4a8e-a911-c11f4990aa07.gif",
        rivalries: [
            {schoolId: "ca_trabuco_canyon_trabuco_hills", name: "Mission League Rivalry", intensity: 92},
            {schoolId: "ca_san_juan_capistrano_jserra", name: "South County Classic", intensity: 85}
        ],
        history: {stateChampionships: 5, nflAlumni: 12, recentRecord: "11-2"},
        tags: ["historic", "state_contender"]
    },
    {
        id: "ca_san_francisco_archbishop_riordan",
        name: "Archbishop Riordan",
        fullName: "Archbishop Riordan High School",
        mascot: "Crusaders",
        colors: ["#800000", "#FFD700"],
        city: "San Francisco",
        state: "CA",
        section: "CIF Central Coast Section",
        league: "West Catholic Athletic League",
        division: "1",
        enrollment: 700,
        schoolType: "private",
        nationalRank: 30,
        overall: 90,
        prestige: 78,
        tradition: 82,
        logoUrl: "https://image.maxpreps.io/school-mascot/e/a/8/ea81d3e5-b4ae-4673-afda-207b10865ffe.gif",
        rivalries: [
            {schoolId: "ca_san_francisco_sacred_heart", name: "Bruce Mahoney Game", intensity: 100, trophy: "Bruce Mahoney Trophy"},
            {schoolId: "ca_burlingame_serra", name: "WCAL Rivalry", intensity: 88}
        ],
        history: {stateChampionships: 2, nflAlumni: 5, recentRecord: "12-1"},
        tags: ["rising", "private"]
    },
    {
        id: "ca_san_diego_cathedral_catholic",
        name: "Cathedral Catholic",
        fullName: "Cathedral Catholic High School",
        mascot: "Dons",
        colors: ["#006633", "#FFD700"],
        city: "San Diego",
        state: "CA",
        section: "CIF San Diego Section",
        league: "Western League",
        division: "Open",
        enrollment: 1700,
        schoolType: "private",
        nationalRank: 31,
        overall: 90,
        prestige: 88,
        tradition: 80,
        logoUrl: "https://image.maxpreps.io/school-mascot/1/5/c/15c34e49-1a29-4298-8a84-00a2ec6ae36b.gif",
        rivalries: [
            {schoolId: "ca_la_jolla_st_augustine", name: "San Diego Catholic Rivalry", intensity: 95},
            {schoolId: "ca_san_diego_madison", name: "San Diego Classic", intensity: 82}
        ],
        history: {stateChampionships: 4, nflAlumni: 8, recentRecord: "10-3"},
        tags: ["powerhouse", "state_contender"]
    },
    {
        id: "ca_fresno_central_east",
        name: "Central East",
        fullName: "Fresno Central East High School",
        mascot: "Bengals",
        colors: ["#FF6600", "#000000"],
        city: "Fresno",
        state: "CA",
        section: "CIF Central Section",
        league: "Tri-City Athletic League",
        division: "1",
        enrollment: 2100,
        schoolType: "public",
        nationalRank: 32,
        overall: 90,
        prestige: 75,
        tradition: 60,
        logoUrl: "https://image.maxpreps.io/school-mascot/6/a/6/6a60da72-1f39-4e93-b1ee-8784d933457e.gif",
        rivalries: [
            {schoolId: "ca_fresno_central", name: "Fresno City Rivalry", intensity: 92},
            {schoolId: "ca_fresno_bullard", name: "Fresno Showdown", intensity: 85}
        ],
        history: {stateChampionships: 0, nflAlumni: 2, recentRecord: "13-1"},
        tags: ["rising", "up-and-coming"]
    },
    {
        id: "ca_el_cajon_granite_hills",
        name: "Granite Hills",
        fullName: "Granite Hills High School",
        mascot: "Eagles",
        colors: ["#003366", "#FFD700"],
        city: "El Cajon",
        state: "CA",
        section: "CIF San Diego Section",
        league: "Grossmont Hills League",
        division: "2",
        enrollment: 2600,
        schoolType: "public",
        nationalRank: 33,
        overall: 90,
        prestige: 72,
        tradition: 70,
        logoUrl: "https://image.maxpreps.io/school-mascot/a/a/2/aa2f89a2-0150-4223-89b4-ac73cbf343e9.gif",
        rivalries: [
            {schoolId: "ca_el_cajon_grossmont", name: "East County Rivalry", intensity: 95},
            {schoolId: "ca_la_mesa_helix", name: "Grossmont League Battle", intensity: 88}
        ],
        history: {stateChampionships: 1, nflAlumni: 2, recentRecord: "11-2"},
        tags: ["rising"]
    },
    {
        id: "ca_los_alamitos_los_alamitos",
        name: "Los Alamitos",
        fullName: "Los Alamitos High School",
        mascot: "Griffins",
        colors: ["#006633", "#FFFFFF"],
        city: "Los Alamitos",
        state: "CA",
        section: "CIF Southern Section",
        league: "Surf League",
        division: "2",
        enrollment: 3100,
        schoolType: "public",
        nationalRank: 34,
        overall: 89,
        prestige: 82,
        tradition: 78,
        logoUrl: "https://image.maxpreps.io/school-mascot/8/9/c/89c3c2f2-7adc-4b39-9391-7b73ec069794.gif",
        rivalries: [
            {schoolId: "ca_fountain_valley_fountain_valley", name: "Surf League Showdown", intensity: 88},
            {schoolId: "ca_long_beach_wilson", name: "Orange-LA County Battle", intensity: 82}
        ],
        history: {stateChampionships: 2, nflAlumni: 6, recentRecord: "10-2"},
        tags: ["rising", "state_contender"]
    },
    {
        id: "ca_san_marcos_mission_hills",
        name: "Mission Hills",
        fullName: "Mission Hills High School",
        mascot: "Grizzlies",
        colors: ["#000080", "#CC0000"],
        city: "San Marcos",
        state: "CA",
        section: "CIF San Diego Section",
        league: "Avocado League",
        division: "1",
        enrollment: 2800,
        schoolType: "public",
        nationalRank: 35,
        overall: 89,
        prestige: 78,
        tradition: 68,
        logoUrl: "https://image.maxpreps.io/school-mascot/6/4/3/643a8f19-47aa-42a2-b5a4-0f52421f80b9.gif",
        rivalries: [
            {schoolId: "ca_vista_vista", name: "North County Rivalry", intensity: 90},
            {schoolId: "ca_oceanside_oceanside", name: "Avocado League Battle", intensity: 85}
        ],
        history: {stateChampionships: 2, nflAlumni: 3, recentRecord: "10-3"},
        tags: ["state_contender"]
    },
    {
        id: "ca_anaheim_servite",
        name: "Servite",
        fullName: "Servite High School",
        mascot: "Friars",
        colors: ["#800000", "#FFD700"],
        city: "Anaheim",
        state: "CA",
        section: "CIF Southern Section",
        league: "Trinity League",
        division: "1",
        enrollment: 950,
        schoolType: "private",
        nationalRank: 36,
        overall: 89,
        prestige: 90,
        tradition: 92,
        logoUrl: "https://image.maxpreps.io/school-mascot/c/0/1/c012507d-edac-46bd-93c2-7661a61b96b2.gif",
        rivalries: [
            {schoolId: "ca_santa_ana_mater_dei", name: "Trinity League Battle", intensity: 92},
            {schoolId: "ca_bellflower_st_john_bosco", name: "Trinity League Battle", intensity: 88}
        ],
        history: {stateChampionships: 3, nflAlumni: 15, recentRecord: "8-5"},
        tags: ["historic", "private"]
    },
    {
        id: "ca_carlsbad_carlsbad",
        name: "Carlsbad",
        fullName: "Carlsbad High School",
        mascot: "Lancers",
        colors: ["#000080", "#FFD700"],
        city: "Carlsbad",
        state: "CA",
        section: "CIF San Diego Section",
        league: "Avocado League",
        division: "1",
        enrollment: 3200,
        schoolType: "public",
        nationalRank: 37,
        overall: 89,
        prestige: 80,
        tradition: 75,
        logoUrl: "https://image.maxpreps.io/school-mascot/4/d/a/4da93598-1256-4435-a5ff-9977bc572ea9.gif",
        rivalries: [
            {schoolId: "ca_carlsbad_la_costa_canyon", name: "Carlsbad City Rivalry", intensity: 98},
            {schoolId: "ca_oceanside_el_camino", name: "Coastal Classic", intensity: 82}
        ],
        history: {stateChampionships: 2, nflAlumni: 4, recentRecord: "9-3"},
        tags: ["state_contender"]
    },
    {
        id: "ca_san_clemente_san_clemente",
        name: "San Clemente",
        fullName: "San Clemente High School",
        mascot: "Tritons",
        colors: ["#4B0082", "#FFD700"],
        city: "San Clemente",
        state: "CA",
        section: "CIF Southern Section",
        league: "South Coast League",
        division: "3",
        enrollment: 3300,
        schoolType: "public",
        nationalRank: 38,
        overall: 88,
        prestige: 78,
        tradition: 72,
        logoUrl: "https://image.maxpreps.io/school-mascot/e/9/2/e920cde1-f829-4482-87c4-916697aa30a1.gif",
        rivalries: [
            {schoolId: "ca_san_juan_capistrano_dana_hills", name: "South OC Rivalry", intensity: 90},
            {schoolId: "ca_mission_viejo_mission_viejo", name: "South County Battle", intensity: 85}
        ],
        history: {stateChampionships: 1, nflAlumni: 3, recentRecord: "10-2"},
        tags: ["rising"]
    },
    {
        id: "ca_carlsbad_la_costa_canyon",
        name: "La Costa Canyon",
        fullName: "La Costa Canyon High School",
        mascot: "Mavericks",
        colors: ["#003366", "#FFD700"],
        city: "Carlsbad",
        state: "CA",
        section: "CIF San Diego Section",
        league: "Avocado League",
        division: "1",
        enrollment: 2600,
        schoolType: "public",
        nationalRank: 39,
        overall: 88,
        prestige: 82,
        tradition: 70,
        logoUrl: "https://image.maxpreps.io/school-mascot/7/8/a/78ad824a-61a0-462b-aa6f-1d5f6fb1bd5f.gif",
        rivalries: [
            {schoolId: "ca_carlsbad_carlsbad", name: "Carlsbad City Rivalry", intensity: 98},
            {schoolId: "ca_san_marcos_mission_hills", name: "Avocado League Battle", intensity: 85}
        ],
        history: {stateChampionships: 1, nflAlumni: 4, recentRecord: "9-3"},
        tags: ["rising"]
    },
    {
        id: "ca_murrieta_murrieta_valley",
        name: "Murrieta Valley",
        fullName: "Murrieta Valley High School",
        mascot: "Nighthawks",
        colors: ["#800020", "#C0C0C0"],
        city: "Murrieta",
        state: "CA",
        section: "CIF Southern Section",
        league: "Southwestern League",
        division: "3",
        enrollment: 3000,
        schoolType: "public",
        nationalRank: 40,
        overall: 88,
        prestige: 75,
        tradition: 65,
        logoUrl: "https://image.maxpreps.io/school-mascot/2/5/4/2547be44-91f7-4130-8c5b-7f96492657a6.gif",
        rivalries: [
            {schoolId: "ca_murrieta_murrieta_mesa", name: "Murrieta City Rivalry", intensity: 95},
            {schoolId: "ca_temecula_chaparral", name: "Southwest Showdown", intensity: 85}
        ],
        history: {stateChampionships: 0, nflAlumni: 2, recentRecord: "10-2"},
        tags: ["rising"]
    },
    {
        id: "ca_pittsburg_pittsburg",
        name: "Pittsburg",
        fullName: "Pittsburg High School",
        mascot: "Pirates",
        colors: ["#4B0082", "#FFD700"],
        city: "Pittsburg",
        state: "CA",
        section: "North Coast Section",
        league: "Bay Valley Athletic League",
        division: "1",
        enrollment: 3200,
        schoolType: "public",
        nationalRank: 41,
        overall: 88,
        prestige: 80,
        tradition: 82,
        logoUrl: "https://image.maxpreps.io/school-mascot/c/e/a/ceae31e6-bcbb-4762-8063-3f569621e5b2.gif",
        rivalries: [
            {schoolId: "ca_concord_de_la_salle", name: "Rivalry Renewed", intensity: 92},
            {schoolId: "ca_antioch_antioch", name: "East County Classic", intensity: 88}
        ],
        history: {stateChampionships: 3, nflAlumni: 8, recentRecord: "10-3"},
        tags: ["historic", "state_contender"]
    },
    {
        id: "ca_stockton_st_marys",
        name: "St. Mary's",
        fullName: "St. Mary's High School",
        mascot: "Rams",
        colors: ["#003366", "#FFD700"],
        city: "Stockton",
        state: "CA",
        section: "Sac-Joaquin Section",
        league: "Tri-City Athletic League",
        division: "2",
        enrollment: 800,
        schoolType: "private",
        nationalRank: 42,
        overall: 87,
        prestige: 78,
        tradition: 80,
        logoUrl: "https://image.maxpreps.io/school-mascot/e/d/b/edb194cb-a04d-44bf-a09f-fc78a93e8c6f.gif",
        rivalries: [
            {schoolId: "ca_stockton_lincoln", name: "Stockton Rivalry", intensity: 90},
            {schoolId: "ca_stockton_stagg", name: "Stockton Classic", intensity: 85}
        ],
        history: {stateChampionships: 2, nflAlumni: 3, recentRecord: "10-2"},
        tags: ["private"]
    },
    {
        id: "ca_el_dorado_hills_oak_ridge",
        name: "Oak Ridge",
        fullName: "Oak Ridge High School",
        mascot: "Trojans",
        colors: ["#000080", "#FFD700"],
        city: "El Dorado Hills",
        state: "CA",
        section: "Sac-Joaquin Section",
        league: "Sierra Foothill League",
        division: "1",
        enrollment: 2400,
        schoolType: "public",
        nationalRank: 43,
        overall: 87,
        prestige: 75,
        tradition: 70,
        logoUrl: "https://image.maxpreps.io/school-mascot/7/4/c/74c1621c-e0cf-4821-b5e1-3c8170c8125a.gif",
        rivalries: [
            {schoolId: "ca_folsom_folsom", name: "Sierra Foothill Showdown", intensity: 90},
            {schoolId: "ca_granite_bay_granite_bay", name: "Placer County Battle", intensity: 82}
        ],
        history: {stateChampionships: 1, nflAlumni: 2, recentRecord: "9-3"},
        tags: ["rising"]
    },
    {
        id: "ca_san_diego_lincoln",
        name: "Lincoln",
        fullName: "Lincoln High School",
        mascot: "Hornets",
        colors: ["#800000", "#FFD700"],
        city: "San Diego",
        state: "CA",
        section: "CIF San Diego Section",
        league: "Eastern League",
        division: "2",
        enrollment: 2200,
        schoolType: "public",
        nationalRank: 44,
        overall: 87,
        prestige: 78,
        tradition: 85,
        logoUrl: "https://image.maxpreps.io/school-mascot/0/7/8/07859ad1-be4e-4969-be8b-28c0871933b0.gif",
        rivalries: [
            {schoolId: "ca_san_diego_morse", name: "Southeast San Diego Rivalry", intensity: 92},
            {schoolId: "ca_san_diego_point_loma", name: "City Battle", intensity: 85}
        ],
        history: {stateChampionships: 2, nflAlumni: 8, recentRecord: "9-3"},
        tags: ["historic", "inner_city"]
    },
    {
        id: "ca_oxnard_pacifica",
        name: "Pacifica",
        fullName: "Pacifica High School",
        mascot: "Tritons",
        colors: ["#4B0082", "#FFD700"],
        city: "Oxnard",
        state: "CA",
        section: "CIF Southern Section",
        league: "Pacific View League",
        division: "4",
        enrollment: 2800,
        schoolType: "public",
        nationalRank: 45,
        overall: 87,
        prestige: 72,
        tradition: 68,
        logoUrl: "https://image.maxpreps.io/school-mascot/7/d/a/7da6a8ac-6b3f-42bf-ba86-3081e7baad00.gif",
        rivalries: [
            {schoolId: "ca_oxnard_oxnard", name: "Oxnard City Rivalry", intensity: 95},
            {schoolId: "ca_oxnard_rio_mesa", name: "Pacific View Showdown", intensity: 88}
        ],
        history: {stateChampionships: 1, nflAlumni: 3, recentRecord: "10-2"},
        tags: ["rising"]
    },
    // === ADDITIONAL POWERHOUSES ===
    {
        id: "tx_duncanville_duncanville",
        name: "Duncanville",
        fullName: "Duncanville High School",
        mascot: "Panthers",
        colors: ["#006400", "#FFFFFF"],
        city: "Duncanville",
        state: "TX",
        section: "UIL",
        division: "6A-I",
        enrollment: 4200,
        schoolType: "public",
        overall: 96,
        prestige: 96,
        tradition: 80,
        rivalries: [
            {schoolId: "tx_desoto_desoto", name: "Best Southwest Championship", intensity: 100, trophy: "Best Southwest Trophy"},
            {schoolId: "tx_cedar_hill_cedar_hill", name: "Dallas Suburbs Showdown", intensity: 88}
        ],
        history: {stateChampionships: 3, nflAlumni: 22, recentRecord: "14-1"},
        tags: ["powerhouse", "recruiting_hotbed"]
    },
    {
        id: "tx_southlake_southlake_carroll",
        name: "Southlake Carroll",
        fullName: "Southlake Carroll High School",
        mascot: "Dragons",
        colors: ["#006400", "#FFD700"],
        city: "Southlake",
        state: "TX",
        section: "UIL",
        division: "6A-I",
        enrollment: 3800,
        schoolType: "public",
        overall: 92,
        prestige: 95,
        tradition: 95,
        rivalries: [
            {schoolId: "tx_keller_keller", name: "Tarrant County Rivalry", intensity: 90},
            {schoolId: "tx_arlington_lamar", name: "Dallas-Fort Worth Classic", intensity: 85}
        ],
        history: {stateChampionships: 8, nflAlumni: 15, recentRecord: "11-3"},
        tags: ["dynasty", "legendary", "state_contender"]
    },
    {
        id: "tx_katy_katy",
        name: "Katy",
        fullName: "Katy High School",
        mascot: "Tigers",
        colors: ["#CC0000", "#FFFFFF"],
        city: "Katy",
        state: "TX",
        section: "UIL",
        division: "6A-II",
        enrollment: 3200,
        schoolType: "public",
        overall: 94,
        prestige: 97,
        tradition: 98,
        rivalries: [
            {schoolId: "tx_katy_tompkins", name: "Katy ISD Rivalry", intensity: 90},
            {schoolId: "tx_katy_cinco_ranch", name: "Katy Classic", intensity: 88}
        ],
        history: {stateChampionships: 9, nflAlumni: 25, recentRecord: "12-2"},
        tags: ["legendary", "dynasty", "state_contender"]
    },
    {
        id: "tx_north_shore_north_shore",
        name: "North Shore",
        fullName: "North Shore Senior High School",
        mascot: "Mustangs",
        colors: ["#800020", "#FFD700"],
        city: "Houston",
        state: "TX",
        section: "UIL",
        division: "6A-I",
        enrollment: 4100,
        schoolType: "public",
        overall: 95,
        prestige: 94,
        tradition: 85,
        rivalries: [
            {schoolId: "tx_channelview_channelview", name: "East Harris County Battle", intensity: 92},
            {schoolId: "tx_houston_atascocita", name: "District Rivalry", intensity: 88}
        ],
        history: {stateChampionships: 4, nflAlumni: 12, recentRecord: "13-1"},
        tags: ["powerhouse", "dynasty"]
    },
    {
        id: "al_hoover_hoover",
        name: "Hoover",
        fullName: "Hoover High School",
        mascot: "Buccaneers",
        colors: ["#CC0000", "#000000"],
        city: "Hoover",
        state: "AL",
        section: "AHSAA",
        division: "7A",
        enrollment: 2800,
        schoolType: "public",
        overall: 93,
        prestige: 92,
        tradition: 90,
        rivalries: [
            {schoolId: "al_alabaster_thompson", name: "Shelby County Showdown", intensity: 100},
            {schoolId: "al_vestavia_hills_vestavia_hills", name: "Over the Mountain Rivalry", intensity: 88}
        ],
        history: {stateChampionships: 12, nflAlumni: 18, recentRecord: "10-3"},
        tags: ["legendary", "dynasty", "mtv_famous"],
        notes: "Featured on MTV's Two-A-Days"
    },
    {
        id: "al_alabaster_thompson",
        name: "Thompson",
        fullName: "Thompson High School",
        mascot: "Warriors",
        colors: ["#000080", "#FFD700"],
        city: "Alabaster",
        state: "AL",
        section: "AHSAA",
        division: "7A",
        enrollment: 2200,
        schoolType: "public",
        overall: 96,
        prestige: 94,
        tradition: 75,
        rivalries: [
            {schoolId: "al_hoover_hoover", name: "Shelby County Showdown", intensity: 100},
            {schoolId: "al_birmingham_mountain_brook", name: "Metro Birmingham Battle", intensity: 82}
        ],
        history: {stateChampionships: 5, nflAlumni: 10, recentRecord: "14-0"},
        tags: ["dynasty", "rising", "state_champion"]
    },
    {
        id: "oh_cleveland_st_ignatius",
        name: "St. Ignatius",
        fullName: "St. Ignatius High School",
        mascot: "Wildcats",
        colors: ["#003366", "#FFD700"],
        city: "Cleveland",
        state: "OH",
        section: "OHSAA",
        division: "I",
        enrollment: 1500,
        schoolType: "private",
        overall: 92,
        prestige: 93,
        tradition: 95,
        rivalries: [
            {schoolId: "oh_lakewood_st_edward", name: "Holy War", intensity: 100, trophy: "Holy War Trophy"},
            {schoolId: "oh_cincinnati_elder", name: "GCL Rivalry", intensity: 88}
        ],
        history: {stateChampionships: 12, nflAlumni: 15, recentRecord: "11-2"},
        tags: ["legendary", "historic", "state_contender"]
    },
    {
        id: "oh_lakewood_st_edward",
        name: "St. Edward",
        fullName: "St. Edward High School",
        mascot: "Eagles",
        colors: ["#006400", "#FFD700"],
        city: "Lakewood",
        state: "OH",
        section: "OHSAA",
        division: "I",
        enrollment: 950,
        schoolType: "private",
        overall: 93,
        prestige: 92,
        tradition: 90,
        rivalries: [
            {schoolId: "oh_cleveland_st_ignatius", name: "Holy War", intensity: 100, trophy: "Holy War Trophy"},
            {schoolId: "oh_cincinnati_moeller", name: "Ohio Catholic Showdown", intensity: 85}
        ],
        history: {stateChampionships: 15, nflAlumni: 12, recentRecord: "12-1"},
        tags: ["powerhouse", "state_contender"]
    },
    {
        id: "ca_long_beach_poly",
        name: "Long Beach Poly",
        fullName: "Long Beach Polytechnic High School",
        mascot: "Jackrabbits",
        colors: ["#006400", "#FFD700"],
        city: "Long Beach",
        state: "CA",
        section: "CIF Southern Section",
        league: "Moore League",
        division: "1",
        enrollment: 4500,
        schoolType: "public",
        overall: 90,
        prestige: 95,
        tradition: 100,
        rivalries: [
            {schoolId: "ca_long_beach_jordan", name: "Long Beach Showdown", intensity: 95},
            {schoolId: "ca_santa_ana_mater_dei", name: "SoCal Classic", intensity: 85}
        ],
        history: {stateChampionships: 8, nflAlumni: 70, recentRecord: "8-4"},
        tags: ["legendary", "nfl_factory", "historic"],
        notes: "Called 'Sports Illustrated High School of the Century' - produced most NFL players of any high school"
    },
    {
        id: "fl_miami_northwestern",
        name: "Northwestern",
        fullName: "Miami Northwestern Senior High School",
        mascot: "Bulls",
        colors: ["#CC0000", "#000000"],
        city: "Miami",
        state: "FL",
        section: "FHSAA",
        division: "2A",
        enrollment: 1800,
        schoolType: "public",
        overall: 91,
        prestige: 90,
        tradition: 92,
        rivalries: [
            {schoolId: "fl_miami_central", name: "Miami Dade Rivalry", intensity: 95},
            {schoolId: "fl_miami_jackson", name: "Inner City Classic", intensity: 90}
        ],
        history: {stateChampionships: 5, nflAlumni: 35, recentRecord: "11-2"},
        tags: ["historic", "nfl_factory", "inner_city"]
    },
    {
        id: "fl_miami_central",
        name: "Miami Central",
        fullName: "Miami Central Senior High School",
        mascot: "Rockets",
        colors: ["#FF6600", "#000000"],
        city: "Miami",
        state: "FL",
        section: "FHSAA",
        division: "2A",
        enrollment: 1600,
        schoolType: "public",
        overall: 92,
        prestige: 88,
        tradition: 85,
        rivalries: [
            {schoolId: "fl_miami_northwestern", name: "Miami Dade Rivalry", intensity: 95},
            {schoolId: "fl_miami_booker_t_washington", name: "Liberty City Battle", intensity: 92}
        ],
        history: {stateChampionships: 6, nflAlumni: 25, recentRecord: "12-1"},
        tags: ["powerhouse", "nfl_factory", "inner_city"]
    },
    {
        id: "la_river_ridge_john_curtis",
        name: "John Curtis",
        fullName: "John Curtis Christian School",
        mascot: "Patriots",
        colors: ["#CC0000", "#000080"],
        city: "River Ridge",
        state: "LA",
        section: "LHSAA",
        division: "Division III",
        enrollment: 750,
        schoolType: "private",
        overall: 93,
        prestige: 93,
        tradition: 100,
        rivalries: [
            {schoolId: "la_new_orleans_newman", name: "Private School Showdown", intensity: 85}
        ],
        history: {stateChampionships: 27, nflAlumni: 15, recentRecord: "13-1"},
        tags: ["legendary", "most_state_titles"],
        notes: "Most state championships in Louisiana history (27)"
    }
];

// =============================================
// HELPER FUNCTIONS
// =============================================

/**
 * Get school by ID
 */
function getSchoolById(schoolId) {
    return SchoolDatabase.find(s => s.id === schoolId);
}

/**
 * Get school by name (partial match)
 */
function getSchoolByName(name) {
    const lowerName = name.toLowerCase();
    return SchoolDatabase.find(s =>
        s.name.toLowerCase().includes(lowerName) ||
        s.fullName.toLowerCase().includes(lowerName)
    );
}

/**
 * Get logo URL for a school
 */
function getSchoolLogo(schoolIdOrName) {
    // First check full database
    const school = getSchoolById(schoolIdOrName) || getSchoolByName(schoolIdOrName);
    if (school && school.logoUrl) {
        return school.logoUrl;
    }

    // Fallback to logos list
    const logoEntry = SchoolLogos.find(l =>
        l.school.toLowerCase() === schoolIdOrName.toLowerCase() ||
        l.school.toLowerCase().includes(schoolIdOrName.toLowerCase())
    );

    return logoEntry ? logoEntry.logoUrl : null;
}

/**
 * Get all schools for a state
 */
function getSchoolsByState(state) {
    return SchoolDatabase.filter(s => s.state === state);
}

/**
 * Get schools by tag
 */
function getSchoolsByTag(tag) {
    return SchoolDatabase.filter(s => s.tags && s.tags.includes(tag));
}

/**
 * Get rival school data
 */
function getRivalSchool(schoolId) {
    const school = getSchoolById(schoolId);
    if (!school || !school.rivalries || school.rivalries.length === 0) {
        return null;
    }

    const primaryRivalry = school.rivalries[0];
    const rivalSchool = getSchoolById(primaryRivalry.schoolId);

    return {
        ...rivalSchool,
        intensity: primaryRivalry.intensity,
        trophyName: primaryRivalry.trophyName
    };
}

/**
 * Get all California schools (most populated in our data)
 */
function getCaliforniaSchools() {
    return SchoolDatabase.filter(s => s.state === 'CA');
}

/**
 * Get powerhouse schools (overall rating 90+)
 */
function getPowerhouseSchools() {
    return SchoolDatabase.filter(s => s.overall >= 90);
}

/**
 * Create a display-ready school object for UI
 */
function getSchoolDisplayData(schoolId) {
    const school = getSchoolById(schoolId);
    if (!school) return null;

    return {
        id: school.id,
        name: school.name,
        fullName: school.fullName,
        mascot: school.mascot,
        displayName: `${school.name} ${school.mascot}`,
        location: `${school.city}, ${school.state}`,
        logoUrl: school.logoUrl,
        colors: school.colors,
        prestige: school.prestige,
        division: school.division,
        league: school.league,
        section: school.section,
        tags: school.tags
    };
}

// =============================================
// RIVALRY INTENSITY EFFECTS
// =============================================

const RivalryEffects = {
    100: {label: "Blood Rivalry", attendance: 1.5, prestige: 5, playerMorale: 10},
    90: {label: "Heated Rivalry", attendance: 1.4, prestige: 4, playerMorale: 8},
    80: {label: "Major Rivalry", attendance: 1.3, prestige: 3, playerMorale: 6},
    70: {label: "Rivalry", attendance: 1.2, prestige: 2, playerMorale: 4},
    60: {label: "Competitive", attendance: 1.1, prestige: 1, playerMorale: 2},
    0: {label: "Standard", attendance: 1.0, prestige: 0, playerMorale: 0}
};

/**
 * Get rivalry effects based on intensity level
 */
function getRivalryEffects(intensity) {
    if (intensity >= 100) return RivalryEffects[100];
    if (intensity >= 90) return RivalryEffects[90];
    if (intensity >= 80) return RivalryEffects[80];
    if (intensity >= 70) return RivalryEffects[70];
    if (intensity >= 60) return RivalryEffects[60];
    return RivalryEffects[0];
}

/**
 * Get all rivalries for a school
 */
function getSchoolRivalries(schoolId) {
    const school = getSchoolById(schoolId);
    if (!school || !school.rivalries) return [];

    return school.rivalries.map(rivalry => {
        const opponent = getSchoolById(rivalry.schoolId);
        return {
            ...rivalry,
            opponent: opponent,
            effects: getRivalryEffects(rivalry.intensity)
        };
    });
}

/**
 * Check if two schools are rivals
 */
function areRivals(schoolId1, schoolId2) {
    const school1 = getSchoolById(schoolId1);
    if (!school1 || !school1.rivalries) return false;

    return school1.rivalries.some(r => r.schoolId === schoolId2);
}

/**
 * Get rivalry details between two schools
 */
function getRivalryDetails(schoolId1, schoolId2) {
    const school1 = getSchoolById(schoolId1);
    if (!school1 || !school1.rivalries) return null;

    const rivalry = school1.rivalries.find(r => r.schoolId === schoolId2);
    if (!rivalry) return null;

    return {
        ...rivalry,
        effects: getRivalryEffects(rivalry.intensity)
    };
}

// =============================================
// EXPORTS
// =============================================

window.SchoolLogos = SchoolLogos;
window.SchoolDatabase = SchoolDatabase;
window.RivalryEffects = RivalryEffects;
window.getSchoolById = getSchoolById;
window.getSchoolByName = getSchoolByName;
window.getSchoolLogo = getSchoolLogo;
window.getSchoolsByState = getSchoolsByState;
window.getSchoolsByTag = getSchoolsByTag;
window.getRivalSchool = getRivalSchool;
window.getCaliforniaSchools = getCaliforniaSchools;
window.getPowerhouseSchools = getPowerhouseSchools;
window.getSchoolDisplayData = getSchoolDisplayData;
window.getRivalryEffects = getRivalryEffects;
window.getSchoolRivalries = getSchoolRivalries;
window.areRivals = areRivals;
window.getRivalryDetails = getRivalryDetails;
