/**
 * Local Database - Orchids with Feedback
 * This simulates a backend database with orchid data and feedback
 */

// User roles configuration
export const USERS = {
  'dangquanglong2601@gmail.com': { role: 'member', name: 'Member User' },
  'dangquanglong0603@gmail.com': { role: 'admin', name: 'Admin User' }
};

// Initial orchid data with feedback arrays
export let orchids = [
  {
    "id": "1",
    "name": "name 1",
    "price": 87,
    "description": "description 1",
    "image": "https://scontent.fsgn2-6.fna.fbcdn.net/v/t39.30808-6/481343925_2030669544108730_5721267875066041467_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=833d8c&_nc_ohc=XhOFXFjnIfAQ7kNvwEHtchF&_nc_oc=AdmYgxC7WL1MoTSilwRYbto2ZO4Kq7LR-V7Dm0ihu2KsZtUwpmk-U7LpVFCyXfhsFHQ&_nc_zt=23&_nc_ht=scontent.fsgn2-6.fna&_nc_gid=20E6xU3vROhQvTEZnP6aAA&oh=00_Afd3dJXvhgXVEA7a78zNB0RvGLXjO5TKdRtCPyujjmvoLg&oe=690A4ECF",
    "category": "category 1",
    "color": "",
    "origin": "",
    "isNatural": true,
    "feedback": [
      {
        "rating": 5,
        "comment": "Beautiful orchid! Highly recommended!",
        "author": "dangquanglong2601@gmail.com",
        "date": "2024-10-16T17:57:28.556094Z"
      }
    ]
  },
  {
    "id": "2",
    "name": "Lâm Huỳnh Huệ Mẫn",
    "price": 0.99,
    "description": "description 2",
    "image": "https://scontent.fsgn2-5.fna.fbcdn.net/v/t39.30808-6/486169520_1652752986126958_2177840934654286959_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=Md0sRAZnYe8Q7kNvwF1p1sk&_nc_oc=AdmzLhbZdwjK7NKet5MVYH_ODDEqamrvaJOd4lWIHheSvBlAT57OkSLtjZlzPGTpiZg&_nc_zt=23&_nc_ht=scontent.fsgn2-5.fna&_nc_gid=_VHI_vnE3-0ZV_DbnE_x5w&oh=00_AfdscwVim9dK2oQIeBjEPT8XdaML-VpPDyix3S3bjIJORQ&oe=690A339E",
    "category": "Denbrobium",
    "color": "đen",
    "origin": "Mỹ",
    "isNatural": true,
    "feedback": []
  },
  {
    "id": "3",
    "name": "name 3",
    "price": 69,
    "description": "description 3",
    "image": "https://file.hstatic.net/1000045279/file/cay_20hoa_20lan_20ho_20diep_20_8_.jpg",
    "category": "category 3",
    "color": "",
    "origin": "",
    "isNatural": true,
    "feedback": []
  },
  {
    "id": "4",
    "name": "name 4",
    "price": 80,
    "description": "description 4",
    "image": "https://scontent.fsgn2-8.fna.fbcdn.net/v/t39.30808-6/489471884_2058001498042201_6082230678087899245_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=a5f93a&_nc_ohc=k_GRIMC5LQIQ7kNvwENsH_D&_nc_oc=Adn8tWlkWoLqKqYTLP-fWiqexttaSOqJNNwXyJpBtqWrcildSN3__fYujDR7usRVEk&_nc_zt=23&_nc_ht=scontent.fsgn2-8.fna&_nc_gid=YZf5xq4hLg4zsi2kuGqLPw&oh=00_Afcj3ckxkAzuriysrlBPHycSQHG4sIc-iDQkG_W6BwKULw&oe=690A31F7",
    "category": "category 4",
    "color": "",
    "origin": "",
    "isNatural": true,
    "feedback": []
  },
  {
    "id": "6",
    "name": "name 6",
    "price": 87,
    "description": "description 6",
    "image": "https://picsum.photos/seed/QnAxSr/1589/1925",
    "category": "category 6",
    "feedback": []
  },
  {
    "id": "7",
    "name": "name 7",
    "price": 87,
    "description": "description 7",
    "image": "https://picsum.photos/seed/6QBYhs2v/3383/1264",
    "category": "category 7",
    "feedback": []
  },
  {
    "id": "8",
    "name": "name 8",
    "price": 31,
    "description": "description 8",
    "image": "https://picsum.photos/seed/4nwgLk/315/2071",
    "category": "category 8",
    "feedback": []
  },
  {
    "id": "9",
    "name": "name 9",
    "price": 6,
    "description": "description 9",
    "image": "https://picsum.photos/seed/CjGAQbTl8/630/1507",
    "category": "category 9",
    "feedback": []
  },
  {
    "id": "10",
    "name": "name 10",
    "price": 77,
    "description": "description 10",
    "image": "https://picsum.photos/seed/surh8/1409/672",
    "category": "category 10",
    "feedback": []
  },
  {
    "id": "11",
    "name": "name 11",
    "price": 87,
    "description": "description 11",
    "image": "https://picsum.photos/seed/27FZpvi2bt/655/85",
    "category": "category 11",
    "feedback": []
  },
  {
    "id": "12",
    "name": "name 12",
    "price": 30,
    "description": "description 12",
    "image": "https://loremflickr.com/438/2250?lock=4425468672588503",
    "category": "category 12",
    "feedback": []
  },
  {
    "id": "13",
    "name": "name 13",
    "price": 66,
    "description": "description 13",
    "image": "https://picsum.photos/seed/wVvlpxgXE/1638/870",
    "category": "category 13",
    "feedback": []
  },
  {
    "id": "14",
    "name": "name 14",
    "price": 15,
    "description": "description 14",
    "image": "https://loremflickr.com/219/3508?lock=6586807137579987",
    "category": "category 14",
    "feedback": []
  },
  {
    "id": "15",
    "name": "name 15",
    "price": 47,
    "description": "description 15",
    "image": "https://loremflickr.com/411/3621?lock=7947334506923220",
    "category": "category 15",
    "feedback": []
  },
  {
    "id": "16",
    "name": "name 16",
    "price": 26,
    "description": "description 16",
    "image": "https://picsum.photos/seed/77FCo/1830/3650",
    "category": "category 16",
    "feedback": []
  },
  {
    "id": "18",
    "name": "name 18",
    "price": 3,
    "description": "description 18",
    "image": "https://loremflickr.com/445/1583?lock=3660356582931649",
    "category": "category 18",
    "feedback": []
  },
  {
    "id": "19",
    "name": "name 19",
    "price": 54,
    "description": "description 19",
    "image": "https://loremflickr.com/3539/2647?lock=4843285823436414",
    "category": "category 19",
    "feedback": []
  },
  {
    "id": "20",
    "name": "name 20",
    "price": 27,
    "description": "description 20",
    "image": "https://picsum.photos/seed/7yelL/1229/2936",
    "category": "category 20",
    "feedback": []
  },
  {
    "id": "21",
    "name": "name 21",
    "price": 78,
    "description": "description 21",
    "image": "https://loremflickr.com/1989/1710?lock=61804556295096",
    "category": "category 21",
    "feedback": []
  },
  {
    "id": "22",
    "name": "name 22",
    "price": 16,
    "description": "description 22",
    "image": "https://loremflickr.com/1007/2021?lock=3046364795757700",
    "category": "category 22",
    "feedback": []
  },
  {
    "id": "23",
    "name": "name 23",
    "price": 45,
    "description": "description 23",
    "image": "https://loremflickr.com/3668/2327?lock=3436711647161417",
    "category": "category 23",
    "feedback": []
  },
  {
    "id": "24",
    "name": "name 24",
    "price": 89,
    "description": "description 24",
    "image": "https://picsum.photos/seed/aGqdlQ/1068/3931",
    "category": "category 24",
    "feedback": []
  },
  {
    "id": "25",
    "name": "name 25",
    "price": 31,
    "description": "description 25",
    "image": "https://loremflickr.com/2539/3215?lock=203610390710187",
    "category": "category 25",
    "feedback": []
  },
  {
    "id": "26",
    "name": "name 26",
    "price": 1,
    "description": "description 26",
    "image": "https://picsum.photos/seed/2j6NF/3441/3722",
    "category": "category 26",
    "feedback": []
  }
];

