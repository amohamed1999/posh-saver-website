import { Customer } from "@/actions/Customers/types";
import { PaginatedResponse } from "@/actions/general";

export interface CardContainerProps {
  userData: PaginatedResponse<Customer>;
}
