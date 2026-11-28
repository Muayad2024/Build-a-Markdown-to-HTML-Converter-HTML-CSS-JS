const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  let markdown = markdownInput.value;

  // 1. Convert Images: ![alt-text](image-source)
  // Regex explanation: Match ![ followed by text (no ]), then ]( , then URL (no )), then )
  markdown = markdown.replace(/!\[([^\]]+)\]\(([^)]+)\)/g, '<img alt="$1" src="$2">');

  // 2. Convert Links: [link text](URL)
  // Regex explanation: Match [ followed by text (no ]), then ](, then URL (no )), then )
  markdown = markdown.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');

  // 3. Convert Headings: #, ##, ###
  // ^\s* ensures only spaces can appear before the #
  // \s+ requires at least one space after the #
  // (.+) captures the rest of the line as the heading text
  markdown = markdown.replace(/^\s*#\s+(.+)$/gm, '<h1>$1</h1>');
  markdown = markdown.replace(/^\s*##\s+(.+)$/gm, '<h2>$1</h2>');
  markdown = markdown.replace(/^\s*###\s+(.+)$/gm, '<h3>$1</h3>');

  // 4. Convert Blockquotes: > quote
  // ^\s* ensures only spaces can appear before the >
  // \s+ requires a space after the >
  markdown = markdown.replace(/^\s*>\s+(.+)$/gm, '<blockquote>$1</blockquote>');

  // 5. Convert Bold text: **text** or __text__
  // ([^]+?) captures the inner text non-greedily
  markdown = markdown.replace(/(\*\*|__)(.*?)\1/g, '<strong>$2</strong>');

  // 6. Convert Italic text: *text* or _text_
  // ([^]+?) captures the inner text non-greedily
  markdown = markdown.replace(/(\*|_)(.*?)\1/g, '<em>$2</em>');

  return markdown;
}

// Listen for the 'input' event on the textarea
markdownInput.addEventListener("input", () => {
  const htmlResult = convertMarkdown();
  
  // Display the raw HTML string
  htmlOutput.innerText = htmlResult;
  
  // Render the HTML in the preview pane
  preview.innerHTML = htmlResult;
});