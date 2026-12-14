'use client';
import {useEffect,useRef,useState} from 'react';
import {readProgress,saveProgress} from '../../lib/progress';
import type {AuthorizedVideo} from '../../lib/playback';
export default function Player({video,onClose}:{video:AuthorizedVideo;onClose:()=>void}){
const ref=useRef<HTMLVideoElement>(null);const [error,E]=useState(false);
const persist=()=>{const v=ref.current;if(v)saveProgress(video.id,v.currentTime,v.duration)};
useEffect(()=>{const listener=(e:KeyboardEvent)=>{if(e.key==='Escape'){persist();onClose()}};window.addEventListener('keydown',listener);return()=>window.removeEventListener('keydown',listener)},[video.id,onClose]);
return <div className="overlay" role="dialog" aria-modal="true" aria-label={video.title}><button autoFocus onClick={()=>{persist();onClose()}}>Close ×</button><h2>{video.title}</h2><video ref={ref} controls playsInline autoPlay src={video.url} onError={()=>E(true)} onLoadedMetadata={e=>{const v=e.currentTarget;const p=readProgress().find(p=>p.id===video.id);if(p&&p.seconds<v.duration*.95)v.currentTime=p.seconds}} onPause={persist} onTimeUpdate={persist} onEnded={persist}/>{error&&<p role="alert">Video unavailable. Please try again later.</p>}<p>{video.rights}</p></div>
}