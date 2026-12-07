function Day1() {
  const name = "Aleyna K Sherin";
  const course = "B.Tech CSE, 4th Year, VJEC Kannur";
  const github = "https://github.com/aleyna6588";
  const skills = ["JavaScript", "React", "TypeScript", "Machine Learning"];

  return (
    <div className="card">
      <h2>Day 1: JSX Basics</h2>
      <h1>{name}</h1>
      <p>{course}</p>

      <h3>Skills</h3>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <a href={github} target="_blank" rel="noreferrer">
        View my GitHub
      </a>
    </div>
  );
}

export default Day1;