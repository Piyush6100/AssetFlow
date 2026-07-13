import { useQuery } from '@tanstack/react-query';
import { departmentService } from '../services/departmentService';
import { employeeService } from '../services/employeeService';

export const useDepartments = () => {
  const query = useQuery({
    queryKey: ['departments'],
    queryFn: () => departmentService.getDepartments(),
  });

  return {
    departments: query.data || [],
    isLoading: query.isLoading,
  };
};

export const useEmployees = () => {
  const query = useQuery({
    queryKey: ['employees'],
    queryFn: () => employeeService.getEmployees(),
  });

  return {
    employees: query.data || [],
    isLoading: query.isLoading,
  };
};
