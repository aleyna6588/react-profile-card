function ProfileCard({ name, image, bio = "No bio yet", role }) {
  return (
    <div className="card">
      <img
        src={image}
        alt={name}
        width="100"
        height="100"
        style={{ borderRadius: "50%", objectFit: "cover" }}
      />
      <h2>{name}</h2>
      {role && <h3>{role}</h3>}
      <p>{bio}</p>
    </div>
  );
}

export default ProfileCard;