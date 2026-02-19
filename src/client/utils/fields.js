// Field extraction utilities for ServiceNow API responses
// Always use sysparm_display_value=all to ensure fields have both display_value and value

export const display = (field) => {
  if (typeof field === 'string') {
    return field;
  }
  return field?.display_value || '';
};

export const value = (field) => {
  if (typeof field === 'string') {
    return field;
  }
  return field?.value || '';
};