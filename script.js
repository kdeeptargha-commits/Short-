// Mock Data for Posts
const postsData = [
    {
        id: 1,
        username: "travel_explorer",
        profilePic: "https://i.pravatar.cc/150?u=travel_explorer",
        imageUrl: "https://picsum.photos/seed/travel/600/600",
        likes: 1240,
        caption: "Lost in the beauty of the mountains. 🏔️ #nature #adventure",
        time: "2 HOURS AGO",
        isLiked: false
    },
    {
        id: 2,
        username: "foodie_delight",
        profilePic: "https://i.pravatar.cc/150?u=foodie_delight",
        imageUrl: "https://picsum.photos/seed/food/600/600",
        likes: 850,
        caption: "The best pasta I've ever had! 🍝 #foodie #italy",
        time: "5 HOURS AGO",
        isLiked: true
    },
    {
        id: 3,
        username: "tech_guru",
        profilePic: "https://i.pravatar.cc/150?u=tech_guru",
        imageUrl: "https://picsum.photos/seed/tech/600/600",
        likes: 2100,
        caption: "My new workspace setup is finally complete! 💻 #setup #tech",
        time: "1 DAY AGO",
        isLiked: false
    }
];

// DOM Elements
const loginPage = document.getElementById('login-page');
const homePage = document.getElementById('home-page');
const loginForm = document.getElementById('login-form');
const postsFeed = document.getElementById('posts-feed');

// Login Functionality
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // In a real app, you would validate credentials here
    loginPage.classList.add('hidden');
    homePage.classList.remove('hidden');
    renderPosts();
});

// Render Posts
function renderPosts() {
    postsFeed.innerHTML = '';
    postsData.forEach(post => {
        const postCard = document.createElement('div');
        postCard.className = 'post-card';
        postCard.innerHTML = `
            <div class="post-header">
                <div class="post-user-info">
                    <img src="${post.profilePic}" alt="${post.username}" class="nav-profile-pic">
                    <span>${post.username}</span>
                </div>
                <i class="fas fa-ellipsis-h"></i>
            </div>
            <div class="post-img" style="background-image: url('${post.imageUrl}'); background-size: cover; background-position: center;">
                <!-- If image fails to load, background color and icon from CSS will show -->
            </div>
            <div class="post-actions">
                <i class="${post.isLiked ? 'fas fa-heart liked' : 'far fa-heart'}" onclick="toggleLike(${post.id})"></i>
                <i class="far fa-comment"></i>
                <i class="far fa-paper-plane"></i>
            </div>
            <div class="post-likes">
                <span id="likes-${post.id}">${post.likes.toLocaleString()}</span> likes
            </div>
            <div class="post-caption">
                <span class="username">${post.username}</span>
                ${post.caption}
            </div>
            <div class="post-comments">
                View all comments
            </div>
            <div class="post-time">
                ${post.time}
            </div>
        `;
        postsFeed.appendChild(postCard);
    });
}

// Toggle Like Functionality
window.toggleLike = (postId) => {
    const post = postsData.find(p => p.id === postId);
    if (post) {
        post.isLiked = !post.isLiked;
        post.likes += post.isLiked ? 1 : -1;
        
        // Update the UI
        const likesSpan = document.getElementById(`likes-${postId}`);
        const heartIcon = likesSpan.closest('.post-card').querySelector('.fa-heart');
        
        likesSpan.textContent = post.likes.toLocaleString();
        if (post.isLiked) {
            heartIcon.classList.remove('far');
            heartIcon.classList.add('fas', 'liked');
        } else {
            heartIcon.classList.remove('fas', 'liked');
            heartIcon.classList.add('far');
        }
    }
};

// Add placeholder images for profile pics and stories
document.querySelectorAll('.nav-profile-pic, .story-img').forEach((el, index) => {
    if (!el.innerHTML && !el.style.backgroundImage) {
        el.style.backgroundImage = `url('https://i.pravatar.cc/150?img=${index + 10}')`;
        el.style.backgroundSize = 'cover';
    }
});
