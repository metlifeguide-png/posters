// 소리 파일 표 (games_src/audio_mgr.js 가 소리를 처음 켤 때 읽음)
//  효과음: sfx/<이름>.ogg + .mp3
//  배경음 켜는 법: Lyria 4 WAV 를 bgm/<이름>.ogg(opus) 와 bgm/<이름>.mp3 두 벌로 바꿔 넣고 → 아래 ready 를 true 로
//   · lounge_base 와 lounge_tension 은 같은 길이·같은 빠르기여야 겹쳐도 안 어긋남
//   · 파일 없이 ready 만 true 로 바꾸면 404 오류가 남
window.HOLDEM_AUDIO_SLOTS = {
  sfx: {
    chip:     { ready: true, gain: 0.85 },
    chip_big: { ready: true, gain: 0.90 },
    click:    { ready: true, gain: 0.72 },
    confirm:  { ready: true, gain: 0.82 },
    cancel:   { ready: true, gain: 0.78 },
    menu:     { ready: true, gain: 0.75 },
    locked:   { ready: true, gain: 0.78 },
    card:     { ready: true, gain: 0.85 },
    tick:     { ready: true, gain: 0.72 },
    win_big:  { ready: true, gain: 0.95 },
    win:      { ready: true, gain: 0.90 },
    lose:     { ready: true, gain: 0.82 }
  },
  bgm: {
    lounge_base:    { ready: false, bpm: 92, gain: 0.34 },
    lounge_tension: { ready: false, bpm: 92, gain: 0.34 },
    pet_cozy:       { ready: false, bpm: 84, gain: 0.34 }
  }
};
