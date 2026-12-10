import type {GetStaticPaths,GetStaticProps} from 'next';
import SectionPage from '../components/SectionPage';
import {sectionPages, type SectionPageData} from '../lib/sections';
export default function PublicSection({data}:{data:SectionPageData}){return <SectionPage data={data}/>;}
export const getStaticPaths:GetStaticPaths=async()=>({paths:Object.keys(sectionPages).map(slug=>({params:{slug}})),fallback:false});
export const getStaticProps:GetStaticProps=async({params})=>({props:{data:sectionPages[String(params?.slug||'')]}});