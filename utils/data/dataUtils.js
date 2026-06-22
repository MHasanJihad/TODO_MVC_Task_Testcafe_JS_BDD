export function getValuesFromDataTable(dataTable) {
  if (typeof dataTable.raw === "function") {
    return dataTable.raw().flat();
  }
  return dataTable.flat();
}
