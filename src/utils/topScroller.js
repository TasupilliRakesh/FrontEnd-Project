export const customScrollToTop = (scrollDivRef) => {
    scrollDivRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
}