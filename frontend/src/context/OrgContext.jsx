/* import { createContext, useState, useEffect, useContext } from "react";
import { getOrganizations } from "../services/api";
import { AuthContext } from "./AuthContext";

export const OrgContext = createContext();

export const OrgProvider = ({ children }) => {
  const { token } = useContext(AuthContext);

  const [orgs, setOrgs] = useState([]);
  const [currentOrg, setCurrentOrg] = useState(null);

  useEffect(() => {
    if (token) {
      fetchOrgs();
    }
  }, [token]);

  const fetchOrgs = async () => {
    try {
      const data = await getOrganizations(token);
      setOrgs(data);
      if (data.length > 0) setCurrentOrg(data[0]);
    } catch (err) {
      console.error("Failed to fetch organizations", err);
    }
  };

  return (
    <OrgContext.Provider value={{ orgs, currentOrg, setCurrentOrg }}>
      {children}
    </OrgContext.Provider>
  );
}; */
