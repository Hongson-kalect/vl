"""Hình ĐỨNG trên bản đồ tương tác cho NPC demo: vẽ RIÊNG từng vai, TOÀN THÂN, không mặt, tư thế theo việc (2026-11-18).
Nguồn vai/giới/tuổi: game/data.js (npcLook, roleNames) -> figure_lib/npc_roles.json (sinh bằng node). Ảnh: game/art/figure_gen/<npc>_<seed>.png (768x1152, nền giấy).
Bảng xem kèm tên + vai: game/art/figure_gen/sheet_N.jpg. Chạy: python t114_npc_figures.py [gen|sheet]"""
import os, sys, json, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
D = os.path.dirname(os.path.abspath(__file__)); G = os.path.abspath(D + '/../../game'); OUT = G + '/art/figure_gen'; os.makedirs(OUT, exist_ok=True); os.makedirs(D + '/figure_lib', exist_ok=True)
AGE = {'tre': 'a young adult about 20 years old', 'trung': 'a middle-aged adult about 40 years old', 'gia': 'an elderly person about 65 years old with grey hair'}
GEN = {'nam': 'man', 'nu': 'woman'}
STYLE = ("Style: Chinese ink wash painting, bold black ink brush outlines, muted earthy colours with grey wash shading, plain pale cream paper background, no ground shadow, no floor, no text, no calligraphy, no seal, no signature.")
HEAD = ("Full body character illustration of a single figure: the ENTIRE body from the top of the head to the soles of the feet is visible with a margin around it, centered, ancient Chinese wuxia-period clothing. "
        "The character is FACELESS: the face is a completely blank smooth skin-coloured surface with no eyes, no nose, no mouth, no eyebrows (hair, hat and beard are allowed). ")
# vai -> (mô tả tư thế + trang phục + đạo cụ)
ROLE = {
 'huyen_lenh': 'a district magistrate seated on a wooden official armchair in front-three-quarter view, dark blue-green official robe with a black winged official hat, hands resting on his knees, dignified and slightly greedy posture',
 'su_gia': 'a scheming legal clerk in a plain grey robe, slightly hunched, holding an abacus in one hand and a ledger book in the other, seen in three-quarter view',
 'bo_dau': 'a head constable in a red and black yamen uniform with an iron chain coiled at the belt and a saber at the hip, standing firmly with arms crossed, front three-quarter view',
 'do_dau': 'a garrison commander in leather lamellar armor standing guard, holding a long spear upright beside him, front view',
 'vo_quan_chu': 'a martial arts hall master in a grey-brown martial robe in a deep horse stance performing a straight punch, side view',
 'de_tu_vo_quan': 'a young martial arts disciple in a short martial jacket and trousers performing a high kick, side three-quarter view',
 'thay_thuoc': 'an old physician in a white-grey robe sitting on a low stool taking a patient wrist pulse with two fingers, a medicine chest beside him, three-quarter view',
 'y_nu': 'a young woman healer in a pale green dress standing and grinding herbs in a stone mortar held against her hip, a herb basket at her feet, three-quarter view',
 'hang_thit': 'a burly butcher in a stained leather apron chopping meat on a thick wooden block with a heavy cleaver raised in his hand, side three-quarter view',
 'chu_tiem_gao': 'a plump elderly rice merchant in a silk jacket holding a wooden rice measure scoop, standing beside open rice sacks, three-quarter view',
 'chu_quan_com': 'a cook and food-stall owner in an apron and rolled sleeves stirring a large steaming pot with a long ladle, three-quarter view',
 'tuan_dinh': 'a young town watchman in a plain dark uniform carrying a wooden staff and a hand gong, walking on patrol, three-quarter view',
 'tho_ren': 'a muscular blacksmith in a leather apron striking a glowing red-hot iron bar on an anvil with a heavy hammer, strict side view, sparks flying',
 'chu_tuu_lau': 'an elegant inn-keeper woman in a red and brown dress holding a tray with a wine jug and two cups, front three-quarter view',
 'bang_chu': 'a gang boss in a dark green robe with a teal sash and a long blade strapped on his back, standing with arms crossed and a domineering stance, front three-quarter view',
 'dau_muc_bang': 'a gang lieutenant in a dark short jacket with a teal sash resting a broad saber on his shoulder, swaggering stance, three-quarter view',
 'nhi_dau_trai': 'a bandit second-in-command wearing an eye patch over one eye, fur vest and leather straps, holding a curved blade low, menacing stance, three-quarter view',
 'quan_su_trai': 'a thin bandit strategist in a dark scholar robe holding a feather fan to his chest, one hand behind his back, calculating posture, front three-quarter view',
 'trai_chu': 'a huge bandit chief in heavy fur and armor planting a giant broadsword point-down in the ground with both hands on the hilt, towering stance, front view',
 'chu_tap_hoa': 'an elderly grocery shop owner in a simple robe behind a small wooden counter holding a hand scale, shelves of jars behind, front view',
 'ba_ban_ruou': 'an older village woman wine seller carrying a clay wine jar on her hip with a ladle in the other hand, apron, three-quarter view',
 'thay_thuoc_nam': 'an old herbalist with a herb basket on his back and a walking stick, holding a bundle of dried herbs, slightly stooped, three-quarter view',
 'chu_tiem_ngoc': 'a young woman jade shop owner in a light blue dress holding a jade bangle up to the light, front three-quarter view',
 'tre_bui_doi': 'a ragged street urchin teenager in torn clothes crouching with one hand reaching out stealthily, barefoot, side three-quarter view',
 'ba_lang': 'an old village healer woman in a plain patched jacket holding a bundle of herbs and a bamboo stick, stooped, three-quarter view',
 'phu_ho': 'a rich fat landlord in a gold-embroidered robe counting coins on an abacus held in front of him, round belly, front three-quarter view',
 'ho_vien': 'a household guard captain in a black short jacket holding a wooden staff beside him, standing at attention, front view',
 'khat_cai_truong_lao': 'an old beggar-clan elder in a patched robe leaning on a bamboo staff, holding a chipped begging bowl, nine-fingered hand, three-quarter view',
 'tieu_dau': 'an escort-agency master in a navy jacket with a teal sash holding a tall escort banner pole in one hand and resting the other on a sword at his hip, front three-quarter view',
}


