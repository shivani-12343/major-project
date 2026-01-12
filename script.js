document.addEventListener('DOMContentLoaded', () => {
    const searchBtn = document.getElementById('search-btn');
    const usernameInput = document.getElementById('username');
    const userProfile = document.getElementById('user-profile');
    const repositories = document.getElementById('repositories');
    const errorMessage = document.getElementById('error-message');

    searchBtn.addEventListener('click', searchUser);
    usernameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            searchUser();
        }
    });

    async function searchUser() {
        const username = usernameInput.value.trim();
        if (!username) {
            alert('⚠️ Please enter a username');
            return;
        }

        hideError();
        hideProfile();
        hideRepos();

        try {
            const userData = await fetchUserData(username);
            displayUserProfile(userData);
            const reposData = await fetchUserRepos(username);
            displayUserRepos(reposData);
        } catch (error) {
            showError('User not found');
        }
    }

    async function fetchUserData(username) {
        const response = await fetch(`https://api.github.com/users/${username}`);
        if (!response.ok) {
            throw new Error('User not found');
        }
        return await response.json();
    }

    async function fetchUserRepos(username) {
        const response = await fetch(`https://api.github.com/users/${username}/repos`);
        if (!response.ok) {
            throw new Error('Failed to fetch repositories');
        }
        return await response.json();
    }

    function displayUserProfile(user) {
        document.getElementById('avatar').src = user.avatar_url;
        document.getElementById('name').textContent = user.name || user.login;
        document.getElementById('username-display').textContent = `@${user.login}`;
        document.getElementById('bio').textContent = user.bio || 'No bio available';
        document.getElementById('location').textContent = user.location || 'Location not specified';
        document.getElementById('followers').textContent = user.followers;
        document.getElementById('following').textContent = user.following;
        document.getElementById('profile-link').href = user.html_url;
        userProfile.classList.remove('hidden');
    }

    function displayUserRepos(repos) {
        const repoList = document.getElementById('repo-list');
        repoList.innerHTML = '';
        repos.forEach(repo => {
            const repoItem = document.createElement('div');
            repoItem.className = 'repo-item';
            repoItem.innerHTML = `
                <h4><a href="${repo.html_url}" target="_blank">${repo.name}</a></h4>
                <p>${repo.description || 'No description available'}</p>
                <p>⭐ ${repo.stargazers_count} stars</p>
            `;
            repoList.appendChild(repoItem);
        });
        repositories.classList.remove('hidden');
    }

    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.remove('hidden');
    }

    function hideError() {
        errorMessage.classList.add('hidden');
    }

    function hideProfile() {
        userProfile.classList.add('hidden');
    }

    function hideRepos() {
        repositories.classList.add('hidden');
    }
});