import "./styles/badge.css";
import Badge from "./components/Badge";
import BadgeShowcase from "./components/BadgeShowcase";

function App() {
  return (
    <>
      <div className="badge-single-container">
        <Badge color="gray">Warning</Badge>
      </div>
      <div className="badge-single-container">
        <Badge color="green" variant="pill">
          Success
        </Badge>
      </div>
      <div className="badge-single-container">
        <Badge color="red">Error</Badge>
      </div>

      <BadgeShowcase />
    </>
  );
}

export default App;
