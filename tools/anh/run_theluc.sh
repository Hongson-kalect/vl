cd /d/Code/Game/tools/anh
until grep -q DONE run_tn.log; do sleep 10; done
for g in nu nam; do for b in I_vo_lam_he_phai J_tieu_cuc_bang_hoi K_luc_lam L_trieu_dinh_quan_doi M_hoang_toc N_le_phuc O_ngoai_toc P_y_doc_duoc Q_ban_cung R_an_si; do GIOI=$g NHANH=$b PYTHONIOENCODING=utf-8 python t89_outfit_v3.py gen cut; done; done
echo DONE
