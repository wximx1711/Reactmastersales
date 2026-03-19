import React, { Component, Fragment } from "react";
import { connect } from "react-redux";
import { withStyles } from "material-ui/styles";
import AccountCircle from "material-ui-icons/AccountCircle";
import Menu, { MenuItem } from "material-ui/Menu";
import IconButton from "material-ui/IconButton";
import Avatar from "material-ui/Avatar";
import Button from "material-ui/Button";
import { logout } from "../../../actions/auth";

// eslint-disable-next-line
const styles = theme => ({
  menuLeft: {
    float: "right"
  },
  userBox: {
    float: "right",
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },
  avatar: {
    width: "30px",
    height: "30px",
    fontSize: "0.85rem",
    background: "#2f6fed"
  },
  username: {
    fontSize: "0.9rem"
  },
  menuItem: {
    fontSize: "13.5px",
    padding: "5px 20px 5px 20px"
  }
});

class Menus extends Component {
  state = { anchorEl: null };

  handleMenu = event => {
    this.setState({ anchorEl: event.currentTarget });
  };

  handleClose = () => {
    this.setState({ anchorEl: null });
  };

  logout = () => {
    this.handleClose();
    this.props.logout();
  };

  myProfile = () => {
    //
  };

  render() {
    const { anchorEl } = this.state;
    const { classes, username } = this.props;
    const open = Boolean(anchorEl);
    const initial = username ? username[0].toUpperCase() : "?";

    return (
      <Fragment>
        <div className={classes.userBox}>
          <Avatar className={classes.avatar}>{initial}</Avatar>
          <span className={classes.username}>{username || "User"}</span>
          <Button color="inherit" onClick={this.logout}>
            Logout
          </Button>
          <IconButton
            aria-owns={open ? "menu-appbar" : null}
            aria-haspopup="true"
            onClick={this.handleMenu}
            color="inherit"
          >
            <AccountCircle />
          </IconButton>
        </div>
        <Menu
          id="menu-appbar"
          anchorEl={anchorEl}
          anchorOrigin={{
            vertical: "top",
            horizontal: "right"
          }}
          transformOrigin={{
            vertical: "top",
            horizontal: "right"
          }}
          open={open}
          onClose={this.handleClose}
        >
          <MenuItem className={classes.menuItem} onClick={this.myProfile}>
            My Profile
          </MenuItem>
          <MenuItem className={classes.menuItem} onClick={this.logout}>
            Logout
          </MenuItem>
        </Menu>
      </Fragment>
    );
  }
}

function mapStateToProps(state) {
  const username =
    state.auth && state.auth.tokens ? state.auth.tokens.username : "";
  return { username };
}

export default connect(mapStateToProps, { logout })(
  withStyles(styles, { withTheme: true })(Menus)
);