// Category management
export let categories = [
  { id: "1", name: "category 1" },
  { id: "2", name: "Denbrobium" },
  { id: "3", name: "category 3" },
  { id: "4", name: "category 4" },
  { id: "6", name: "category 6" },
  { id: "7", name: "category 7" },
  { id: "8", name: "category 8" },
  { id: "9", name: "category 9" },
  { id: "10", name: "category 10" },
  { id: "11", name: "category 11" },
  { id: "12", name: "category 12" },
  { id: "13", name: "category 13" },
  { id: "14", name: "category 14" },
  { id: "15", name: "category 15" },
  { id: "16", name: "category 16" },
  { id: "18", name: "category 18" },
  { id: "19", name: "category 19" },
  { id: "20", name: "category 20" },
  { id: "21", name: "category 21" },
  { id: "22", name: "category 22" },
  { id: "23", name: "category 23" },
  { id: "24", name: "category 24" },
  { id: "25", name: "category 25" },
  { id: "26", name: "category 26" }
];

/**
 * Database API Functions
 */

// Check if user is admin
export const isAdmin = (email) => {
  return USERS[email]?.role === 'admin';
};

// Check if user is member (logged in)
export const isMember = (email) => {
  return USERS[email]?.role === 'member' || isAdmin(email);
};

// Get all orchids
export const getOrchids = () => {
  return Promise.resolve([...orchids]);
};

// Get orchid by ID
export const getOrchidById = (id) => {
  const orchid = orchids.find(o => o.id === id);
  return Promise.resolve(orchid ? { ...orchid } : null);
};

// Search orchids by name
export const searchOrchids = (query) => {
  const filtered = orchids.filter(o => 
    o.name.toLowerCase().includes(query.toLowerCase())
  );
  return Promise.resolve(filtered);
};

