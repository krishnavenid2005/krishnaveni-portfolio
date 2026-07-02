import educationBg from "../assets/education-bg.png";
function Education() {
  const education = [
    {
      icon: "🎓",
      title: "B.Tech Information Technology",
      institute: "KSR Institute of Engineering and Technology, Tiruchengode",
      year: "2022 - 2026",
      score: "CGPA: 8.23 (Till 7th Semester)",
    },
    {
      icon: "🏫",
      title: "Higher Secondary School",
      institute: "Reliance Matric Higher Secondary School, Idappadi",
      year: "2021 - 2022",
      score: "Percentage: 63%",
    },
    {
      icon: "📚",
      title: "Secondary School",
      institute: "Reliance Matric Higher Secondary School, Idappadi",
      year: "2019 - 2020",
      score: "Percentage: 83.4%",
    },
  ];

  return (
    <section
      id="education"
      className="education"
      style={{
        backgroundImage: `
      linear-gradient(
rgba(2,8,23,0.88),
rgba(2,8,23,0.92)
      ),
      url(${educationBg})
    `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <h2>Education</h2>

      <div className="education-grid">
        {education.map((item, index) => (
          <div className="education-card" key={index}>
            <h3>
              {item.icon} {item.title}
            </h3>

            <p>{item.institute}</p>

            <span>{item.year}</span>

            <h4>{item.score}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Education;
