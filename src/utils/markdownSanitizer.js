const marked = require('marked');
const sanitizeHtmlLibrary = require('sanitize-html');
const TurndownService = require('turndown');

function sanitizeMarkdownContent(markdownContent){

    // 1. Convert markdown to html
    const convertedHtml = marked.parse(markdownContent);
    console.log("Converted HTML: ", convertedHtml);

    // 2. Sanitize html
    const sanitizedHtml = sanitizeHtmlLibrary(convertedHtml, {
        allowedTags: sanitizeHtmlLibrary.defaults.allowedTags
    });

    console.log("Sanitized HTML: ", sanitizedHtml);

    // 3. convert the sanitized html to markdown
    const turndownService = new TurndownService();
    const sanitizedMarkdown = turndownService.turndown(sanitizedHtml);

    console.log("Converted Final Markdown: ", sanitizedMarkdown);

    return sanitizedMarkdown;
}

module.exports = sanitizeMarkdownContent;