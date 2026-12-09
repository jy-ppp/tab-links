const wholeLineUrl = /^(?:https?|file|chrome|chrome-extension):\/\/\S+$/i;
const localAddress = /^(?:localhost|(?:\d{1,3}\.){3}\d{1,3}|\[[\da-f:.]+\])(?::\d+)?(?:[/?#]\S*)?$/i;
const bareIpv6Address = /^(?=[\da-f:.]*:[\da-f:.]*:)[\da-f:.]+$/i;
const domainAddress = /^(?:[\p{L}\p{N}](?:[\p{L}\p{N}-]*[\p{L}\p{N}])?\.)+(?:\p{L}{2,}|xn--[a-z\d-]+)\.?(?::\d+)?(?:[/?#]\S*)?$/iu;
const unsupportedLineScheme = /^(?:javascript|data):|^[a-z][a-z\d+.-]*:\S+$/i;
const textDelimiter = /[\s<>"'`“”‘’。，、！？；：）】》」』]/;
const closingBracket = { '(': ')', '[': ']', '{': '}' };

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'file:' || Boolean(url.hostname);
  } catch {
    return false;
  }
}

function extractHttpUrls(line) {
  const urls = [];
  const starts = /\bhttps?:\/\//gi;
  for (let match = starts.exec(line); match; match = starts.exec(line)) {
    // Keep balanced brackets in URLs while stopping at surrounding Markdown punctuation.
    const expectedClosers = [];
    let end = starts.lastIndex;
    for (; end < line.length; end++) {
      const char = line[end];
      if (textDelimiter.test(char)) break;
      if (/[,;]/.test(char) && /^https?:\/\//i.test(line.slice(end + 1))) break;
      if (closingBracket[char]) {
        expectedClosers.push(closingBracket[char]);
      } else if (/[)\]}]/.test(char) && expectedClosers.pop() !== char) {
        break;
      }
    }

    const url = line.slice(match.index, end).replace(/[.,!?;:]+$/, '');
    if (isValidUrl(url)) urls.push(url);
    starts.lastIndex = end;
  }
  return urls;
}

function addressFromLine(line) {
  if (wholeLineUrl.test(line)) return line;
  if (localAddress.test(line)) return `http://${line}`;
  if (bareIpv6Address.test(line)) return `http://[${line}]`;
  if (domainAddress.test(line)) return `https://${line}`;
}

function parseLine(line) {
  const url = addressFromLine(line);
  if (url && isValidUrl(url)) return [url];
  if (unsupportedLineScheme.test(line)) return [];
  return extractHttpUrls(line);
}

export function parseUrls(text) {
  const urls = [];
  let skipped = 0;

  for (const rawLine of text.split(/\r\n?|\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    const found = parseLine(line);
    if (!found.length) skipped++;
    // Keep duplicates so a copied list can reopen one tab per line.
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

export function countUrlLines(text) {
  return text ? text.split('\n').length : 0;
}
