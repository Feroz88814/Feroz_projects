// src/utils/salaryHelpers.ts

export const extractDesignation = (role: string): string => {
  if (!role) return ''
  const match = role.match(/\((.*?)\)/)
  return match ? match[1] : role
}

export const prepareComparisonPayload = (salaryData: any) => {
  return {
    role: extractDesignation(salaryData?.role),
    totalSalary: salaryData?.totalSalary || 0,
    selectedCompanies: salaryData?.selectedCompanies || [],
  }
}
