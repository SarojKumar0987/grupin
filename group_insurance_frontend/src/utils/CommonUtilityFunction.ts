export function getRoleTitle(): string {
  try {
    const details = JSON.parse(localStorage.getItem('user_profile') || '{}');

    // If user role exists, it's a User
    if (details?.role !== undefined) {
      switch (details?.role) {
        case 'super_admin':
          return 'super_admin';
        case 'org_admin':
          return 'org_admin';
        case 'employee':
          return 'employee';
        case 'support':
          return 'support';
        default:
          return 'Unknown User Role';
      }
    }

    return 'Unknown Role';
  } catch {
    return 'Unknown Role';
  }
};

export function getUserId(): number | null {
  try {
    const details = JSON.parse(localStorage.getItem("user_profile") || "{}");
    return details?.id ?? null;
  } catch {
    return null;
  }
};

export const formatDate = (isoDate: string): string => {
    const date = new Date(isoDate);
    const day = String(date.getUTCDate()).padStart(2, "0");
    const month = String(date.getUTCMonth() + 1).padStart(2, "0"); // Months are 0-indexed
    const year = date.getUTCFullYear();
    return `${day}-${month}-${year}`;
  };