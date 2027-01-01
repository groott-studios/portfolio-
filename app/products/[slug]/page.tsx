import {notFound} from 'next/navigation';
import {products} from '../../../lib/content';
export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export default async function Product({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=products.find(x=>x.slug===slug);if(!p)notFound();return <main><section><a href="/#products">← All products</a><div className="eyebrow">PRODUCT / {p.price}</div><h1>{p.title}</h1><img className="detail" src={p.image} alt={p.title}/><p>{p.description}</p><ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul><a className="cta" href="/#contact">Inquire about product ↗</a></section></main>}
