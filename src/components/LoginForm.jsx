import {useState} from 'react';
import {useNavigate} from 'react-router';
import {useAuthentication} from '../hooks/apiHooks';
import useForm from '../hooks/formHooks';

const initValues = {
  username: '',
  password: '',
};

const LoginForm = () => {
  const navigate = useNavigate();
  const {postLogin} = useAuthentication();
  const [errorMessage, setErrorMessage] = useState('');

  const doLogin = async (inputs) => {
    setErrorMessage('');
    try {
      const loginResult = await postLogin(inputs);
      if (!loginResult.token) {
        throw new Error('The login response did not include a token.');
      }
      localStorage.setItem('token', loginResult.token);
      navigate('/');
    } catch (error) {
      setErrorMessage(
        error instanceof Error ? error.message : 'Login failed.',
      );
    }
  };

  const {inputs, handleInputChange, handleSubmit} = useForm(
    doLogin,
    initValues,
  );

  return (
    <>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="loginuser">Username</label>
          <input
            name="username"
            type="text"
            id="loginuser"
            value={inputs.username}
            onChange={handleInputChange}
            autoComplete="username"
            required
          />
        </div>
        <div>
          <label htmlFor="loginpassword">Password</label>
          <input
            name="password"
            type="password"
            id="loginpassword"
            value={inputs.password}
            onChange={handleInputChange}
            autoComplete="current-password"
            required
          />
        </div>
        {errorMessage && <p role="alert">{errorMessage}</p>}
        <button type="submit">Login</button>
      </form>
    </>
  );
};

export default LoginForm;
