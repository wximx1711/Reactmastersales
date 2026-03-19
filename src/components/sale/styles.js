// eslint-disable-next-line
const styles = theme => ({
  root: {
    padding: 10
  },
  flexContainer: {
    display: "flex",
    flexWrap: "wrap",
    width: "100%",
    height: "auto",
    minHeight: "100%",
    gap: "16px"
  },
  pos: {
    width: "420px",
    margin: "10px",
    minHeight: "500px",
    background: "#ffffff",
    border: "1px solid #e6e8ef",
    borderRadius: "8px",
    padding: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)"
  },
  posContent: {
    minHeight: "100%",
    margin: "0 auto -130px;"
  },
  items: {
    flex: 1,
    margin: "20px",
    minWidth: "300px",
    background: "#ffffff",
    border: "1px solid #e6e8ef",
    borderRadius: "8px",
    padding: "12px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.04)"
  }
});

export default styles;
