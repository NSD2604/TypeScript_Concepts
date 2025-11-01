type appPermission = {
  permission: string[];
};

type role = 'admin' | 'user' | 'editor';

type userType = {
  utype: role;
};

type AdminPro = appPermission & userType;

// ✅ function to create AdminPro
function createAdminPro(permissions: string[], role: role): AdminPro {
  return {
    permission: permissions,
    utype: role,
  };
}

// Example usage:
const admin = createAdminPro(["create", "delete", "update"], "admin");
console.log(admin);
const admin = createAdminPro(["create", "delete", "update"], "adm");