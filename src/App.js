import React from "react";
import "./App.css";
import ProfileCard from "./Components/ProfileCard";
import CounterApp from "./Components/CounterApp";
import TemperatureConverter from "./extraComponents/TemperatureConverter";
import UserInfo from "./extraComponents/UserInfo";

function App() {
  return (
    <div className="App">
      <ProfileCard name="Ali" age={21} profession="Student" />
      <CounterApp />
      <TemperatureConverter />
      <UserInfo name="Hina" email="hina@example.com" country="Pakistan" />
    </div>
  );
}

export default App;
