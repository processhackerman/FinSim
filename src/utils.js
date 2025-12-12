const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const offset = 150;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;

    window.scrollTo({
        top,
        behavior: "smooth",
    });
};

export default scrollToId;
