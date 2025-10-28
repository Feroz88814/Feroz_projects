import { useState } from 'react'
import {
  getExecutiveBonusComparisonWithSelectedCompanies,
  getExecutiveSalaryComparisonWithSelectedCompanies,
  getExecutiveStockGrantComparisonWithSelectedCompanies,
  getTotalCompensationPercentile,
} from '../pages/api/salaryComparison'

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
    try {
      // Validate current data
      if (!current) {
        console.error('Current data is undefined')
        return
      }

      const {
        role,
        base_salary,
        cash_bonus,
        stock_grant,
        total_comp,
        compare_companies,
      } = current

      // Validate required fields
      if (!role || !base_salary) {
        console.error('Missing required fields in current data:', {
          role,
          base_salary,
        })
        return
      }

      // Safely access values with fallbacks
      const baseSalaryValue = base_salary?.value || base_salary || 0
      const cashBonusValue = cash_bonus?.value || cash_bonus || 0
      const stockGrantValue = stock_grant?.value || stock_grant || 0
      const totalCompValue = total_comp?.value || total_comp || 0
      const selectedCompanies = compare_companies || []

      console.log('Fetching comparison data with:', {
        role,
        baseSalaryValue,
        cashBonusValue,
        stockGrantValue,
        totalCompValue,
        selectedCompanies,
      })

      // ---- fetch current and expected salary ----
      const [base, bonus, stock, total] = await Promise.all([
        getExecutiveSalaryComparisonWithSelectedCompanies({
          role,
          totalSalary: baseSalaryValue,
          selectedCompanies: selectedCompanies,
        }),
        getExecutiveBonusComparisonWithSelectedCompanies({
          role,
          cashBonus: cashBonusValue,
          selectedCompanies: selectedCompanies,
        }),
        getExecutiveStockGrantComparisonWithSelectedCompanies({
          role,
          stockGrant: stockGrantValue,
          selectedCompanies: selectedCompanies,
        }),
        getTotalCompensationPercentile({
          role,
          total_comp: totalCompValue,
          selectedCompanies: selectedCompanies,
        }),
      ])

      setBaseSalary(base?.data?.Yours ?? base?.Yours ?? 0)
      setCashBonus(bonus?.data?.Yours ?? bonus?.Yours ?? 0)
      setStockGrant(stock?.data?.Yours ?? stock?.Yours ?? 0)
      setTotalSalary(total?.data?.Yours ?? total?.Yours ?? 0)

      // ---- fetch expected salary (only if available) ----
      if (expected) {
        // Validate expected data
        if (!expected.role || !expected.base_salary) {
          console.error('Missing required fields in expected data')
          return
        }

        const {
          role: expectedRole,
          base_salary: expectedBaseSalary,
          cash_bonus: expectedCashBonus,
          stock_grant: expectedStockGrant,
          total_comp: expectedTotalComp,
          compare_companies: expectedCompanies,
        } = expected

        console.log('--expected-', expected)

        // Safely access expected values with fallbacks
        const expectedBaseSalaryValue =
          expectedBaseSalary?.value || expectedBaseSalary || 0
        const expectedCashBonusValue =
          expectedCashBonus?.value || expectedCashBonus || 0
        const expectedStockGrantValue =
          expectedStockGrant?.value || expectedStockGrant || 0
        const expectedTotalCompValue =
          expectedTotalComp?.value || expectedTotalComp || 0
        const expectedSelectedCompanies = expectedCompanies || []

        const [expBase, expBonus, expStock, expTotal] = await Promise.all([
          getExecutiveSalaryComparisonWithSelectedCompanies({
            role: expectedRole,
            totalSalary: expectedBaseSalaryValue,
            selectedCompanies: expectedSelectedCompanies,
          }),
          getExecutiveBonusComparisonWithSelectedCompanies({
            role: expectedRole,
            cashBonus: expectedCashBonusValue,
            selectedCompanies: expectedSelectedCompanies,
          }),
          getExecutiveStockGrantComparisonWithSelectedCompanies({
            role: expectedRole,
            stockGrant: expectedStockGrantValue,
            selectedCompanies: expectedSelectedCompanies,
          }),
          getTotalCompensationPercentile({
            role: expectedRole,
            total_comp: expectedTotalCompValue,
            selectedCompanies: expectedSelectedCompanies,
          }),
        ])

        console.log('--expectedB--', expBase)

        setExpectedBase(expBase?.data?.Yours ?? expBase?.Yours ?? 0)
        setExpectedBonus(expBonus?.data?.Yours ?? expBonus?.Yours ?? 0)
        setExpectedStock(expStock?.data?.Yours ?? expStock?.Yours ?? 0)
        setExpectedTotal(expTotal?.data?.Yours ?? expTotal?.Yours ?? 0)
      }
    } catch (error) {
      console.error('Error in fetchComparisonData:', error)
      // Reset states on error
      setBaseSalary(0)
      setCashBonus(0)
      setStockGrant(0)
      setTotalSalary(0)
      setExpectedBase(0)
      setExpectedBonus(0)
      setExpectedStock(0)
      setExpectedTotal(0)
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
