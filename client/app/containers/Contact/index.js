/*
 *
 * Contact
 *
 */

import React from 'react';

import { connect } from 'react-redux';
import { Link } from 'react-router-dom';

import actions from '../../actions';

import Input from '../../components/Common/Input';
import {
  WhatsappLine,
  InstagramLine,
  FacebookLine
} from '../../components/Common/Icon/Line';

const CHANNELS = [
  {
    label: 'WhatsApp',
    value: '+44 7759 962526',
    href: 'https://wa.me/447759962526',
    Icon: WhatsappLine
  },
  {
    label: 'Instagram',
    value: '@eminencebygtx',
    href: 'https://instagram.com/eminencebygtx',
    Icon: InstagramLine
  },
  {
    label: 'Facebook',
    value: 'facebook.com/eminence',
    href: 'https://facebook.com/eminence',
    Icon: FacebookLine
  }
];

class Contact extends React.PureComponent {
  render() {
    const { contactFormData, contactFormChange, contactUs, formErrors } =
      this.props;

    const handleSubmit = event => {
      event.preventDefault();
      contactUs();
    };

    return (
      <div className='info-page'>
        <section className='info-section contact-layout'>
          <div className='contact-layout__details'>
            <h1 className='info-title'>Contact us</h1>
            <p className='info-lead'>
              Questions about an order, sizing or a custom piece? Send us a
              message and we will get back to you, or reach us directly.
            </p>

            <ul className='contact-channels'>
              {CHANNELS.map(({ label, value, href, Icon }) => (
                <li key={label}>
                  <a href={href} target='_blank' rel='noreferrer noopener'>
                    <Icon size={20} />
                    <span className='contact-channels__label'>{label}</span>
                    <span className='contact-channels__value'>{value}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className='contact-help'>
              <h2 className='info-heading'>Custom orders</h2>
              <p>
                Tell us the style, colour and occasion, and include your
                measurements if you have them. WhatsApp is the quickest way to
                share photos and fabric ideas.
              </p>
            </div>

            <p className='contact-more'>
              You might also find your answer in our{' '}
              <Link to='/faq'>FAQs</Link>, <Link to='/shipping'>shipping</Link>{' '}
              or <Link to='/return'>returns</Link> information.
            </p>
          </div>

          <form className='contact-form' onSubmit={handleSubmit} noValidate>
            <h2 className='info-heading'>Send a message</h2>
            <div className='contact-form__row'>
              <Input
                type='text'
                error={formErrors['name']}
                label='Name'
                name='name'
                placeholder='Your full name'
                value={contactFormData.name}
                onInputChange={(name, value) => contactFormChange(name, value)}
              />
              <Input
                type='text'
                error={formErrors['email']}
                label='Email'
                name='email'
                placeholder='name@example.com'
                value={contactFormData.email}
                onInputChange={(name, value) => contactFormChange(name, value)}
              />
            </div>
            <Input
              type='textarea'
              error={formErrors['message']}
              label='Message'
              name='message'
              placeholder='How can we help?'
              value={contactFormData.message}
              onInputChange={(name, value) => contactFormChange(name, value)}
            />
            <button type='submit' className='btn btn--solid'>
              <span>Send message</span>
            </button>
          </form>
        </section>
      </div>
    );
  }
}

const mapStateToProps = state => {
  return {
    contactFormData: state.contact.contactFormData,
    formErrors: state.contact.formErrors
  };
};

export default connect(mapStateToProps, actions)(Contact);
