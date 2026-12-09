const explicitUrl = /^(?:https?|file|chrome|chrome-extension):\/\/\S+$/i;
const localHost = /^(?:localhost|(?:\d{1,3}\.){3}\d{1,3}|\[[\da-f:.]+\])(?::\d+)?(?:[/?#]\S*)?$/i;
const bareIpv6 = /^(?=[\da-f:.]*:[\da-f:.]*:)[\da-f:.]+$/i;
const domain = /^(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+(?:\p{L}{2,}|xn--[a-z\d-]+)\.?(?::\d+)?(?:[/?#]\S*)?$/iu;
const textDelimiter = /[\s<>"'`“”‘’。，、！？；：）】》」』]/;
const closingBracket = { '(': ')', '[': ']', '{': '}' };

function isUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'file:' || Boolean(url.hostname);
  } catch {
    return false;
  }
}

function urlsInText(line) {
  const urls = [];
  const starts = /\bhttps?:\/\//gi;
  for (let match = starts.exec(line); match; match = starts.exec(line)) {
    const brackets = [];
    let end = starts.lastIndex;
    for (; end < line.length; end++) {
      const char = line[end];
      if (textDelimiter.test(char)) break;
      if (/[,;]/.test(char) && /^https?:\/\//i.test(line.slice(end + 1))) break;
      if (closingBracket[char]) {
        brackets.push(closingBracket[char]);
      } else if (/[)\]}]/.test(char) && brackets.pop() !== char) {
        break;
      }
    }

    const url = line.slice(match.index, end).replace(/[.,!?;:]+$/, '');
    if (isUrl(url)) urls.push(url);
    starts.lastIndex = end;
  }
  return urls;
}

function parseLine(line) {
  let url;
  if (explicitUrl.test(line)) url = line;
  else if (localHost.test(line)) url = `http://${line}`;
  else if (bareIpv6.test(line)) url = `http://[${line}]`;
  else if (domain.test(line)) url = `https://${line}`;

  if (url && isUrl(url)) return [url];
  if (/^(?:javascript|data):|^[a-z][a-z\d+.-]*:\S+$/i.test(line)) return [];
  return urlsInText(line);
}

export function parseUrls(text) {
  const urls = [];
  let skipped = 0;

  for (const rawLine of text.split(/\r\n?|\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    const found = parseLine(line);
    if (!found.length) skipped++;
    urls.push(...found);
  }

  return { urls, skipped };
}

export function tabsToText(tabs) {
  return [...tabs]
    .sort((a, b) => a.windowId - b.windowId || a.index - b.index)
    .map(tab => tab.url || tab.pendingUrl)
    .filter(Boolean)
    .join('\n');
}
