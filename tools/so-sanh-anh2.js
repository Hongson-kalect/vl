// Sinh ảnh so sánh model qua ComfyUI API. Chạy: node tools/so-sanh-anh.js
const H = 'http://127.0.0.1:8188';
const THEME = {
  chandung: 'a wuxia ancient chinese town constable, middle-aged man, stern face, short beard, dark blue official robe with belt, black cloth cap, upper body portrait, looking at viewer, ink wash painting style, chinese ink painting, soft muted colors, paper texture, plain pale background',
  canh: 'ancient chinese wuxia scene, a lone swordsman standing on a stone bridge over a misty river at dawn, old town with wooden buildings and lanterns in background, ink wash painting style, chinese ink painting, muted colors, atmospheric, wide shot',
};
const NEG = 'lowres, bad anatomy, bad hands, text, watermark, signature, blurry, modern clothes, nsfw, extra fingers';
const SEED = 20260101;
const sleep = ms => new Promise(r => setTimeout(r, ms));

function ckpt(name, prompt, w, h, prefix) {
  return { 1: { class_type: 'CheckpointLoaderSimple', inputs: { ckpt_name: name } },
    2: { class_type: 'CLIPTextEncode', inputs: { text: 'masterpiece, best quality, ' + prompt, clip: ['1', 1] } },
    3: { class_type: 'CLIPTextEncode', inputs: { text: NEG, clip: ['1', 1] } },
    4: { class_type: 'EmptyLatentImage', inputs: { width: w, height: h, batch_size: 1 } },
    5: { class_type: 'KSampler', inputs: { model: ['1', 0], positive: ['2', 0], negative: ['3', 0], latent_image: ['4', 0], seed: SEED, steps: 28, cfg: 5.5, sampler_name: 'euler_ancestral', scheduler: 'normal', denoise: 1 } },
    6: { class_type: 'VAEDecode', inputs: { samples: ['5', 0], vae: ['1', 2] } },
    7: { class_type: 'SaveImage', inputs: { images: ['6', 0], filename_prefix: prefix } } };
}
function anima(name, prompt, w, h, prefix) {
  return { 1: { class_type: 'UNETLoader', inputs: { unet_name: name, weight_dtype: 'default' } },
    2: { class_type: 'CLIPLoader', inputs: { clip_name: 'qwen_3_06b_base.safetensors', type: 'stable_diffusion' } },
    3: { class_type: 'VAELoader', inputs: { vae_name: 'qwen_image_vae.safetensors' } },
    4: { class_type: 'CLIPTextEncode', inputs: { text: 'masterpiece, best quality, ' + prompt, clip: ['2', 0] } },
    5: { class_type: 'CLIPTextEncode', inputs: { text: NEG, clip: ['2', 0] } },
    6: { class_type: 'EmptySD3LatentImage', inputs: { width: w, height: h, batch_size: 1 } },
    7: { class_type: 'KSampler', inputs: { model: ['1', 0], positive: ['4', 0], negative: ['5', 0], latent_image: ['6', 0], seed: SEED, steps: 30, cfg: 4.5, sampler_name: 'er_sde', scheduler: 'simple', denoise: 1 } },
    8: { class_type: 'VAEDecode', inputs: { samples: ['7', 0], vae: ['3', 0] } },
    9: { class_type: 'SaveImage', inputs: { images: ['8', 0], filename_prefix: prefix } } };
}
function flux2(prompt, w, h, prefix, lora) {
  let m = ['1', 0]; const g = {
    1: { class_type: 'UNETLoader', inputs: { unet_name: 'flux-2-klein-4b-fp8.safetensors', weight_dtype: 'default' } },
    2: { class_type: 'CLIPLoader', inputs: { clip_name: 'qwen_3_4b.safetensors', type: 'flux2' } },
    3: { class_type: 'VAELoader', inputs: { vae_name: 'flux2-vae.safetensors' } } };
  if (lora) { g[10] = { class_type: 'LoraLoaderModelOnly', inputs: { model: m, lora_name: lora, strength_model: 1 } }; m = ['10', 0]; }
  Object.assign(g, {
    4: { class_type: 'CLIPTextEncode', inputs: { text: prompt, clip: ['2', 0] } },
    5: { class_type: 'BasicGuider', inputs: { model: m, conditioning: ['4', 0] } },
    6: { class_type: 'EmptyFlux2LatentImage', inputs: { width: w, height: h, batch_size: 1 } },
    7: { class_type: 'Flux2Scheduler', inputs: { steps: 4, width: w, height: h } },
    8: { class_type: 'KSamplerSelect', inputs: { sampler_name: 'euler' } },
    9: { class_type: 'RandomNoise', inputs: { noise_seed: SEED } },
    11: { class_type: 'SamplerCustomAdvanced', inputs: { noise: ['9', 0], guider: ['5', 0], sampler: ['8', 0], sigmas: ['7', 0], latent_image: ['6', 0] } },
    12: { class_type: 'VAEDecode', inputs: { samples: ['11', 0], vae: ['3', 0] } },
    13: { class_type: 'SaveImage', inputs: { images: ['12', 0], filename_prefix: prefix } } });
  return g;
}

