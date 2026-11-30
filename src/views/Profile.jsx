import {useEffect, useState} from 'react';
import {useUser} from '../hooks/apiHooks';

const Profile = () => {
  const {getUserByToken} = useUser();
  const token = localStorage.getItem('token');
  const [user, setUser] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(Boolean(token));

  useEffect(() => {
    let isActive = true;
    if (!token) {
      return;
    }

    const loadUser = async () => {
      try {
        const userData = await getUserByToken(token);
        if (isActive) {
          setUser(userData);
        }
      } catch (error) {
        if (isActive) {
          setErrorMessage(
            error instanceof Error ? error.message : 'Failed to load profile.',
          );
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    loadUser();

    return () => {
      isActive = false;
    };
  }, [getUserByToken, token]);

  return (
    <section>
      <h2>Profile</h2>
      {isLoading && <p>Loading profile...</p>}
      {!token && <p>Please log in to view your profile.</p>}
      {errorMessage && <p role="alert">{errorMessage}</p>}
      {user && (
        <dl>
          {Object.entries(user)
            .filter(([key, value]) => key !== 'password' && value != null)
            .map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{String(value)}</dd>
              </div>
            ))}
        </dl>
      )}
    </section>
  );
};

export default Profile;
