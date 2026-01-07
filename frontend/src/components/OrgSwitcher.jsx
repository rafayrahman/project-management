import { useContext } from "react";
import { OrgContext } from "../context/OrgContext";

const OrgSwitcher = () => {
  const { orgs, currentOrg, setCurrentOrg } = useContext(OrgContext);

  return (
    <select
      value={currentOrg?.id || ""}
      onChange={(e) => setCurrentOrg(orgs.find(o => o.id === Number(e.target.value)))}
      className="p-2 border rounded"
    >
      {orgs.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
    </select>
  );
};

export default OrgSwitcher;