const jobs = [];
const S = ', ink wash painting style, chinese ink painting, muted colors, paper texture';
const T2 = {
  bodau: ['a wuxia ancient chinese town constable, tough middle-aged man, stern face, short beard, dark blue official uniform with broad belt, saber at waist, black cloth cap, upper body portrait' + S, 0],
  thaylang: ['an ancient chinese female village doctor, gentle young woman, hair in bun with wooden hairpin, simple pale green robe, holding herbs, upper body portrait' + S, 0],
  lao: ['an ancient chinese old martial arts master, white long beard, white hair topknot, grey daoist robe, wise calm eyes, upper body portrait' + S, 0],
  thuong: ['an ancient chinese wealthy merchant, plump middle-aged man, silk brown robe with gold patterns, small round hat, smiling, upper body portrait' + S, 0],
  hiep: ['a wuxia young female swordswoman, black ponytail, red and black martial outfit, sword on back, determined look, upper body portrait' + S, 0],
  phocho: ['ancient chinese market street town scene, wooden shops with banners, vendors, crowd, lanterns, daytime, wuxia' + S, 1],
  tuulau: ['ancient chinese wuxia tavern interior, wooden tables, hanging lanterns, swordsmen drinking wine, warm light' + S, 1],
  duel: ['two wuxia swordsmen dueling on rooftops at night under full moon, flowing robes, dynamic action, ancient chinese town' + S, 1],
};
const sizes = [[832, 1216], [1216, 832]];
for (const k of Object.keys(T2)) {
  const [p, o] = T2[k], [w, h] = sizes[o];
  const a = `cmp2/${k}_hassaku`, b = `cmp2/${k}_flux2`, c = `cmp2/${k}_flux2_vector`;
  jobs.push([a, ckpt('illu-2D-hassakuXLIllustrious_v34.safetensors', p, w, h, a)]);
  jobs.push([b, flux2(p, w, h, b)]);
  jobs.push([c, flux2(p, w, h, c, 'flux2klein\\SimpleFineVector_F2K4B_v1.safetensors')]);
}

(async () => {
  const only = process.argv[2];
  for (const [name, g] of jobs) {
    if (only && !name.includes(only)) continue;
    const r = await fetch(H + '/prompt', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: g }) });
    const j = await r.json();
    if (!j.prompt_id) { console.log('LỖI', name, JSON.stringify(j).slice(0, 400)); continue; }
    const t0 = Date.now();
    for (;;) {
      await sleep(2000);
      const h = await (await fetch(H + '/history/' + j.prompt_id)).json(), e = h[j.prompt_id];
      if (e && e.status && (e.status.completed || e.status.status_str === 'error')) {
        console.log(e.status.status_str === 'error' ? 'LỖI chạy ' + name + ' ' + JSON.stringify(e.status.messages.slice(-1)).slice(0, 400) : 'xong ' + name + ' ' + ((Date.now() - t0) / 1000).toFixed(0) + 's');
        break;
      }
      if (Date.now() - t0 > 300000) { console.log('quá giờ', name); break; }
    }
  }
})();
