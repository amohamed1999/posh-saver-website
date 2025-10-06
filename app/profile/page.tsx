import { getAllCountries, getCountries } from "@/actions/Countries";
import { getCustomers } from "@/actions/Customers";
import CardContainer from "@/components/molecules/Profile/CardContainer";
import ProfileInfoTable from "@/components/molecules/Profile/ProfileInfoTable";

export default async function Page() {
  const userData = await getCustomers({ page_size: 1 });
  const countries = await getAllCountries();

  

  return (
    <div>
      <CardContainer userData={userData} />

      <ProfileInfoTable userData={userData} countries={countries} />
    </div>
  );
}
