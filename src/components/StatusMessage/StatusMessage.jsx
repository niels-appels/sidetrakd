function StatusMessage({ type = "info", children }) {
  return <p role={type === "error" ? "alert" : "status"}>{children}</p>;
}

export default StatusMessage;
