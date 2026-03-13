export const host = process.env.REACT_APP_API_URL || "http://localhost:8000";
export const registerRoute = `${host}/api/auth/register`;
export const loginRoute = `${host}/api/auth/login`;
export const logOutRoute = `${host}/api/auth/logout`;
export const allUsersRoute = `${host}/api/auth/allusers`;
export const sendMessageRoute = `${host}/api/message/addmsg`;
export const getMessageRoute = `${host}/api/message/getmsg`;
