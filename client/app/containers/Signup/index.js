/*
 *
 * Signup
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
import signupImage from '../Homepage/assets/20230903_015006.jpg';

class Signup extends React.PureComponent {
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
      signupFormData,
      formErrors,
      isLoading,
      isSubmitting,
      signupChange,
      signUp
    } = this.props;

    if (authenticated) return <Redirect to='/dashboard' />;

    const handleSubmit = event => {
      event.preventDefault();
      signUp();
    };

    const { showPassword } = this.state;

    return (
      <AuthLayout
        image={signupImage}
        title='Create account'
        subtitle='Track your orders and save pieces to your wishlist.'
      >
        {isLoading && <LoadingIndicator />}
        <form onSubmit={handleSubmit} noValidate className='auth__form'>
          <div className='auth__grid'>
            <Input
              type='text'
              error={formErrors['firstName']}
              label='First name'
              name='firstName'
              placeholder='John'
              value={signupFormData.firstName}
              onInputChange={(name, value) => signupChange(name, value)}
            />
            <Input
              type='text'
              error={formErrors['lastName']}
              label='Last name'
              name='lastName'
              placeholder='Doe'
              value={signupFormData.lastName}
              onInputChange={(name, value) => signupChange(name, value)}
            />
          </div>
          <Input
            type='text'
            error={formErrors['email']}
            label='Email'
            name='email'
            placeholder='name@example.com'
            value={signupFormData.email}
            onInputChange={(name, value) => signupChange(name, value)}
          />
          <div className='password-field'>
            <Input
              type={showPassword ? 'text' : 'password'}
              label='Password'
              error={formErrors['password']}
              name='password'
              placeholder='At least 6 characters'
              value={signupFormData.password}
              onInputChange={(name, value) => signupChange(name, value)}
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

          <button
            type='submit'
            className='btn btn--solid btn--block'
            disabled={isSubmitting}
          >
            <span>{isSubmitting ? 'Creating account…' : 'Create account'}</span>
          </button>
        </form>

        <div className='auth__divider'>
          <span>or continue with</span>
        </div>
        <SignupProvider />

        <p className='auth__switch'>
          Already have an account?{' '}
          <Link to='/login' className='underline-link'>
            Sign in
          </Link>
        </p>
      </AuthLayout>
    );
  }
}

const mapStateToProps = state => {
  return {
    authenticated: state.authentication.authenticated,
    signupFormData: state.signup.signupFormData,
    formErrors: state.signup.formErrors,
    isLoading: state.signup.isLoading,
    isSubmitting: state.signup.isSubmitting,
    isSubscribed: state.signup.isSubscribed
  };
};

export default connect(mapStateToProps, actions)(Signup);
