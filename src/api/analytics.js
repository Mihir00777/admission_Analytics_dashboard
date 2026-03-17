import axios from "axios";

const programs = [
  "Computer Science",
  "Business Admin",
  "Mechanical Eng.",
  "Biotechnology",
  "Architecture",
  "Data Science",
  "Law",
  "Medicine",
];

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateTrendData() {
  const trends = [];
  const today = new Date();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    trends.push({
      date: d.toISOString().split("T")[0],
      applications: randomBetween(20, 120),
    });
  }
  return trends;
}

function generateProgramData() {
  return programs.map((program) => ({
    program,
    applications: randomBetween(150, 1200),
  }));
}

export async function fetchAdmiAnalytics() {
  try {
    
    // await axios.get("/api/v1/analytics/admissions").catch(() => {
    //   // currently no need this -- use for add backend api link 
    // });

    await new Promise((resolve) => setTimeout(resolve, 800));

    const programData = generateProgramData();
    const totalApplicantsData = programData.reduce((s, p) => s + p.applications, 0);
    const verifiedApplicantsData = Math.floor(totalApplicantsData * randomBetween(55, 75) / 100);
    const rejectedApplicantsData = Math.floor(totalApplicantsData * randomBetween(10, 20) / 100);

    return {
      summary: {
        totalApplicantsData,
        verifiedApplicantsData,
        rejectedApplicantsData,
        pendingApplicants: totalApplicantsData - verifiedApplicantsData - rejectedApplicantsData,
      },
      programData,
      trendData: generateTrendData(),
      lastUpdated: new Date().toISOString(),
    };

  } catch (error) {
    throw error;
  }
}


