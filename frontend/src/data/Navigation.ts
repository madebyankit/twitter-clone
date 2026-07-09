export const NAV_ITEMS = [
  { to: "/", label: "Home", end: true },
  { to: "/explore", label: "Explore", end: false },
  { to: "/notification", label: "Notifications", end: false },
  { to: "/messages", label: "Messages", end: false },
];

export const PROFILE_NAV_ITEMS = [
  { to: "/profile/:username", label: "Posts", end: true },
  // `end: true` on "/profile" prevents it from matching every nested route.
  // which prevents active state bleed when we're on /profile/followers, /profile/following, etc.
  { to: "/profile/:username/followers", label: "Followers", end: false },
  { to: "/profile/:username/following", label: "Following", end: false },
];
