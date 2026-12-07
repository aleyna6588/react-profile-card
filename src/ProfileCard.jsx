function ProfileCard({ name, course, skills, github }) {
  return (
    <div className="card">
      <h1>{name}</h1>
      <p>{course}</p>

      <h3>Skills</h3>
      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>

      <a href={github} target="_blank" rel="noreferrer">
        View GitHub
      </a>
    </div>
  );
}

export default ProfileCard;