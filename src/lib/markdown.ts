/**
 * Turns the source of a docs page into plain Markdown for agents: no imports,
 * no component tags, absolute links.
 *
 * Only MDX constructs, links and images are rewritten. Everything else is copied
 * from the source as written.
 */
import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkMdx from 'remark-mdx';

export const SITE = 'https://docs.giskard.ai';

// Nodes whose children sit inside a line, not on lines of their own
const INLINE_PARENTS = new Set([
	'paragraph',
	'heading',
	'emphasis',
	'strong',
	'delete',
	'link',
	'tableCell',
	'mdxJsxTextElement',
]);

// Parsed Markdown and MDX nodes, loosely typed
type Node = any;

const absolute = (url: string) =>
	url.startsWith('/') && !url.startsWith('//') ? `${SITE}${url}` : url;

/** Remove up to `width` leading spaces from every line but the first. */
const dedent = (text: string, width: number) =>
	text.replace(new RegExp(`\\n {0,${width}}`, 'g'), '\n');

const indent = (text: string, prefix: string) =>
	text.replace(/\n(?!\n)/g, `\n${prefix}`);

const blocks = (parts: string[]) => parts.filter((part) => part.trim()).join('\n\n');

const quote = (text: string) =>
	text
		.split('\n')
		.map((line) => (line ? `> ${line}` : '>'))
		.join('\n');

const listItem = (head: string, body: string) =>
	body ? `- ${head}: ${indent(body, '  ')}` : `- ${head}`;

const decodeEntities = (text: string) =>
	text
		.replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
		.replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
		.replace(/&lt;/g, '<')
		.replace(/&gt;/g, '>')
		.replace(/&quot;/g, '"')
		.replace(/&nbsp;/g, ' ')
		.replace(/&amp;/g, '&');

function attributes(node: Node): Record<string, any> {
	const result: Record<string, any> = {};
	for (const attribute of node.attributes ?? []) {
		if (attribute.type !== 'mdxJsxAttribute') continue;
		const { value } = attribute;
		result[attribute.name] =
			value === null ? true : typeof value === 'string' ? value : value.value;
	}
	return result;
}

