import Config from 'react-native-config';

type updateUserPayloadType = {
  fullName: string;
  email: string;
  phoneNumber?: string;
  country?: string;
  state?: string;
  city?: string;
  avatar?: any;
};

export const updateUser = async ({
  fullName,
  email,
  phoneNumber,
  country,
  state,
  city,
  avatar,
}: updateUserPayloadType) => {
  try {
    if (!avatar?.uri) {
      await fetch(`${Config.PUBLIC_API_URL}/api/v1/users/remove-profile-picture`, {
        method: 'POST',
        credentials: 'include',
      });
    }

    const formData = new FormData();
    formData.append('fullName', fullName);
    formData.append('email', email);
    formData.append('phoneNumber', phoneNumber || '');
    formData.append('country', country || '');
    formData.append('state', state || '');
    formData.append('city', city || '');
    // Properly handle image upload
    if (avatar.uri) {
      formData.append('image', {
        uri: avatar.uri,
        type: avatar.type,
        name: avatar.name,
      });
    }
    // console.log('form data', formData);

    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/users/update-profile`, {
      method: 'PATCH',
      body: formData,
      credentials: 'include',
    });
    // console.log(response);

    if (!response.ok) {
      const errRespData = await response.json();
      throw new Error(errRespData?.errors[0]?.message || 'Failed to update user!');
    }

    const respData = await response.json();
    // console.log(respData);

    return respData;
  } catch (err) {
    throw err;
  }
};

export const subscribeUser = async (email: string) => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/subscribers`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    if (!response.ok) {
      throw new Error('Failed to subscribe');
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const deleteUser = async () => {
  try {
    const response = await fetch(`${Config.PUBLIC_API_URL}/api/v1/users`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    const respData = await response.json();
    if (!response.ok) {
      throw new Error(respData?.errors[0]?.message || 'Something went wrong!');
    }

    return respData;
  } catch (err) {
    console.log(err);
  }
};
