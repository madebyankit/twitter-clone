// shortcut: the backend has no notifications yet, so this page shows fixed demo data. Replace with an API query when it does.

export interface Notification {
  header: {
    id: number;
    name: string;
    username: string;
    profile_img_url: string | null;
    time: string;
    is_read: boolean;
  };
  content: {
    text: string;
    img: string | null;
  };
}

export const DEMO_NOTIFICATIONS: Notification[] = [
  {
    header: {
      id: 101,
      name: "Alex Dev",
      username: "alex_codes",
      profile_img_url: "https://randomuser.me/api/portraits/men/32.jpg",
      time: "2026-06-08T09:15:00Z",
      is_read: true,
    },
    content: {
      text: "Sarah Johnson liked your post.",
      img: null,
    },
  },
  {
    header: {
      id: 102,
      name: "Emma Wilson",
      username: "emma_designs",
      profile_img_url: "https://randomuser.me/api/portraits/women/44.jpg",
      time: "2026-06-08T08:50:00Z",
      is_read: false,
    },
    content: {
      text: "Michael Brown started following you.",
      img: null,
    },
  },
  {
    header: {
      id: 103,
      name: "Liam Carter",
      username: "liam_builds",
      profile_img_url: "https://randomuser.me/api/portraits/men/41.jpg",
      time: "2026-06-08T08:30:00Z",
      is_read: false,
    },
    content: {
      text: "Your post reached 1,000 impressions.",
      img: "https://picsum.photos/800/600?random=3",
    },
  },
  {
    header: {
      id: 104,
      name: "Sophia Lee",
      username: "sophiaux",
      profile_img_url: "https://randomuser.me/api/portraits/women/28.jpg",
      time: "2026-06-08T08:12:00Z",
      is_read: true,
    },
    content: {
      text: "David Miller commented on your post.",
      img: null,
    },
  },
  {
    header: {
      id: 105,
      name: "Noah Smith",
      username: "noahcodes",
      profile_img_url: "https://randomuser.me/api/portraits/men/15.jpg",
      time: "2026-06-08T07:58:00Z",
      is_read: false,
    },
    content: {
      text: "Your scheduled post was published successfully.",
      img: "https://picsum.photos/800/600?random=5",
    },
  },
  {
    header: {
      id: 106,
      name: "Olivia Green",
      username: "oliviawrites",
      profile_img_url: "https://randomuser.me/api/portraits/women/52.jpg",
      time: "2026-06-08T07:45:00Z",
      is_read: false,
    },
    content: {
      text: "You were mentioned in a comment.",
      img: null,
    },
  },
  {
    header: {
      id: 107,
      name: "Ethan Clark",
      username: "ethan_dev",
      profile_img_url: "https://randomuser.me/api/portraits/men/55.jpg",
      time: "2026-06-08T07:31:00Z",
      is_read: true,
    },
    content: {
      text: "Your profile received 25 new visits today.",
      img: null,
    },
  },
  {
    header: {
      id: 108,
      name: "Ava Turner",
      username: "avaturner",
      profile_img_url: "https://randomuser.me/api/portraits/women/19.jpg",
      time: "2026-06-08T07:15:00Z",
      is_read: false,
    },
    content: {
      text: "Jessica shared your post.",
      img: "https://picsum.photos/800/600?random=8",
    },
  },
  {
    header: {
      id: 109,
      name: "Lucas Hall",
      username: "lucashall",
      profile_img_url: "https://randomuser.me/api/portraits/men/29.jpg",
      time: "2026-06-08T06:55:00Z",
      is_read: true,
    },
    content: {
      text: "New analytics report is available.",
      img: null,
    },
  },
  {
    header: {
      id: 110,
      name: "Mia Adams",
      username: "miaadams",
      profile_img_url: "https://randomuser.me/api/portraits/women/24.jpg",
      time: "2026-06-08T06:40:00Z",
      is_read: false,
    },
    content: {
      text: "Andrew reacted to your comment.",
      img: null,
    },
  },
  {
    header: {
      id: 111,
      name: "Benjamin Scott",
      username: "benscott",
      profile_img_url: "https://randomuser.me/api/portraits/men/11.jpg",
      time: "2026-06-08T06:25:00Z",
      is_read: false,
    },
    content: {
      text: "Your post was added to a collection.",
      img: "https://picsum.photos/800/600?random=11",
    },
  },
  {
    header: {
      id: 112,
      name: "Charlotte King",
      username: "charlotteking",
      profile_img_url: "https://randomuser.me/api/portraits/women/36.jpg",
      time: "2026-06-08T06:10:00Z",
      is_read: true,
    },
    content: {
      text: "Weekly engagement summary is ready.",
      img: null,
    },
  },
  {
    header: {
      id: 113,
      name: "James White",
      username: "jwhite",
      profile_img_url: "https://randomuser.me/api/portraits/men/63.jpg",
      time: "2026-06-08T05:58:00Z",
      is_read: false,
    },
    content: {
      text: "A new follower joined from your referral link.",
      img: null,
    },
  },
  {
    header: {
      id: 114,
      name: "Amelia Young",
      username: "ameliayoung",
      profile_img_url: "https://randomuser.me/api/portraits/women/13.jpg",
      time: "2026-06-08T05:43:00Z",
      is_read: false,
    },
    content: {
      text: "Your post is trending in Design.",
      img: "https://picsum.photos/800/600?random=14",
    },
  },
  {
    header: {
      id: 115,
      name: "Henry Baker",
      username: "henrybaker",
      profile_img_url: "https://randomuser.me/api/portraits/men/22.jpg",
      time: "2026-06-08T05:25:00Z",
      is_read: true,
    },
    content: {
      text: "System maintenance completed successfully.",
      img: null,
    },
  },

  {
    header: {
      id: 116,
      name: "Grace Martin",
      username: "gracem",
      profile_img_url: "https://randomuser.me/api/portraits/women/60.jpg",
      time: "2026-06-08T05:10:00Z",
      is_read: false,
    },
    content: {
      text: "You earned a new achievement badge.",
      img: "https://picsum.photos/800/600?random=16",
    },
  },
  {
    header: {
      id: 117,
      name: "Jack Walker",
      username: "jackwalker",
      profile_img_url: "https://randomuser.me/api/portraits/men/45.jpg",
      time: "2026-06-08T04:55:00Z",
      is_read: true,
    },
    content: {
      text: "Someone bookmarked your post.",
      img: null,
    },
  },
  {
    header: {
      id: 118,
      name: "Ella Moore",
      username: "ellamoore",
      profile_img_url: "https://randomuser.me/api/portraits/women/65.jpg",
      time: "2026-06-08T04:42:00Z",
      is_read: false,
    },
    content: {
      text: "Your account security settings were updated.",
      img: null,
    },
  },
  {
    header: {
      id: 119,
      name: "Daniel Harris",
      username: "danharris",
      profile_img_url: "https://randomuser.me/api/portraits/men/72.jpg",
      time: "2026-06-08T04:30:00Z",
      is_read: false,
    },
    content: {
      text: "You have 5 unread messages.",
      img: "https://picsum.photos/800/600?random=19",
    },
  },
  {
    header: {
      id: 120,
      name: "Harper Allen",
      username: "harperallen",
      profile_img_url: "https://randomuser.me/api/portraits/women/71.jpg",
      time: "2026-06-08T04:15:00Z",
      is_read: true,
    },
    content: {
      text: "Your comment received 12 likes.",
      img: null,
    },
  },
];
