import React, { Component } from "react";
import { withStyles } from "material-ui/styles";
import Paper from "material-ui/Paper";
import TextField from "material-ui/TextField";
import { CircularProgress } from "material-ui/Progress";
import Button from "material-ui/Button";
import Checkbox from "material-ui/Checkbox";
import FormControlLabel from "material-ui/Form/FormControlLabel";
import InputAdornment from "material-ui/Input/InputAdornment";
import IconButton from "material-ui/IconButton";
import Visibility from "@material-ui/icons/Visibility";
import VisibilityOff from "@material-ui/icons/VisibilityOff";
import { withRouter } from "react-router";
import { connect } from "react-redux";
import ErrorMessage from "../controls/messages/ErrorMessage";
import { loginUser } from "../../actions/auth";

import styles from "./styles";

class LoginPage extends Component {
  state = {
    data: {
      username: "",
      password: ""
    },
    loading: false,
    errors: {},
    rememberMe: false,
    showPassword: false
  };

  componentDidMount() {
    if (this.props.isLoggedIn) {
      this.props.history.push("/home");
    } else {
      this.props.history.push("/");
    }

    const rememberedUsername = localStorage.getItem("rememberedUsername");
    const rememberMe = localStorage.getItem("rememberMe") === "true";
    if (rememberedUsername) {
      this.setState({
        data: { ...this.state.data, username: rememberedUsername },
        rememberMe
      });
    }
  }

  hasErrors = () =>
    this.state.errors.global && this.state.errors.global.length > 0;

  normalizeErrorMessage = error => {
    if (!error || !error.message) {
      return "Login failed. Please try again.";
    }

    const msg = error.message.toLowerCase();

    if (msg.includes("invalid credentials") || msg.includes("unauthorized")) {
      return "Invalid username or password.";
    }

    if (msg.includes("network") || msg.includes("failed to fetch")) {
      return "Cannot connect to API. Please make sure the server is running.";
    }

    return error.message;
  };

  onSubmit = async e => {
    e.preventDefault();

    const errors = this.validate(this.state.data);
    this.setState({ errors });

    if (Object.keys(errors).length !== 0) {
      return;
    }

    this.setState({ loading: true });

    try {
      const { data, rememberMe } = this.state;
      await this.props.loginUser({ ...data, rememberMe });

      if (rememberMe) {
        localStorage.setItem("rememberedUsername", data.username);
      } else {
        localStorage.removeItem("rememberedUsername");
      }

      this.props.history.push("/");
    } catch (error) {
      this.setState({
        errors: { global: this.normalizeErrorMessage(error) },
        data: { username: "", password: "" },
        loading: false
      });

      if (this.usernameRef) this.usernameRef.focus();
    }
  };

  onChange = e => {
    this.setState({
      data: { ...this.state.data, [e.target.name]: e.target.value }
    });
  };

  toggleRememberMe = e => {
    this.setState({ rememberMe: e.target.checked });
  };

  toggleShowPassword = () => {
    this.setState({ showPassword: !this.state.showPassword });
  };

  validate = data => {
    const errors = {};

    if (!data.username || data.username.length === 0)
      errors.username = "Enter username";

    if (!data.password || data.password.length === 0)
      errors.password = "Enter password";

    return errors;
  };

  render() {
    const { classes } = this.props;
    const { loading, data, errors, rememberMe, showPassword } = this.state;

    return (
      <div className={classes.root}>
        <div className={classes.loginContainer}>
          <Paper className={classes.paper}>
            <form onSubmit={this.onSubmit}>
              <div className={classes.branding}>
                <div className={classes.logo}>EP</div>
                <div>
                  <div className={classes.brandTitle}>Easy POS</div>
                  <div className={classes.brandSubtitle}>
                    Point of Sale System
                  </div>
                </div>
              </div>

              <ErrorMessage
                show={this.hasErrors()}
                className={classes.errorMessage}
                message={errors.global}
              />

              <TextField
                inputRef={input => {
                  this.usernameRef = input;
                }}
                error={!!errors.username}
                name="username"
                value={data.username}
                fullWidth
                label="Username"
                placeholder="Username"
                margin="normal"
                disabled={loading}
                onChange={this.onChange}
              />
              <TextField
                error={!!errors.password}
                name="password"
                value={data.password}
                fullWidth
                label="Password"
                placeholder="Password"
                type={showPassword ? "text" : "password"}
                margin="normal"
                disabled={loading}
                onChange={this.onChange}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label="toggle password visibility"
                        onClick={this.toggleShowPassword}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />

              <div className={classes.optionsRow}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={rememberMe}
                      onChange={this.toggleRememberMe}
                      color="primary"
                      disabled={loading}
                    />
                  }
                  label="Remember me"
                />
              </div>

              <div className={classes.wrapper}>
                <Button
                  type="submit"
                  variant="raised"
                  color="primary"
                  disabled={loading}
                >
                  {loading ? "Signing in..." : "Login"}
                </Button>
                {loading && (
                  <CircularProgress
                    size={24}
                    className={classes.buttonProgress}
                  />
                )}
              </div>
            </form>
          </Paper>
        </div>
      </div>
    );
  }
}

function mapStateToProps(state) {
  const isLoggedIn = state.auth !== undefined ? !!state.auth.tokens : false;

  return {
    isLoggedIn
  };
}

const component = withStyles(styles, { withTheme: true })(LoginPage);

export default withRouter(
  connect(
    mapStateToProps,
    { loginUser }
  )(component)
);
