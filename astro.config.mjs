// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import tailwindcss from "@tailwindcss/vite";

import cloudflare from "@astrojs/cloudflare";
import starlight from "@astrojs/starlight";

import mermaid from "astro-mermaid";
import starlightAutoSidebar from "starlight-auto-sidebar";
import starlightImageZoom from "starlight-image-zoom";

export default defineConfig({
    site: 'https://docs.giskard.ai',
    trailingSlash: 'never',
    compressHTML: true,
    markdown: {
        processor: unified(),
    },

    integrations: [
        starlight({
            favicon: '/favicon.ico',
            title: 'Giskard Documentation',
            logo: {
                // Green turtle in both themes: a darker green on the light background
                light: './src/assets/logo_light.svg',
                dark: './src/assets/logo_dark.png',
                alt: 'Giskard',
            },
            customCss: [
                './src/styles/custom.css',
            ],
            social: [
                { label: 'GitHub', href: 'https://github.com/Giskard-AI/giskard-oss', icon: 'github' },
                { label: 'Discord', href: 'https://discord.com/invite/ABvfpbu69R', icon: 'discord' },
            ],
            sidebar: [
                {
                    label: 'Overview',
                    items: [
                        { slug: 'index', label: 'Welcome to Giskard' },
                        { slug: 'start/comparison', label: 'Open Source vs Hub' },
                        { slug: 'start/agent-skills', label: 'Agent Skills' },
                        {
                            label: 'Knowledge Glossary',
                            collapsed: true,
                            items: [{ autogenerate: { directory: 'start/glossary', collapsed: true } }],
                        },
                        { label: 'Contact us ↗', link: 'https://www.giskard.ai/contact', attrs: { target: '_blank' } },
                        { label: 'Blog ↗', link: 'https://www.giskard.ai/knowledge-categories/blog', attrs: { target: '_blank' } },
                    ],
                },
                { slug: 'hub', label: 'Overview' },
                { label: 'Quickstart', items: [{ autogenerate: { directory: 'hub/quickstart' } }] },
                {
                    label: 'Concepts',
                    items: [
                        { label: 'Agents', collapsed: true, items: [{ autogenerate: { directory: 'hub/agents' } }] },
                        { label: 'Audits', collapsed: true, items: [{ autogenerate: { directory: 'hub/audits' } }] },
                        { label: 'Scans', collapsed: true, items: [{ autogenerate: { directory: 'hub/scans' } }] },
                        { label: 'Datasets', collapsed: true, items: [{ autogenerate: { directory: 'hub/datasets' } }] },
                        { label: 'Checks', collapsed: true, items: [{ autogenerate: { directory: 'hub/checks' } }] },
                        { label: 'Evaluations', collapsed: true, items: [{ autogenerate: { directory: 'hub/evaluations' } }] },
                        { label: 'Collaboration', collapsed: true, items: [{ autogenerate: { directory: 'hub/collaboration' } }] },
                    ],
                },
                { label: 'Administration', items: [
                    { label: 'User', collapsed: true, items: [
                        { slug: 'hub/administration/preferences' },
                        { slug: 'hub/administration/notifications' },
                        { slug: 'hub/administration/api-keys' },
                    ] },
                    { label: 'Workspace', collapsed: true, items: [
                        { label: 'Projects', collapsed: true, items: [
                            { slug: 'hub/administration/projects' },
                            { slug: 'hub/administration/projects/settings' },
                            { slug: 'hub/administration/projects/failure-categories' },
                            { slug: 'hub/administration/projects/prompt-presets' },
                        ] },
                        { slug: 'hub/administration/credits' },
                        { slug: 'hub/administration/user-management' },
                        { slug: 'hub/administration/event-log' },
                    ] },
                ] },
                { label: 'Reference', items: [{ autogenerate: { directory: 'hub/reference' } }] },
                {
                    label: 'More',
                    items: [
                        { slug: 'hub/release-notes' },
                        { slug: 'hub/troubleshooting' },
                        { slug: 'hub/support' },
                    ],
                },
                {
                    label: 'Legacy: Hub UI',
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'hub/ui', collapsed: false } }],
                },
                {
                    label: 'Legacy: SDK',
                    collapsed: true,
                    items: [{ autogenerate: { directory: 'hub/sdk', collapsed: false } }],
                },
                {
                    label: 'Get Started',
                    items: [
                        { label: 'Giskard Library', slug: 'oss' },
                        { slug: 'oss/migrate-from-v2', label: 'Migrate from v2 to v3' },
                        { slug: 'oss/contributing', label: 'Contributing' },
                    ]
                },
                {
                    label: 'Solutions',
                    items: [{ autogenerate: { directory: 'oss/solutions', collapsed: false } }],
                },
                {
                    label: 'Scan',
                    items: [{ autogenerate: { directory: 'oss/scan', collapsed: false } }],
                },
                {
                    label: 'Checks',
                    items: [{ autogenerate: { directory: 'oss/checks', collapsed: false } }],
                },
            ],
            routeMiddleware: './src/routeData.ts',
            expressiveCode: {
                themes: ['catppuccin-mocha', 'catppuccin-latte'],
                // Shell blocks get a header only when they have a title, like any other block
                defaultProps: {
                    overridesByLang: {
                        'bash,sh,shell,shellscript,shellsession,console,zsh,powershell,ps,ps1': {
                            frame: 'code',
                        },
                    },
                },
                styleOverrides: {
                    borderRadius: '0.5rem',
                    borderWidth: '1px',
                    borderColor: 'var(--giskard-border)',
                    codeBackground: 'var(--giskard-code-bg)',
                    frames: {
                        shadowColor: 'transparent',
                        editorTabBarBackground: 'var(--giskard-code-header-bg)',
                        editorActiveTabBackground: 'var(--giskard-code-bg)',
                        editorBackground: 'var(--giskard-code-bg)',
                        terminalBackground: 'var(--giskard-code-bg)',
                        editorActiveTabIndicatorTopColor: 'var(--giskard-accent)',
                    },
                },
            },
            lastUpdated: true,
            components: {
                Head: './src/components/Head.astro',
                Header: './src/components/Header.astro',
                Pagination: './src/components/Pagination.astro',
                MarkdownContent: './src/components/MarkdownContent.astro',
                PageTitle: './src/components/PageTitle.astro',
                Sidebar: './src/components/Sidebar.astro',
            },
            plugins: [
                starlightAutoSidebar(),
                starlightImageZoom(),
            ]
        }),
        // One theme for every diagram. Light and dark differences are in custom.css.
        mermaid({
            theme: 'base',
            autoTheme: false,
            mermaidConfig: {
                look: 'classic',
                themeVariables: {
                    fontFamily: 'Osmose, system-ui, sans-serif',
                    fontSize: '15px',
                    primaryColor: '#1F2A2E',
                    primaryTextColor: '#FFFFFF',
                    primaryBorderColor: '#4A5C61',
                    lineColor: '#7C9296',
                },
                flowchart: {
                    useMaxWidth: false,
                    curve: 'basis',
                    nodeSpacing: 32,
                    rankSpacing: 56,
                    padding: 18,
                    wrappingWidth: 160,
                },
            },
        }),
    ],

    vite: {
        plugins: [tailwindcss()],
        optimizeDeps: {
            exclude: ['starlight-auto-sidebar'],
        },
    },

    // Git-based last-updated dates require Node during prerendering.
    adapter: cloudflare({ prerenderEnvironment: 'node' }),
});
