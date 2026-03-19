import React from "react";
import { withStyles } from "material-ui/styles";
import FooterTableCell from "./FooterTableCell";
import FooterTableRow from "./FooterTableRow";

const styles = () => ({
  root: {
    backgroundColor: "#f3f4ff"
  },
  label: {
    fontWeight: 700,
    color: "#1f2a44"
  },
  amount: {
    fontSize: "1.2rem",
    fontWeight: 700,
    color: "#2e7d32"
  }
});

const TotalBillRow = ({ classes, netTotal }) => (
  <FooterTableRow className={classes.root}>
    <FooterTableCell numeric style={{ width: "150px" }} />
    <FooterTableCell numeric />
    <FooterTableCell />
    <FooterTableCell className={classes.label} style={{ paddingLeft: "15px" }}>
      Net bill amount
    </FooterTableCell>
    <FooterTableCell className={classes.amount} numeric>
      {netTotal}
    </FooterTableCell>
  </FooterTableRow>
);

export default withStyles(styles)(TotalBillRow);
