import { useState } from 'react'
import {
  getExecutiveBonusComparisonWithSelectedCompanies,
  getExecutiveSalaryComparisonWithSelectedCompanies,
  getExecutiveStockGrantComparisonWithSelectedCompanies,
  getTotalCompensationPercentile,
} from '../../pages/api/salaryComparison'

export const useComparisonData = () => {
  const [baseSalary, setBaseSalary] = useState<number>(0)
  const [cashBonus, setCashBonus] = useState<number>(0)
  const [stockGrant, setStockGrant] = useState<number>(0)
  const [totalSalary, setTotalSalary] = useState<number>(0)

  const [expectedBase, setExpectedBase] = useState<number>(0)
  const [expectedBonus, setExpectedBonus] = useState<number>(0)
  const [expectedStock, setExpectedStock] = useState<number>(0)
  const [expectedTotal, setExpectedTotal] = useState<number>(0)

  const fetchComparisonData = async (current: any, expected?: any) => {
    const {
      role,
      base_salary,
      cash_bonus,
      stock_grant,
      total_comp,
      compare_companies,
    } = current

    // ---- fetch current and expected salary ----
    const [base, bonus, stock, total] = await Promise.all([
      getExecutiveSalaryComparisonWithSelectedCompanies({
        role,
        totalSalary: base_salary.value,
        selectedCompanies: compare_companies,
      }),
      getExecutiveBonusComparisonWithSelectedCompanies({
        role,
        cashBonus: cash_bonus.value,
        selectedCompanies: compare_companies,
      }),
      getExecutiveStockGrantComparisonWithSelectedCompanies({
        role,
        stockGrant: stock_grant.value,
        selectedCompanies: compare_companies,
      }),
      getTotalCompensationPercentile({
        role,
        total_comp,
        selectedCompanies: compare_companies,
      }),
    ])

    setBaseSalary(base?.data?.Yours ?? base?.Yours ?? 0)
    setCashBonus(bonus?.data?.Yours ?? bonus?.Yours ?? 0)
    setStockGrant(stock?.data?.Yours ?? stock?.Yours ?? 0)
    setTotalSalary(total?.data?.Yours ?? total?.Yours ?? 0)

    // ---- fetch expected salary (only if available) ----
    if (expected) {
      const {
        base_salary,
        cash_bonus,
        stock_grant,
        total_comp,
        compare_companies,
      } = expected
console.log("--expected-",expected)
      const [expBase, expBonus, expStock, expTotal] = await Promise.all([
        getExecutiveSalaryComparisonWithSelectedCompanies({
          role,
          totalSalary: base_salary.value,
          selectedCompanies: compare_companies,
        }),
        getExecutiveBonusComparisonWithSelectedCompanies({
          role,
          cashBonus: cash_bonus.value,
          selectedCompanies: compare_companies,
        }),
        getExecutiveStockGrantComparisonWithSelectedCompanies({
          role,
          stockGrant: stock_grant.value,
          selectedCompanies: compare_companies,
        }),
        getTotalCompensationPercentile({
          role,
          total_comp,
          selectedCompanies: compare_companies,
        }),
      ])
console.log("--expectedB--",expBase)
      setExpectedBase(expBase?.data?.Yours ?? expBase?.Yours ?? 0)
      setExpectedBonus(expBonus?.data?.Yours ?? expBonus?.Yours ?? 0)
      setExpectedStock(expStock?.data?.Yours ?? expStock?.Yours ?? 0)
      setExpectedTotal(expTotal?.data?.Yours ?? expTotal?.Yours ?? 0)
    }
  }

  return {
    baseSalary,
    cashBonus,
    stockGrant,
    totalSalary,
    expectedBase,
    expectedBonus,
    expectedStock,
    expectedTotal,
    fetchComparisonData,
  }
}
