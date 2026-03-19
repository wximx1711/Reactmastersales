import React from "react";
import { withStyles } from "material-ui/styles";
import CustomTableCell from "../controls/CustomTableCell";
import classNames from "classnames";

const styles = () => ({
  footerTableCell: {
    fontSize: "13px",
    // padding: "5px",
    fontWeight: "bold",
    color: "black",
    borderBottom: "none"
  }
});

const FooterTableCell = ({ classes, className, children, ...rest }) => (
  <CustomTableCell
    className={classNames(classes.footerTableCell, className)}
    {...rest}
  >
    {children !== undefined ? children : null}
  </CustomTableCell>
);

export default withStyles(styles)(FooterTableCell);
