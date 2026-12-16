import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/utils/queryKeys";
import { fetchCompanies, fetchCompanyDetails } from "../api/companies";
import type { AdminCompaniesFilters } from "../types/companies";

export const useAdminCompanies = (filters: AdminCompaniesFilters) =>
  useQuery({
    queryKey: queryKeys.adminCompanies(filters),
    queryFn: () => fetchCompanies(filters),
    staleTime: 60 * 1000,
  });

export const useAdminCompanyDetails = (id: string | null) =>
  useQuery({
    queryKey: queryKeys.adminCompany(id),
    queryFn: () => fetchCompanyDetails(id!),
    enabled: Boolean(id),
    staleTime: 60 * 1000,
  });