def dump():
    js = subprocess.run(['node', '-e', "const W=require('../../game/data.js');const o=W.npcs.map(n=>({id:n.id,name:n.name,fac:n.fac,look:W.npcLook[n.id],roleName:W.roleNames[W.npcLook[n.id].role]}));console.log(JSON.stringify(o))"], cwd=D, capture_output=True, text=True, encoding='utf-8').stdout
    d = json.loads(js); json.dump(d, open(D + '/figure_lib/npc_roles.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1); return d


def prompt(n):
    lk = n['look']; return HEAD + f"The figure is {AGE[lk['age']]}, a {GEN[lk['g']]}: {ROLE[lk['role']]}.\n\n" + STYLE


def gen_all():
    from comfy import gen
    for n in dump():
        for sd in (3, 7):
            p = f"{OUT}/{n['id']}_{sd}.png"
            if os.path.exists(p): continue
            gen(prompt(n), 768, 1152, sd).save(p); print('ok', n['id'], sd, flush=True)
    print('DONE')


def sheets():
    from PIL import Image, ImageDraw, ImageFont
    d = json.load(open(D + '/figure_lib/npc_roles.json', encoding='utf-8')); FN = 'C:/Windows/Fonts/arial.ttf'; F = ImageFont.truetype(FN, 15); FB = ImageFont.truetype('C:/Windows/Fonts/arialbd.ttf', 16)
    W_, H_ = 200, 300; per = 6; AG = {'tre': 'trẻ', 'trung': 'trung niên', 'gia': 'già'}; GE = {'nam': 'nam', 'nu': 'nữ'}
    for si in range(0, len(d), per):
        part = d[si:si + per]; S = Image.new('RGB', (3 * (2 * W_ + 14), 2 * (H_ + 46)), 'white'); dr = ImageDraw.Draw(S)
        for k, n in enumerate(part):
            cx, cy = (k % 3) * (2 * W_ + 14), (k // 3) * (H_ + 46); lk = n['look']
            for j, sd in enumerate((3, 7)):
                p = f"{OUT}/{n['id']}_{sd}.png"
                if os.path.exists(p): S.paste(Image.open(p).convert('RGB').resize((W_, H_)), (cx + j * (W_ + 2), cy + 40))
            dr.text((cx + 3, cy + 2), n['name'], fill='black', font=FB); dr.text((cx + 3, cy + 21), f"{n['roleName']} · {GE[lk['g']]}, {AG[lk['age']]}", fill=(150, 30, 20), font=F)
        S.save(f"{OUT}/sheet_{si // per + 1}.jpg", quality=86)
    print('bảng:', (len(d) + per - 1) // per)


if __name__ == '__main__':
    if sys.argv[1:] == ['sheet']: sheets()
    else: gen_all()
