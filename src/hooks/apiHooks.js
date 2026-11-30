import {useCallback, useEffect, useState} from 'react';
import {fetchData} from '../utils/fetchData';

const useMedia = () => {
  const [mediaArray, setMediaArray] = useState([]);

  useEffect(() => {
    const getMedia = async () => {
      try {
        const media = await fetchData(
          `${import.meta.env.VITE_MEDIA_API}/media`,
        );
        const mediaWithUsernames = await Promise.all(
          media.map(async (item) => {
            const user = await fetchData(
              `${import.meta.env.VITE_AUTH_API}/users/${item.user_id}`,
            );
            return {...item, username: user.username};
          }),
        );

        setMediaArray(mediaWithUsernames);
      } catch (error) {
        console.error('Failed to fetch media:', error);
      }
    };

    getMedia();
  }, []);

  return {mediaArray};
};

const useAuthentication = () => {
  const postLogin = useCallback(async (inputs) => {
    const fetchOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    };

    return fetchData(
      `${import.meta.env.VITE_AUTH_API}/auth/login`,
      fetchOptions,
    );
  }, []);

  return {postLogin};
};

const useUser = () => {
  const getUserByToken = useCallback(async (token) => {
    return fetchData(`${import.meta.env.VITE_AUTH_API}/users/token`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
  }, []);

  const postUser = useCallback(async (inputs) => {
    return fetchData(`${import.meta.env.VITE_AUTH_API}/users`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(inputs),
    });
  }, []);

  return {getUserByToken, postUser};
};

export {useAuthentication, useMedia, useUser};
