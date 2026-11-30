import {useEffect} from 'react';

const Logout = () => {
  useEffect(() => {
    localStorage.removeItem('token');
  }, []);

  return (
    <section>
      <h2>Logout</h2>
      <p>You have been logged out.</p>
    </section>
  );
};

export default Logout;
