import type { APIRoute, GetStaticPaths } from 'astro';
import { llmsTxt, type Section } from '../../lib/llms';

export const prerender = true;

export const getStaticPaths = (() =>
	['hub', 'oss'].map((section) => ({ params: { section } }))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ params }) => llmsTxt(params.section as Section);
