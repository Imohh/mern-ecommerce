/*
 *
 * Login
 *
 */

import React from 'react';

import { connect } from 'react-redux';
import { Redirect, Link } from 'react-router-dom';

import actions from '../../actions';

import Input from '../../components/Common/Input';
import LoadingIndicator from '../../components/Common/LoadingIndicator';
import SignupProvider from '../../components/Common/SignupProvider';
import AuthLayout from '../../components/Common/AuthLayout';
import { EyeLine, EyeOffLine } from '../../components/Common/Icon/Line';
import loginImage from '../../images/login1.JPG';

class Login extends React.PureComponent {
  constructor(props) {
    super(props);
    this.state = { showPassword: false };
  }

  handleTogglePassword = () => {
    this.setState(prev => ({ showPassword: !prev.showPassword }));
  };

  render() {
    const {
      authenticated,
      loginFormData,
      loginChange,
      login,
      formErrors,
      isLoading,
      isSubmitting
    } = this.props;

    if (authenticated) return <Redirect to='/dashboard' />;

    const handleSubmit = event => {
      event.preventDefault();
      login();
    };

    const { showPassword } = this.state;

    return (
      <AuthLayout
        image={loginImage}
        title='Sign in'
        subtitle='Access your orders and wishlist.'
      >
        {isLoading && <LoadingIndicator />}
        <form onSubmit={handleSubmit} noValidate className='auth__form'>
          <Input
            type='text'
            error={formErrors['email']}
            label='Email address'
            name='email'
            placeholder='name@example.com'
            value={loginFormData.email}
            onInputChange={(name, value) => loginChange(name, value)}
          />

          <div className='password-field'>
            <Input
              type={showPassword ? 'text' : 'password'}
              error={formErrors['password']}
              label='Password'
              name='password'
              placeholder='Your password'
              value={loginFormData.password}
              onInputChange={(name, value) => loginChange(name, value)}
            />
            <button
              type='button'
              className='password-field__toggle'
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={this.handleTogglePassword}
            >
              {showPassword ? <EyeOffLine size={18} /> : <EyeLine size={18} />}
            </button>
          </div>

          <div className='auth__row'>
            <Link className='underline-link' to='/forgot-password'>
              Forgot password?
            </Link>
          </div>

          <button
            type='submit'
            className='btn btn--solid btn--block'
            disabled={isSubmitting}
          >
            <span>{isSubmitting ? 'Signing in…' : 'Sign in'}</span>
          </button>
        </form>

        <div className='auth__divider'>
          <span>or continue with</span>
        </div>
        <SignupProvider />

        <p className='auth__switch'>
          New to Eminence?{' '}
          <Link to='/register' className='underline-link'>
            Create an account
          </Link>
        </p>
      </AuthLayout>
    );
  }
}

const mapStateToProps = state => {
  return {
    authenticated: state.authentication.authenticated,
    loginFormData: state.login.loginFormData,
    formErrors: state.login.formErrors,
    isLoading: state.login.isLoading,
    isSubmitting: state.login.isSubmitting
  };
};

export default connect(mapStateToProps, actions)(Login);
