function extractSignals(user, searchResults) {
  let companyConfirmed = false;
  let jobTitle = "";
  let profileUrls = [];
  let mentionsCount = 0;

  searchResults.forEach(result => {
    const text = (result.title + " " + result.snippet).toLowerCase();

    if (user.company && text.includes(user.company.toLowerCase())) {
      companyConfirmed = true;
    }

    if (result.link.includes("linkedin.com")) {
      profileUrls.push(result.link);
    }

    if (text.includes(user.full_name.toLowerCase())) {
      mentionsCount++;
    }

    // Simple job title guess
    const jobMatch = text.match(/(engineer|manager|director|developer|analyst)/);
    if (jobMatch && !jobTitle) {
      jobTitle = jobMatch[0];
    }
  });

  return {
    company_confirmed: companyConfirmed,
    job_title: jobTitle || "Not Found",
    profile_urls: profileUrls.join(" | "),
    mentions_count: mentionsCount
  };
}

module.exports = { extractSignals };
