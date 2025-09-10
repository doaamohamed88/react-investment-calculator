import React from "react";
import { formatter } from "../util/investment";

export default function Result({ data }) {
  if (!data || data.length === 0) {
    return <p>No data to display yet. Please enter your values.</p>;
  }

  const initialInvestment = data[0].valueEndOfYear - data[0].interest - data[0].annualInvestment;

  return (
    <table id="result">
      <thead>
        <tr>
          <th>Year</th>
          <th>Investment Value</th>
          <th>Interest (Year)</th>
          <th>Total Interest</th>
          <th>Invested Capital</th>
        </tr>
      </thead>
      <tbody>
        {data.map((cell) => {
          const investedCapital = initialInvestment + cell.annualInvestment * cell.year;
          const totalInterest = cell.valueEndOfYear - investedCapital;

          return (
            <tr key={cell.year}>
              <td>{cell.year}</td>
              <td>{formatter.format(cell.valueEndOfYear)}</td>
              <td>{formatter.format(cell.interest)}</td>
              <td>{formatter.format(totalInterest)}</td>
              <td>{formatter.format(investedCapital)}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
