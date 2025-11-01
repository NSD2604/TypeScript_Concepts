// ✅ function to create AdminPro
function createAdminPro(permissions, role) {
  return {
    permission: permissions,
    utype: role,
  };
}
// Example usage:
var admin = createAdminPro(["create", "delete", "update"], "admin");
console.log(admin);
var admin = createAdminPro(["create", "delete", "update"], "adm");
