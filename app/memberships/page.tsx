import MembershipCard from "@/components/molecules/Memberships/MembershipCard";
export default function page() {
  return (
    <div>
      <MembershipCard
        title="BLACK"
        description="Nothing Compares, Black delivers unmatched savings across luxury and lifestyle. Enjoy the greatest savings on luxury jewellery, watches, cars, and real estate — plus indulgent access to fine dining, fast food, and essential shops."
        backgroundImage="/assets/images/black.png"
        price={10000}
      />
    </div>
  );
}