export function toMarkdown(source: string, isMdx: boolean): string {
	const processor = unified().use(remarkParse).use(remarkGfm);
	if (isMdx) processor.use(remarkMdx);
	const tree: Node = processor.parse(source);
	// Targets of the raw <a> tags still open
	const openLinks: string[] = [];

	/** Markdown of one node, starting at column zero. */
	function render(node: Node): string {
		switch (node.type) {
			case 'root':
				return blocks(node.children.map(render));
			case 'mdxjsEsm':
				return '';
			case 'mdxFlowExpression':
			case 'mdxTextExpression': {
				// {/* comments */} disappear, {" "} keeps its string
				const literal = node.data?.estree?.body?.[0]?.expression?.value;
				return typeof literal === 'string' ? literal : '';
			}
			case 'mdxJsxFlowElement':
			case 'mdxJsxTextElement':
				return element(node);
			case 'html':
				return rawHtml(node.value);
			case 'link':
				if (!node.url.startsWith('/')) break;
				return `[${node.children.map(render).join('')}](${absolute(node.url)})`;
			case 'definition':
				return `[${node.label}]: ${absolute(node.url)}`;
			case 'image':
				// Local image paths mean nothing outside the repository
				if (/^https?:/.test(node.url)) break;
				return node.alt ?? '';
		}
		return splice(node);
	}

	/** Hand-written HTML in .md pages: keep the text, turn links into Markdown. */
	function rawHtml(value: string): string {
		const attribute = (tag: string, name: string) =>
			decodeEntities(tag.match(new RegExp(`\\b${name}="([^"]*)"`))?.[1] ?? '');
		return value
			.replace(/<!--[\s\S]*?-->/g, '')
			.replace(/<iframe\b[^>]*>(\s*<\/iframe>)?/g, (tag) =>
				`[${attribute(tag, 'title') || 'Embedded content'}](${absolute(attribute(tag, 'src'))})`,
			)
			.replace(/<a\b[^>]*>|<\/a>/g, (tag) => {
				if (tag === '</a>') return `](${openLinks.pop()})`;
				openLinks.push(absolute(attribute(tag, 'href')));
				return '[';
			})
			.replace(/<\/?(span|div|iframe)\b[^>]*>/g, '');
	}

	/** Notebook outputs: the plain text runs are fenced, rich ones already are. */
	function output(children: Node[]): string {
		const parts: string[] = [];
		let first: Node, last: Node;
		const flush = () => {
			if (!first) return;
			const text = source.slice(first.position.start.offset, last.position.end.offset);
			parts.push(`\`\`\`\`text\n${text}\n\`\`\`\``);
			first = undefined;
		};
		for (const child of children) {
			if (child.name === 'pre') {
				flush();
				parts.push(render(child));
			} else {
				first ??= child;
				last = child;
			}
		}
		flush();
		return blocks(parts);
	}

	/** The source of a node, with its children rendered in place. */
	function splice(node: Node): string {
		const { start, end } = node.position;
		let result = '';
		let cursor = start.offset;
		for (const child of node.children ?? []) {
			if (!child.position) continue;
			const from = child.position.start.offset;
			const lineStart = source.lastIndexOf('\n', from - 1) + 1;
			const prefix = source.slice(lineStart, from).replace(/[^>\s]/g, ' ');
			// Only blocks carry the indentation onto their following lines
			const content = INLINE_PARENTS.has(node.type)
				? render(child)
				: indent(render(child), prefix);
			result += source.slice(cursor, from) + content;
			cursor = child.position.end.offset;
		}
		result += source.slice(cursor, end.offset);
		// Leading spaces mean nothing inside a paragraph
		if (node.type === 'paragraph') return result.replace(/\n[ \t]+/g, '\n');
		return dedent(result, start.column - 1);
	}

	function element(node: Node): string {
		const props = attributes(node);
		const isInline = node.type === 'mdxJsxTextElement';
		const children = () =>
			isInline
				? node.children.map(render).join('')
				: blocks(node.children.map(render));
		const titled = (title: string) => blocks([title, children()]);
		const link = (label: string, url: string) => `[${label}](${absolute(url)})`;

		switch (node.name) {
			case null: // fragment
			case 'div':
			case 'span':
			case 'p':
			case 'CardGrid':
			case 'Steps':
			case 'Tabs':
				return children();
			case 'TabItem':
				return titled(`**${props.label}**`);
			case 'LinkCard':
				return listItem(link(props.title, props.href), props.description ?? '');
			case 'Card':
				if (props.title === 'Output') {
					return blocks(['**Output**', output(node.children)]);
				}
				return titled(`**${props.title}**`);
			case 'Aside':
				return quote(titled(`**${props.title ?? props.type ?? 'Note'}**`));
			case 'ToBeDetermined':
				return quote(
					'**To be determined**\n\nThis page is not ready. Someone still needs to write its content.',
				);
			case 'Image':
				// Like Markdown images, only the description survives
				return props.alt ?? '';
			case 'Badge':
				return `(${props.text})`;
			case 'Property': {
				const notes = [`\`${props.type}\``];
				if (props.required) notes.push('required');
				else if (props.defaultValue) notes.push(`default: \`${props.defaultValue}\``);
				return listItem(`\`${props.name}\` (${notes.join(', ')})`, children());
			}
			case 'MethodCard': {
				const returns = props.returnType ? ` → \`${props.returnType}\`` : '';
				return titled(`**\`${props.name}\`**${returns}`);
			}
			case 'TypeTable':
				return titled(`**\`${props.name}\`**`);
			case 'LiteralType':
				return titled(`**\`${props.name}\`** (literal)`);
			case 'LiteralValue':
				return listItem(`\`"${props.name}"\``, children());
			case 'ResourceSection':
				return titled(props.description);
			case 'a':
				return link(children() || props.href, props.href);
			case 'iframe':
				return link(props.title ?? 'Embedded content', props.src);
			case 'code':
				return `\`${children()}\``;
			case 'br':
				return '\n';
			case 'pre': {
				// Notebook outputs: an HTML string with terminal colours
				if (!props['set:html']) return `\`\`\`text\n${children()}\n\`\`\``;
				const html: string = JSON.parse(props['set:html']);
				const text = decodeEntities(html.replace(/<[^>]*>/g, ''));
				return `\`\`\`\`text\n${text.trimEnd()}\n\`\`\`\``;
			}
			default:
				// Fail the build rather than silently drop content
				throw new Error(
					`No Markdown rendering for <${node.name}>: add it to src/lib/markdown.ts`,
				);
		}
	}

	return render(tree).trim() + '\n';
}
