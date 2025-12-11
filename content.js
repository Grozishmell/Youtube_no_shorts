function removeShorts() {
    // Удаляем карточки Shorts на главной
    document.querySelectorAll('ytd-rich-section-renderer:has(ytd-rich-shelf-renderer[is-shorts])').forEach(el => el.remove());
    document.querySelectorAll('ytd-reel-shelf-renderer').forEach(el => el.remove());

    // Удаляем Shorts из поиска
    document.querySelectorAll('ytd-video-renderer a[href*="/shorts/"]').forEach(el => {
        el.closest('ytd-video-renderer')?.remove();
    });

    // Удаляем Shorts из рекомендация сбоку
    document.querySelectorAll('ytd-compact-video-renderer a[href*="/shorts/"]').forEach(el => {
        el.closest('ytd-compact-video-renderer')?.remove();
    });

    // Удаляем кнопку "Shorts" в боковом меню
    document.querySelectorAll('a[title="Shorts"], a[href^="/shorts"]').forEach(el => {
        el.closest('ytd-guide-entry-renderer')?.remove();
    })

    // Перенаправляем с /shorts/ на /watch?v=
    if (location.pathname.startsWith("/shorts/")) {
        const videoId = location.pathname.split("/shorts/")[1];
        if (videoId) {
            location.replace(`/watch?v=${videoId}`);
        }
    }
}

// Создаем наблюдатель, который реагирует на изменения DOM
const observer = new MutationObserver(removeShorts);
observer.observe(document.body, { childList: true, subtree: true });

// Запуск сразу при загрузке
removeShorts();