// Filter orchids by category
export const filterOrchidsByCategory = (categoryName) => {
  const filtered = orchids.filter(o => o.category === categoryName);
  return Promise.resolve(filtered);
};

// Add orchid (admin only)
export const addOrchid = (orchidData, userEmail) => {
  if (!isAdmin(userEmail)) {
    return Promise.reject(new Error('Unauthorized: Admin only'));
  }
  const newOrchid = {
    ...orchidData,
    id: String(Date.now()),
    feedback: []
  };
  orchids.push(newOrchid);
  return Promise.resolve(newOrchid);
};

// Update orchid (admin only)
export const updateOrchid = (id, orchidData, userEmail) => {
  if (!isAdmin(userEmail)) {
    return Promise.reject(new Error('Unauthorized: Admin only'));
  }
  const index = orchids.findIndex(o => o.id === id);
  if (index === -1) {
    return Promise.reject(new Error('Orchid not found'));
  }
  orchids[index] = { ...orchids[index], ...orchidData, id };
  return Promise.resolve(orchids[index]);
};

// Delete orchid (admin only)
export const deleteOrchid = (id, userEmail) => {
  if (!isAdmin(userEmail)) {
    return Promise.reject(new Error('Unauthorized: Admin only'));
  }
  const index = orchids.findIndex(o => o.id === id);
  if (index === -1) {
    return Promise.reject(new Error('Orchid not found'));
  }
  orchids.splice(index, 1);
  return Promise.resolve({ message: 'Deleted successfully' });
};

// Add feedback to orchid (member only, once per orchid)
export const addFeedback = (orchidId, feedbackData, userEmail) => {
  if (!isMember(userEmail)) {
    return Promise.reject(new Error('Unauthorized: Members only'));
  }
  
  const orchid = orchids.find(o => o.id === orchidId);
  if (!orchid) {
    return Promise.reject(new Error('Orchid not found'));
  }
  
  // Check if user already left feedback
  const existingFeedback = orchid.feedback.find(f => f.author === userEmail);
  if (existingFeedback) {
    return Promise.reject(new Error('You have already submitted feedback for this orchid'));
  }
  
  const newFeedback = {
    ...feedbackData,
    author: userEmail,
    date: new Date().toISOString()
  };
  
  orchid.feedback.push(newFeedback);
  return Promise.resolve(newFeedback);
};

// Update own feedback (member can edit their own feedback)
export const updateFeedback = (orchidId, feedbackData, userEmail) => {
  if (!isMember(userEmail)) {
    return Promise.reject(new Error('Unauthorized: Members only'));
  }
  
  const orchid = orchids.find(o => o.id === orchidId);
  if (!orchid) {
    return Promise.reject(new Error('Orchid not found'));
  }
  
  const feedbackIndex = orchid.feedback.findIndex(f => f.author === userEmail);
  if (feedbackIndex === -1) {
    return Promise.reject(new Error('Feedback not found'));
  }
  
  orchid.feedback[feedbackIndex] = {
    ...orchid.feedback[feedbackIndex],
    ...feedbackData,
    date: new Date().toISOString()
  };
  
  return Promise.resolve(orchid.feedback[feedbackIndex]);
};

// Delete own feedback
export const deleteFeedback = (orchidId, userEmail) => {
  if (!isMember(userEmail)) {
    return Promise.reject(new Error('Unauthorized: Members only'));
  }
  
  const orchid = orchids.find(o => o.id === orchidId);
  if (!orchid) {
    return Promise.reject(new Error('Orchid not found'));
  }
  
  const feedbackIndex = orchid.feedback.findIndex(f => f.author === userEmail);
  if (feedbackIndex === -1) {
    return Promise.reject(new Error('Feedback not found'));
  }
  
  orchid.feedback.splice(feedbackIndex, 1);
  return Promise.resolve({ message: 'Feedback deleted' });
};

// Get all categories
export const getCategories = () => {
  return Promise.resolve([...categories]);
};

// Add category (admin only)
export const addCategory = (categoryData, userEmail) => {
  if (!isAdmin(userEmail)) {
    return Promise.reject(new Error('Unauthorized: Admin only'));
  }
  const newCategory = {
    ...categoryData,
    id: String(Date.now())
  };
  categories.push(newCategory);
  return Promise.resolve(newCategory);
};

// Update category (admin only)
export const updateCategory = (id, categoryData, userEmail) => {
  if (!isAdmin(userEmail)) {
    return Promise.reject(new Error('Unauthorized: Admin only'));
  }
  const index = categories.findIndex(c => c.id === id);
  if (index === -1) {
    return Promise.reject(new Error('Category not found'));
  }
  categories[index] = { ...categories[index], ...categoryData, id };
  return Promise.resolve(categories[index]);
};

// Delete category (admin only)
export const deleteCategory = (id, userEmail) => {
  if (!isAdmin(userEmail)) {
    return Promise.reject(new Error('Unauthorized: Admin only'));
  }
  const index = categories.findIndex(c => c.id === id);
  if (index === -1) {
    return Promise.reject(new Error('Category not found'));
  }
  categories.splice(index, 1);
  return Promise.resolve({ message: 'Category deleted' });
};
