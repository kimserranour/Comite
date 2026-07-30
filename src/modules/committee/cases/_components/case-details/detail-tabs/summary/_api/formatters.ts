/** Maps participant role keys to their corresponding styles classes for colored badges */
export const variants: Record<string, string> = {
  firmante: "bg-blue-100 text-blue-800 border-blue-300",
  testigo: "bg-amber-100 text-amber-800 border-amber-300",
  asistente: "bg-gray-100 text-gray-700 border-gray-300",
};

/** Maps participant role keys to their Spanish display labels */
export const labels: Record<string, string> = {
  firmante: "Firmante",
  testigo: "Testigo",
  asistente: "Asistente",
};
