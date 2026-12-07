import "./App.css";
import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div>
      <ProfileCard
        name="Aleyna K Sherin"
        image="https://i.pinimg.com/236x/f6/fc/f8/f6fcf8ad8b52516bf85d34c995347e02.jpg"
        bio="CSE student interested in AI, machine learning and React."
      />

      <ProfileCard
        name="Annie k sherin"
        image="https://i.pinimg.com/736x/a4/ea/5f/a4ea5ff66d842122748084aeda8c672b.jpg"
        bio="Frontend learner who loves clean UI."
      />

      <ProfileCard
        name="Your Friend"
        image="https://i.pinimg.com/736x/8d/4a/01/8d4a017f29027c0561518efa34cde27e.jpg"
        bio="life is chill."
      />

    </div>
  );
}

export default App;