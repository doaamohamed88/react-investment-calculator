import React, { useState } from "react";
import UserInput from "./UserInput";
import Result from "./Result";
import { calculateInvestmentResults } from "../util/investment";

export default function InvestmentScreen() {
  const [data, setdata] = useState({
    INTIALINVESTMENT: "",
    ANNUALINVESTMENT: "",
    EXPECTEDRETTURN: "",
    DURATON: "",
  });
  const handleChange = (e) => {
    const { name, value } = e.target;
    setdata((prev) => ({
      ...prev,
      [name]: value === "" ? "" : +value,
    }));
  };
  const annualData = calculateInvestmentResults(data);
  return (
    <>
      <header id="header">
        <img src="investment-calculator-logo.png"></img>
        <h1>React Investment Calculator</h1>
      </header>
      <section id="user-input">
        <div className="input-group ">
          <UserInput
            onChange={handleChange}
            text={"INTIAL INVESTMENT"}
            value={data.INTIALINVESTMENT}
            name="INTIALINVESTMENT"
          />
          <UserInput
            onChange={handleChange}
            text={"ANNUAL INVESTMENT"}
            value={data.ANNUALINVESTMENT}
            name="ANNUALINVESTMENT"
          />
          <UserInput
            onChange={handleChange}
            text={"EXPECTED RETTURN "}
            value={data.EXPECTEDRETTURN}
            name="EXPECTEDRETTURN"
          />
          <UserInput
            onChange={handleChange}
            text={"DURATON "}
            value={data.DURATON}
            name="DURATON"
          />
        </div>
      </section>
      <Result data={annualData} />
    </>
  );
}
