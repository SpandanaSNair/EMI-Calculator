import { useState } from "react";
import "./styles.css";

export default function App() {
  const [loan, setLoan] = useState(500000);
  const [loanText, setLoanText] = useState("500000");
  const [rate, setRate] = useState(9.5);
  const [rateText, setRateText] = useState("9.5");
  const [years, setYears] = useState(5);
  const [yearsText, setYearsText] = useState("5");
  const [monthsExtra, setMonthsExtra] = useState(0);
  const [monthsText, setMonthsText] = useState("0");

  const totalMonths = years * 12 + monthsExtra;
  const effectiveMonths = totalMonths === 0 ? 1 : totalMonths;

  const onText = (
    raw: string,
    setText: (s: string) => void,
    setNum: (n: number) => void
  ) => {
    let cleaned = raw.replace(/[^0-9.]/g, "");
    if (cleaned.length > 1 && cleaned[0] === "0" && cleaned[1] !== ".") {
      cleaned = cleaned.replace(/^0+/, "");
      if (cleaned === "") cleaned = "0";
    }
    setText(cleaned);
    const n = Number(cleaned);
    if (cleaned !== "" && !isNaN(n)) setNum(n);
  };

  const onBlurClamp = (
    setText: (s: string) => void,
    setNum: (n: number) => void,
    min: number,
    max: number,
    current: number
  ) => {
    let n = isNaN(current) ? min : Math.min(max, Math.max(min, current));
    setNum(n);
    setText(String(n));
  };

  const monthlyRate = rate / 12 / 100;
  const emi =
    monthlyRate === 0
      ? loan / effectiveMonths
      : (loan * monthlyRate * Math.pow(1 + monthlyRate, effectiveMonths)) /
        (Math.pow(1 + monthlyRate, effectiveMonths) - 1);

  const totalPayment = emi * effectiveMonths;
  const totalInterest = totalPayment - loan;
  const format = (n: number) => "₹" + Math.round(n).toLocaleString("en-IN");

  return (
    <div className="page">
      <div className="card">
        <div className="header">
          <p>Demo for Credit Samadhaan</p>
          <p></p>
          <h1>EMI Calculator</h1>
        </div>
        <p className="subtitle">
          Plan and Pay your loan smartly • By Spandana S Nair
        </p>

        <label>
          Loan Amount: <b>{format(loan)}</b>
        </label>
        <input
          type="range"
          min="1000"
          max="5000000"
          step="1000"
          value={loan}
          onChange={(e) => {
            setLoan(Number(e.target.value));
            setLoanText(e.target.value);
          }}
        />
        <input
          type="text"
          inputMode="numeric"
          value={loanText}
          onChange={(e) => onText(e.target.value, setLoanText, setLoan)}
          onBlur={() => onBlurClamp(setLoanText, setLoan, 1000, 5000000, loan)}
          placeholder="e.g. 50000"
        />
        <small className="hint">
          * Min ₹1,000 - Max ₹50,00,000 • Covers small ₹5,000 loans to big home
          loans
        </small>

        <label>
          Interest Rate: <b>{rate}% p.a.</b>
        </label>
        <input
          type="range"
          min="1"
          max="24"
          step="0.1"
          value={rate}
          onChange={(e) => {
            setRate(Number(e.target.value));
            setRateText(e.target.value);
          }}
        />
        <input
          type="text"
          inputMode="decimal"
          value={rateText}
          onChange={(e) => onText(e.target.value, setRateText, setRate)}
          onBlur={() => onBlurClamp(setRateText, setRate, 1, 24, rate)}
          placeholder="e.g. 5"
        />
        <small className="hint">* Min 1% - Max 24% p.a.</small>

        <label>
          Tenure:{" "}
          <b>
            {years} Years {monthsExtra} Months = {totalMonths} Months total
          </b>
        </label>
        <div className="tenure-box">
          <label>Years (0 - 30)</label>
          <input
            type="range"
            min="0"
            max="30"
            step="1"
            value={years}
            onChange={(e) => {
              setYears(Number(e.target.value));
              setYearsText(e.target.value);
            }}
          />
          <input
            type="text"
            inputMode="numeric"
            value={yearsText}
            onChange={(e) => onText(e.target.value, setYearsText, setYears)}
            onBlur={() => onBlurClamp(setYearsText, setYears, 0, 30, years)}
          />

          <label>
            Extra Months (0 - 11) - If 12, select a suitable year instead
          </label>
          <input
            type="range"
            min="0"
            max="11"
            step="1"
            value={monthsExtra}
            onChange={(e) => {
              setMonthsExtra(Number(e.target.value));
              setMonthsText(e.target.value);
            }}
          />
          <input
            type="text"
            inputMode="numeric"
            value={monthsText}
            onChange={(e) =>
              onText(e.target.value, setMonthsText, setMonthsExtra)
            }
            onBlur={() =>
              onBlurClamp(setMonthsText, setMonthsExtra, 0, 11, monthsExtra)
            }
          />
        </div>

        <div className="result">
          <div>
            <span>Monthly EMI</span>
            <h2>{loan < 1000 ? "—" : format(emi)}</h2>
          </div>
          <div className="row">
            <span>Total Interest</span>
            <b>{loan < 1000 ? "Enter valid amount" : format(totalInterest)}</b>
          </div>
          <div className="row">
            <span>Total Payment</span>
            <b>{loan < 1000 ? "—" : format(totalPayment)}</b>
          </div>
        </div>

        <button
          className="apply-btn"
          onClick={() =>
            alert(
              `You are applying for ${format(
                loan
              )} loan. Your EMI will be ${format(
                emi
              )} per month. Our team will call you!`
            )
          }
        >
          Apply Now →
        </button>

        <p className="note">
          EMI = P × r × (1+r)^n / [(1+r)^n - 1] • n = Years×12 + Months
        </p>
      </div>
    </div>
  );
}
