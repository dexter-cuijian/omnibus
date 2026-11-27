// Serve directory indexes with the same URL regardless of how index.html was opened.
if (location.protocol !== 'file:' && location.pathname.endsWith('/index.html')) {
  const directory = new URL('./', location.href);
  directory.search = location.search;
  directory.hash = location.hash;
  history.replaceState(history.state, '', directory);
}
