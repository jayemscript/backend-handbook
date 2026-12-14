import fs from "node:fs";
import path from "node:path";
import MarkdownIt from "markdown-it";
import hljs from "highlight.js/lib/common";

const markdown = new MarkdownIt({ html: false, linkify: true, highlight(code, language) {
  const escaped = (value: string) => value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);
  if (language && hljs.getLanguage(language)) return `<pre class="code-block"><code class="hljs language-${escaped(language)}">${hljs.highlight(code, {language, ignoreIllegals:true}).value}</code></pre>`;
  return `<pre class="code-block"><code>${escaped(code)}</code></pre>`;
}});
const slug = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export type Term = { name:string; slug:string; description:string; why:string; usage:string; example:string; mistakes:string; related:string; html:string };
export type Topic = { title:string; slug:string; summary:string; terms:Term[] };
const contentDir = path.join(process.cwd(), "content");
function parse(file:string):Topic {
  const text=fs.readFileSync(path.join(contentDir,file),"utf8").replace(/\r\n/g,"\n");
  const title=text.match(/^# (.+)$/m)?.[1];
  const rest=text.replace(/^# .+\n+/,"");
  const summary=rest.match(/^(?!\s*#)([\s\S]+?)(?:\n\s*\n|$)/)?.[1]?.replace(/\s+/g," ").trim();
  if(!title||!summary) throw new Error(`${file}: expected a topic heading and one-line summary.`);
  const sections=[...rest.matchAll(/^## (.+)\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)];
  const terms=sections.map((match)=>{
    const name=match[1].trim(), body=match[2].trim();
    const parts=[...body.matchAll(/^### (.+)\n([\s\S]*?)(?=^### |$(?![\s\S]))/gm)];
    const fields=new Map(parts.map((p)=>[p[1].trim().toLowerCase(),p[2].trim()]));
    const description=(fields.get("description")||body.split(/\n\s*\n/)[0]).replace(/\s+/g," ").trim();
    const usage=fields.get("usage")||"";
    const why=fields.get("why it matters")||"";
    const mistakes=fields.get("common mistakes")||"";
    const example=fields.get("example")||"";
    const related=fields.get("related terms")||"";
    const detail=fields.size ? parts.map((p)=>`<section class="prose-section" id="${slug(p[1])}"><h2>${p[1]}</h2>${markdown.render(p[2])}</section>`).join("") : markdown.render(body);
    return {name,slug:slug(name),description,why,usage,example,mistakes,related,html:detail};
  });
  return {title,slug:slug(file.replace(/^\d+-/,"").replace(/\.md$/,"")),summary,terms};
}
export function getTopics():Topic[] {
  const files=fs.readdirSync(contentDir).filter(f=>f.endsWith(".md")).sort((a,b)=>{
    const an=a.match(/^(\d+)-/),bn=b.match(/^(\d+)-/);
    if(an&&bn)return Number(an[1])-Number(bn[1]); if(an)return -1;if(bn)return 1;return a.localeCompare(b);
  });
  const topics=files.map(parse),topicSlugs=new Set<string>();
  for(const topic of topics){if(topicSlugs.has(topic.slug))throw new Error(`Duplicate topic slug: ${topic.slug}`);topicSlugs.add(topic.slug);const seen=new Set<string>();for(const term of topic.terms){if(seen.has(term.slug))throw new Error(`${topic.slug}: duplicate term slug ${term.slug}`);seen.add(term.slug);}}
  return topics;
}
export function termPath(topic:Topic,term:Term){return `/topics/${topic.slug}/${term.slug}/`;}
export function getSearchIndex(){return getTopics().flatMap(topic=>topic.terms.map(term=>({name:term.name,description:term.description,topic:topic.title,href:termPath(topic,term)})));}
export function validateRelatedLinks(){const topics=getTopics(),routes=new Set(topics.flatMap(t=>t.terms.map(x=>termPath(t,x))));for(const topic of topics)for(const term of topic.terms)for(const match of term.related.matchAll(/\]\((\/topics\/[^)#]+\/?)(?:#[^)]+)?\)/g))if(!routes.has(match[1].endsWith("/")?match[1]:`${match[1]}/`))throw new Error(`${topic.slug}/${term.slug}: broken related link ${match[1]}`);}
