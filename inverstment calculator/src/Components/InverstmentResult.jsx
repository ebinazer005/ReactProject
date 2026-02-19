import {CalculateInvestmentResults,formatter} from '../util/investment';
import "../index.css";
const InvestmentResult = ({initialInvestment,annualInvestment,expectedReturn,duration}) => {

    const result = CalculateInvestmentResults({
        initialInvestment,
        annualInvestment,
        expectedReturn,
        duration,
      });



      console.log(initialInvestment)
      console.log(result);

        return ( <>

        <table id="result">
            <thead>
                <tr>
                    <th>Year</th>
                    <th>Inverstment Value</th>
                    <th>intrest(year)</th>
                    <th>Total Years</th>
                    <th>Invested Capital</th>
                </tr>
            </thead>
        <tbody>
      
    {result.map((Data,index) => (
        <tr key={index}>
                    <td>{Data.year}</td>
                    <td>{formatter.format(Data.valueEndOfYear)}</td>
                    <td>{formatter.format(Data.interest)}</td>
                    <td>{formatter.format(Data.totalInterest)}</td>
                    <td>{formatter.format(Data.investedCapital)}</td>
                </tr>
                ))}
            </tbody>

        </table>

      
        </> 
        );
}
 
export default InvestmentResult;