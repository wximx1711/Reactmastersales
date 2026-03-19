// eslint-disable-next-line
const styles = theme => ({
  root: {
    background: "linear-gradient(180deg, #f5f7fb 0%, #eef2f7 100%)",
    height: "100vh"
  },
  paper: {
    minWidth: 300,
    display: "flex",
    flexDirection: "column",
    width: "350px",
    minHeight: "280px",
    margin: "auto",
    alignItems: "center",
    padding: "20px 30px 30px 30px"
  },
  loginContainer: {
    display: "flex",
    height: "calc(90vh)"
  },
  branding: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "8px"
  },
  logo: {
    width: "42px",
    height: "42px",
    borderRadius: "10px",
    background: "#2f6fed",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
    letterSpacing: "0.5px"
  },
  brandTitle: {
    fontSize: "18px",
    fontWeight: 600,
    color: "#1f2a44"
  },
  brandSubtitle: {
    fontSize: "12px",
    color: "#6b7280"
  },
  errorMessage: {
    width: "90%",
    marginTop: 20
  },
  optionsRow: {
    width: "100%",
    display: "flex",
    alignItems: "center",
    marginTop: "6px"
  },
  wrapper: {
    marginTop: 20,
    position: "relative"
  },
  buttonProgress: {
    color: "black",
    position: "absolute",
    top: "50%",
    left: "40px",
    marginTop: -12,
    marginLeft: -12
  }
});

export default styles;
