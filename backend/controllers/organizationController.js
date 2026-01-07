import prisma from "../config/prisma.js";

// Create new organization
export const createOrganization = async (req, res) => {
  try {
    const { name } = req.body;
    const org = await prisma.organization.create({
      data: {
        name,
        users: {
          create: { userId: req.user.id, role: "admin" }
        }
      },
    });
    res.json(org);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get organizations of current user
export const getOrganizations = async (req, res) => {
  try {
    const orgs = await prisma.organizationUser.findMany({
      where: { userId: req.user.id },
      include: { organization: true, user: true }
    });
    res.json(orgs.map(o => o.organization));
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Invite user to organization
export const addUserToOrg = async (req, res) => {
  try {
    const { email, role } = req.body;
    const orgId = Number(req.params.id);

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(404).json({ error: "User not found" });

    const orgUser = await prisma.organizationUser.create({
      data: {
        organizationId: orgId,
        userId: user.id,
        role,
      }
    });

    res.json(orgUser);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
