/**
 * Public demo accounts published on https://www.saucedemo.com (not real credentials).
 */
export const PASSWORD = 'secret_sauce';

export const users = {
  standard: { username: 'standard_user', password: PASSWORD },
  lockedOut: { username: 'locked_out_user', password: PASSWORD },
} as const;

/** Data for the negative login tests: input and the error Sauce Demo should show. */
export const invalidLogins = [
  {
    id: 'LOGIN_002',
    scenario: 'locked-out user is blocked',
    username: users.lockedOut.username,
    password: PASSWORD,
    error: 'Epic sadface: Sorry, this user has been locked out.',
  },
  {
    id: 'LOGIN_003',
    scenario: 'wrong password is rejected',
    username: users.standard.username,
    password: 'wrong_password',
    error: 'Epic sadface: Username and password do not match any user in this service',
  },
  {
    id: 'LOGIN_004',
    scenario: 'empty username is rejected',
    username: '',
    password: PASSWORD,
    error: 'Epic sadface: Username is required',
  },
  {
    id: 'LOGIN_005',
    scenario: 'empty password is rejected',
    username: users.standard.username,
    password: '',
    error: 'Epic sadface: Password is required',
  },
];

/** Checkout form validation: one required field left empty per case. */
export const checkoutValidation = [
  { id: 'CHK_003', field: 'first name', firstName: '', lastName: 'Nainta', postalCode: 'M5V 2T6', error: 'Error: First Name is required' },
  { id: 'CHK_004', field: 'last name', firstName: 'Deepika', lastName: '', postalCode: 'M5V 2T6', error: 'Error: Last Name is required' },
  { id: 'CHK_005', field: 'postal code', firstName: 'Deepika', lastName: 'Nainta', postalCode: '', error: 'Error: Postal Code is required' },
];
