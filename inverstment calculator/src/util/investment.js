export function CalculateInvestmentResults({ initialInvestment, annualInvestment, expectedReturn, duration }) {
  const annualData = [];
  let investmentValue = initialInvestment;
  let investedCapital = initialInvestment;
  let cumulativeInterest = 0;

  for (let i = 0; i < duration; i++) {
    const interestEarnedInYear = investmentValue * (expectedReturn / 100);
    cumulativeInterest += interestEarnedInYear;
    investmentValue += interestEarnedInYear + annualInvestment;
    investedCapital += annualInvestment;

    annualData.push({
      year: i + 1,
      investedCapital: investedCapital,
      interest: interestEarnedInYear,
      totalInterest: cumulativeInterest,
      valueEndOfYear: investmentValue,
    });
  }

  return annualData;
}

// Currency Formatter
export const formatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});
