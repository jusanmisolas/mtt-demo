const articleURL = new URL(location.href);
articleURL.hash = '';
articleURL.search = '';
const storyURL = articleURL.href;
const headline = document.querySelector('article h1').textContent;
const message = headline + '\n' + storyURL;
const destinations = {
  facebook: ['https://www.facebook.com/sharer/sharer.php', {u: storyURL}],
  x: ['https://x.com/intent/tweet', {text: headline, url: storyURL}],
  linkedin: ['https://www.linkedin.com/sharing/share-offsite/', {url: storyURL}],
  whatsapp: ['https://wa.me/', {text: message}],
  telegram: ['https://t.me/share/url', {url: storyURL, text: headline}],
};
for (const [platform, [endpoint, params]] of Object.entries(destinations)) {
  const shareURL = new URL(endpoint);
  shareURL.search = new URLSearchParams(params);
  document.querySelector('#' + platform + '-story').href = shareURL.href;
}
document.querySelector('#email-story').href = 'mailto:?subject=' + encodeURIComponent(headline) + '&body=' + encodeURIComponent(storyURL);
document.querySelector('#copy-story').addEventListener('click', async () => {
  const status = document.querySelector('#story-share-status');
  try {
    await navigator.clipboard.writeText(storyURL);
    status.textContent = 'Link copied.';
  } catch {
    const field = document.querySelector('#story-share-url');
    field.value = storyURL;
    field.hidden = false;
    field.focus();
    field.select();
    status.textContent = 'Copy the selected link.';
  }
});
