"""Fit the approved conversational voice to the existing, unchanged video stream.

Inputs are the downloaded speech and its word timings. Does not generate speech,
render frames, alter the storyboard/captions, or touch the website animation.
"""
from pathlib import Path
import hashlib, json, re, shutil, subprocess

ROOT=Path(__file__).resolve().parents[2]
WORK=ROOT/'video-production'
FILM=ROOT/'public/media/vcampus-explainer-60s.mp4'
SOURCE=WORK/'narration-jennifer-source.wav'
MANIFEST=WORK/'narration-upgrade.json'

def sha(path): return hashlib.sha256(path.read_bytes()).hexdigest()
def run(args): return subprocess.run(args,check=True,capture_output=True,text=True)
def stream_hash(path):
    return run(['ffmpeg','-v','error','-i',str(path),'-map','0:v:0','-c','copy','-f','hash','-hash','sha256','-']).stdout.strip()
def normalize(text): return ''.join(re.findall('[a-z0-9]+',text.lower()))

def main():
    manifest=json.loads(MANIFEST.read_text(encoding='utf8'))
    story=json.loads((ROOT/'scripts/video/story.json').read_text(encoding='utf8'))
    provider=json.loads((WORK/'natural-narration-provider.json').read_text(encoding='utf8'))
    if manifest.get('status')=='complete':
        raise RuntimeError('Narration replacement is already complete. Restore the backup explicitly before reapplying.')
    assert sha(FILM)==manifest['original_mp4_sha256'],'The film changed after the upgrade was prepared.'
    assert sha(ROOT/'scripts/video/story.json')==manifest['story_sha256'],'The storyboard changed.'
    assert sha(ROOT/'src/components/journey-experiment.jsx')==manifest['journey_sha256'],'The original journey changed.'
    groups=[];group=[]
    for token in provider['word_timestamps']:
        word=token['word']
        if word.startswith('<break'):
            if group:groups.append(group);group=[]
        elif not word.startswith('<'):group.append(token)
    if group:groups.append(group)
    assert len(groups)==len(story)==11,'Unexpected speech segment count.'
    filters=[];timing=[];start=0
    for i,(scene,words) in enumerate(zip(story,groups)):
        assert normalize(' '.join(w['word'] for w in words))==normalize(scene['narration']),f'Script mismatch in scene {i+1}'
        source_start=max(0,words[0]['start']-.06)
        source_end=min(provider['duration'],words[-1]['end']+.08)
        source_length=source_end-source_start
        # Preserve internal breaths/intonation; remove only inter-scene gaps and
        # use a small, pitch-preserving correction on lines exceeding their slot.
        available=scene['duration']-.24
        tempo=max(1,source_length/available)
        assert tempo<=1.15,f'Scene {i+1} needs excessive speed: {tempo:.3f}'
        filters.append(f'[0:a]atrim=start={source_start:.6f}:end={source_end:.6f},asetpts=PTS-STARTPTS,atempo={tempo:.8f},aresample=48000,afade=t=in:d=0.01,afade=t=out:st={source_length/tempo-.015:.6f}:d=0.015,adelay=120:all=1,apad,atrim=0:{scene["duration"]},asetpts=PTS-STARTPTS[a{i}]')
        timing.append({'scene':i+1,'kind':scene['kind'],'timeline_start':start,'timeline_end':start+scene['duration'],'source_start':source_start,'source_end':source_end,'tempo':tempo,'leading_pause_seconds':.12,'trailing_pause_seconds':scene['duration']-.12-source_length/tempo})
        start+=scene['duration']
    assert start==60
    filters.append(''.join(f'[a{i}]' for i in range(11))+'concat=n=11:v=0:a=1,loudnorm=I=-17:TP=-1.5:LRA=9,aresample=48000,apad,atrim=0:60[out]')
    voice=WORK/'narration-natural-aligned.wav'
    run(['ffmpeg','-v','error','-y','-i',str(SOURCE),'-filter_complex',';'.join(filters),'-map','[out]','-ar','48000','-ac','2',str(voice)])
    candidate=WORK/'vcampus-explainer-natural.mp4'
    run(['ffmpeg','-v','error','-y','-i',str(FILM),'-i',str(voice),'-map','0:v:0','-map','1:a:0','-c:v','copy','-c:a','aac','-b:a','192k','-map_metadata','0','-metadata:s:a:0','language=eng','-t','60','-movflags','+faststart',str(candidate)])
    after=stream_hash(candidate)
    assert after==manifest['video_packet_hash'],'Video stream is not bit-identical.'
    meta=json.loads(run(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(candidate)]).stdout)
    video=next(s for s in meta['streams'] if s['codec_type']=='video')
    audio=next(s for s in meta['streams'] if s['codec_type']=='audio')
    assert video['width']==1920 and video['height']==1080 and video['nb_frames']=='1440'
    assert float(video['duration'])==float(audio['duration'])==60
    run(['ffmpeg','-v','error','-i',str(candidate),'-f','null','NUL'])
    levels=run(['ffmpeg','-hide_banner','-i',str(candidate),'-vn','-af','volumedetect','-f','null','NUL']).stderr
    peak=float(re.search(r'max_volume: ([-.0-9]+) dB',levels)[1])
    assert peak<0,'Audio clipping detected.'
    # The backup has been retained; promote only after all media checks pass.
    try:
        candidate.replace(FILM)
    except PermissionError:
        # Windows media readers can allow writes while denying file replacement.
        # Retain the verified candidate and the original backup in that case.
        shutil.copyfile(candidate,FILM)
        assert sha(candidate)==sha(FILM),'The copied film does not match the verified candidate.'
    manifest.update(status='complete',engine='orca',voice='Jennifer - Smooth & Warm',speech_request_id=provider['request_id'],source_duration_seconds=provider['duration'],final_duration_seconds=60,max_tempo=max(x['tempo'] for x in timing),peak_db=peak,video_packet_hash_after=after,visual_stream_identical=True,journey_unchanged=sha(ROOT/'src/components/journey-experiment.jsx')==manifest['journey_sha256'],script_unchanged=sha(ROOT/'scripts/video/story.json')==manifest['story_sha256'],final_mp4_sha256=sha(FILM),timing=timing,media=meta)
    MANIFEST.write_text(json.dumps(manifest,indent=2),encoding='utf8')
    print(json.dumps({k:manifest[k] for k in ['status','voice','engine','final_duration_seconds','max_tempo','peak_db','visual_stream_identical','journey_unchanged','script_unchanged']},indent=2))

if __name__=='__main__':main()
