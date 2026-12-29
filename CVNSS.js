/*
 * CVNSS Bijective Codec — Single-File Embeddable Edition
 * Version: 5.1.0-embed
 * License: MIT
 *
 * Embed:
 *   <script src="cvnss5.1.embed.js"></script>
 *   → window.CVNSS (primary bijective API)
 *   → window.CVNSSConverter (legacy-compatible API)
 *
 * Node:
 *   const CVNSS = require("./cvnss5.1.embed.js");
 *
 * Contract:
 *   decode(encode(t)) === t   for all canonical Vietnamese t
 *   encode(decode(c)) === c   for all valid codes c
 *   Zero silent overwrites (collision detected at build time)
 *   Strict mode preserves Unicode variants via '~' marker
 */
(function (root) {
  "use strict";

  // =========================================================================
  // CONFIG
  // =========================================================================
  const VERSION = "5.1.0-embed";
  const VARIANT_MARKER = "~";
  const VERIFY_ON_INIT = false; // set true for dev, false for prod

  // =========================================================================
  // DATA — Format: [cqn, code] where code = cvn = cvss (verified for dataset)
  // =========================================================================
  const BASE_ROWS = [
    ["a","a"],["à","al"],["ả","az"],["ã","as"],["á","aj"],["ạ","ar"],
    ["oa","oa"],["òa","oal"],["ỏa","oaz"],["õa","oas"],["óa","oaj"],["ọa","oar"],
    ["oà","oal"],["oả","oaz"],["oã","oas"],["oá","oaj"],["oạ","oar"],
    ["oác","osj"],["oạc","osr"],["oách","oakj"],["oạch","oakr"],
    ["oai","ojp"],["oài","ojl"],["oải","ojz"],["oãi","ojs"],["oái","ojj"],["oại","ojr"],
    ["oao","owp"],["oào","owl"],["oảo","owz"],["oão","ows"],["oáo","owj"],["oạo","owr"],
    ["oáp","ofj"],["oạp","ofr"],["oát","odj"],["oạt","odr"],
    ["oắt","adx"],["oặt","adh"],["oắc","asx"],["oặc","ash"],
    ["oăn","alo"],["oằn","alk"],["oẳn","alv"],["oẵn","alw"],["oắn","alx"],["oặn","alh"],
    ["oăm","avo"],["oằm","avk"],["oẳm","avv"],["oẵm","avw"],["oắm","avx"],["oặm","avh"],
    ["oăng","azo"],["oằng","azk"],["oẳng","azv"],["oẵng","azw"],["oắng","azx"],["oặng","azh"],
    ["oay","ajp"],["oày","ajl"],["oảy","ajz"],["oãy","ajs"],["oáy","ajj"],["oạy","ajr"],
    ["ác","ac"],["ạc","acr"],["ách","akj"],["ạch","akr"],
    ["ai","ai"],["ài","ail"],["ải","aiz"],["ãi","ais"],["ái","aij"],["ại","air"],
    ["am","am"],["àm","aml"],["ảm","amz"],["ãm","ams"],["ám","amj"],["ạm","amr"],
    ["an","an"],["àn","anl"],["ản","anz"],["ãn","ans"],["án","anj"],["ạn","anr"],
    ["oan","olp"],["oàn","oll"],["oản","olz"],["oãn","ols"],["oán","olj"],["oạn","olr"],
    ["oanh","oahp"],["oành","oahl"],["oảnh","oahz"],["oãnh","oahs"],["oánh","oahj"],["oạnh","oahr"],
    ["ang","agp"],["àng","agl"],["ảng","agz"],["ãng","ags"],["áng","agj"],["ạng","agr"],
    ["oang","ozp"],["oàng","ozl"],["oảng","ozz"],["oãng","ozs"],["oáng","ozj"],["oạng","ozr"],
    ["anh","ahp"],["ành","ahl"],["ảnh","ahz"],["ãnh","ahs"],["ánh","ahj"],["ạnh","ahr"],
    ["ao","ao"],["ào","aol"],["ảo","aoz"],["ão","aos"],["áo","aoj"],["ạo","aor"],
    ["áp","ap"],["ạp","apr"],["át","at"],["ạt","atr"],
    ["au","au"],["àu","aul"],["ảu","auz"],["áu","auj"],["ạu","aur"],
    ["ay","ay"],["ày","ayl"],["ảy","ayz"],["ãy","ays"],["áy","ayj"],["ạy","ayr"],
    ["ắc","acx"],["ặc","ach"],
    ["ăm","amo"],["ằm","amk"],["ẳm","amv"],["ẵm","amw"],["ắm","amx"],["ặm","amh"],
    ["ăn","ano"],["ằn","ank"],["ẳn","anv"],["ẵn","anw"],["ắn","anx"],["ặn","anh"],
    ["ăng","ago"],["ằng","agk"],["ẳng","agv"],["ẵng","agw"],["ắng","agx"],["ặng","agh"],
    ["ắp","apx"],["ặp","aph"],["ắt","atx"],["ặt","ath"],
    ["ấc","acb"],["ậc","acf"],
    ["âm","amy"],["ầm","amd"],["ẩm","amq"],["ẫm","amg"],["ấm","amb"],["ậm","amf"],
    ["ân","any"],["ần","and"],["ẩn","anq"],["ẫn","ang"],["ấn","anb"],["ận","anf"],
    ["âng","agy"],["ầng","agd"],["ẩng","agq"],["ẫng","agg"],["ấng","agb"],["ậng","agf"],
    ["uân","aly"],["uần","ald"],["uẩn","alq"],["uẫn","alg"],["uấn","alb"],["uận","alf"],
    ["uâng","azy"],["uầng","azd"],["uẩng","azq"],["uẫng","azg"],["uấng","azb"],["uậng","azf"],
    ["ấp","apb"],["ập","apf"],["ất","atb"],["ật","atf"],
    ["uất","adb"],["uật","adf"],
    ["âu","auy"],["ầu","aud"],["ẩu","auq"],["ẫu","aug"],["ấu","aub"],["ậu","auf"],
    ["ây","ayy"],["ầy","ayd"],["ẩy","ayq"],["ẫy","ayg"],["ấy","ayb"],["ậy","ayf"],
    ["uây","ajy"],["uầy","ajd"],["uẩy","ajq"],["uẫy","ajg"],["uấy","ajb"],["uậy","ajf"],
    ["e","e"],["è","el"],["ẻ","ez"],["ẽ","es"],["é","ej"],["ẹ","er"],
    ["oe","oe"],["òe","oel"],["ỏe","oez"],["õe","oes"],["óe","oej"],["ọe","oer"],
    ["éc","ec"],["ẹc","ecr"],
    ["em","em"],["èm","eml"],["ẻm","emz"],["ẽm","ems"],["ém","emj"],["ẹm","emr"],
    ["en","en"],["èn","enl"],["ẻn","enz"],["ẽn","ens"],["én","enj"],["ẹn","enr"],
    ["oen","elp"],["oèn","ell"],["oẻn","elz"],["oẽn","els"],["oén","elj"],["oẹn","elr"],
    ["eng","egp"],["èng","egl"],["ẻng","egz"],["ẽng","egs"],["éng","egj"],["ẹng","egr"],
    ["eo","eo"],["èo","eol"],["ẻo","eoz"],["ẽo","eos"],["éo","eoj"],["ẹo","eor"],
    ["oeo","ewp"],["oèo","ewl"],["oẻo","ewz"],["oẽo","ews"],["oéo","ewj"],["oẹo","ewr"],
    ["ép","ep"],["ẹp","epr"],["ét","et"],["ẹt","etr"],
    ["oét","edj"],["oẹt","edr"],
    ["ê","ey"],["ề","ed"],["ể","eq"],["ễ","eg"],["ế","eb"],["ệ","ef"],
    ["uê","uey"],["uề","ued"],["uể","ueq"],["uễ","ueg"],["uế","ueb"],["uệ","uef"],
    ["ếch","ekb"],["ệch","ekf"],["uếch","uekb"],["uệch","uekf"],
    ["êm","emy"],["ềm","emd"],["ểm","emq"],["ễm","emg"],["ếm","emb"],["ệm","emf"],
    ["ên","eny"],["ền","end"],["ển","enq"],["ễn","eng"],["ến","enb"],["ện","enf"],
    ["ênh","ehy"],["ềnh","ehd"],["ểnh","ehq"],["ễnh","ehg"],["ếnh","ehb"],["ệnh","ehf"],
    ["uênh","uehy"],["uềnh","uehd"],["uểnh","uehq"],["uễnh","uehg"],["uếnh","uehb"],["uệnh","uehf"],
    ["ếp","epb"],["ệp","epf"],["ết","etb"],["ệt","etf"],
    ["êu","euy"],["ều","eud"],["ểu","euq"],["ễu","eug"],["ếu","eub"],["ệu","euf"],
    ["i","i"],["ì","il"],["ỉ","iz"],["ĩ","is"],["í","ij"],["ị","ir"],
    ["uy","y"],["ùy","yl"],["ủy","yz"],["ũy","ys"],["úy","yj"],["ụy","yr"],
    ["uỳ","yl"],["uỷ","yz"],["uỹ","ys"],["uý","yj"],["uỵ","yr"],
    ["ia","ia"],["ìa","ial"],["ỉa","iaz"],["ĩa","ias"],["ía","iaj"],["ịa","iar"],
    ["uya","ya"],["íc","ic"],["ích","ikj"],["ịch","ikr"],
    ["uých","ykj"],["uỵch","ykr"],
    ["iếc","isb"],["iệc","isf"],
    ["iêm","ivy"],["iềm","ivd"],["iểm","ivq"],["iễm","ivg"],["iếm","ivb"],["iệm","ivf"],
    ["iên","ily"],["iền","ild"],["iển","ilq"],["iễn","ilg"],["iến","ilb"],["iện","ilf"],
    ["uyên","yly"],["uyền","yld"],["uyển","ylq"],["uyễn","ylg"],["uyến","ylb"],["uyện","ylf"],
    ["iêng","izy"],["iềng","izd"],["iểng","izq"],["iễng","izg"],["iếng","izb"],["iệng","izf"],
    ["iếp","ifb"],["iệp","iff"],["iết","idb"],["iệt","idf"],
    ["uyết","ydb"],["uyệt","ydf"],
    ["iêu","iwy"],["iều","iwd"],["iểu","iwq"],["iễu","iwg"],["iếu","iwb"],["iệu","iwf"],
    ["yêt","idy"],["yệt","idf"],
    ["yên","ily"],["yền","ild"],["yển","ilq"],["yễn","ilg"],["yến","ilb"],["yện","ilf"],
    ["yêm","ivy"],["yềm","ivd"],["yểm","ivq"],["yễm","ivg"],["yếm","ivb"],["yệm","ivf"],
    ["yêng","izy"],["yềng","izd"],["yểng","izq"],["yễng","izg"],["yếng","izb"],["yệng","izf"],
    ["yêu","iwy"],["yều","iwd"],["yểu","iwq"],["yễu","iwg"],["yếu","iwb"],["yệu","iwf"],
    ["im","im"],["ìm","iml"],["ỉm","imz"],["ĩm","ims"],["ím","imj"],["ịm","imr"],
    ["in","in"],["ìn","inl"],["ỉn","inz"],["ĩn","ins"],["ín","inj"],["ịn","inr"],
    ["inh","ihp"],["ình","ihl"],["ỉnh","ihz"],["ĩnh","ihs"],["ính","ihj"],["ịnh","ihr"],
    ["uynh","yhp"],["uỳnh","yhl"],["uỷnh","yhz"],["uỹnh","yhs"],["uýnh","yhj"],["uỵnh","yhr"],
    ["íp","ip"],["ịp","ipr"],["uýp","yp"],["uỵp","ypr"],
    ["ít","it"],["ịt","itr"],["uýt","yt"],["uỵt","ytr"],
    ["iu","iu"],["ìu","iul"],["ỉu","iuz"],["ĩu","ius"],["íu","iuj"],["ịu","iur"],
    ["uyu","yu"],["uỳu","yul"],["uỷu","yuz"],["uỹu","yus"],["uýu","yuj"],["uỵu","yur"],
    ["uỳn","ynl"],["uỷn","ynz"],["uỹn","yns"],["uýn","ynj"],["uỵn","ynr"],
    ["o","o"],["ò","ol"],["ỏ","oz"],["õ","os"],["ó","oj"],["ọ","or"],
    ["óc","oc"],["ọc","ocr"],
    ["oi","oi"],["òi","oil"],["ỏi","oiz"],["õi","ois"],["ói","oij"],["ọi","oir"],
    ["om","om"],["òm","oml"],["ỏm","omz"],["õm","oms"],["óm","omj"],["ọm","omr"],
    ["on","on"],["òn","onl"],["ỏn","onz"],["õn","ons"],["ón","onj"],["ọn","onr"],
    ["ong","ogp"],["òng","ogl"],["ỏng","ogz"],["õng","ogs"],["óng","ogj"],["ọng","ogr"],
    ["oóc","ooc"],
    ["oong","oog"],["oòng","oogl"],["oỏng","oogz"],["oõng","oogs"],["oóng","oogj"],["oọng","oogr"],
    ["óp","op"],["ọp","opr"],["ót","ot"],["ọt","otr"],
    ["ô","oy"],["ồ","od"],["ổ","oq"],["ỗ","og"],["ố","ob"],["ộ","of"],
    ["ốc","ocb"],["ộc","ocf"],
    ["ôi","oiy"],["ồi","oid"],["ổi","oiq"],["ỗi","oig"],["ối","oib"],["ội","oif"],
    ["ôm","omy"],["ồm","omd"],["ổm","omq"],["ỗm","omg"],["ốm","omb"],["ộm","omf"],
    ["ôn","ony"],["ồn","ond"],["ổn","onq"],["ỗn","ong"],["ốn","onb"],["ộn","onf"],
    ["ông","ogy"],["ồng","ogd"],["ổng","ogq"],["ỗng","ogg"],["ống","ogb"],["ộng","ogf"],
    ["ốp","opb"],["ộp","opf"],["ốt","otb"],["ột","otf"],
    ["ơ","oo"],["ờ","ok"],["ở","ov"],["ỡ","ow"],["ớ","ox"],["ợ","oh"],
    ["ơi","oio"],["ời","oik"],["ởi","oiv"],["ỡi","oiw"],["ới","oix"],["ợi","oih"],
    ["ơm","omo"],["ờm","omk"],["ởm","omv"],["ỡm","omw"],["ớm","omx"],["ợm","omh"],
    ["ơn","ono"],["ờn","onk"],["ởn","onv"],["ỡn","onw"],["ớn","onx"],["ợn","onh"],
    ["ơng","ogo"],["ờng","ogk"],["ởng","ogv"],["ỡng","ogw"],["ớng","ogx"],["ợng","ogh"],
    ["ớp","opx"],["ợp","oph"],["ớt","otx"],["ợt","oth"],
    ["u","u"],["ù","ul"],["ủ","uz"],["ũ","us"],["ú","uj"],["ụ","ur"],
    ["ua","ua"],["ùa","ual"],["ủa","uaz"],["ũa","uas"],["úa","uaj"],["ụa","uar"],
    ["úc","uc"],["ục","ucr"],
    ["ui","ui"],["ùi","uil"],["ủi","uiz"],["ũi","uis"],["úi","uij"],["ụi","uir"],
    ["um","um"],["ùm","uml"],["ủm","umz"],["ũm","ums"],["úm","umj"],["ụm","umr"],
    ["un","un"],["ùn","unl"],["ủn","unz"],["ũn","uns"],["ún","unj"],["ụn","unr"],
    ["ung","ugp"],["ùng","ugl"],["ủng","ugz"],["ũng","ugs"],["úng","ugj"],["ụng","ugr"],
    ["uơ","uoo"],["uờ","uok"],["uở","uov"],["uỡ","uow"],["uớ","uox"],["uợ","uoh"],
    ["uơn","olo"],["uờn","olk"],["uởn","olv"],["uỡn","olw"],["uớn","olx"],["uợn","olh"],
    ["uớt","odx"],["uợt","odh"],
    ["uốc","usb"],["uộc","usf"],
    ["uôi","ujy"],["uồi","ujd"],["uổi","ujq"],["uỗi","ujg"],["uối","ujb"],["uội","ujf"],
    ["uôm","uvy"],["uồm","uvd"],["uổm","uvq"],["uỗm","uvg"],["uốm","uvb"],["uộm","uvf"],
    ["uôn","uly"],["uồn","uld"],["uổn","ulq"],["uỗn","ulg"],["uốn","ulb"],["uộn","ulf"],
    ["uông","uzy"],["uồng","uzd"],["uổng","uzq"],["uỗng","uzg"],["uống","uzb"],["uộng","uzf"],
    ["uốt","udb"],["uột","udf"],["uốp","ufb"],["uộp","uff"],
    ["úp","up"],["ụp","upr"],["út","ut"],["ụt","utr"],
    ["ư","uo"],["ừ","uk"],["ử","uv"],["ữ","uw"],["ứ","ux"],["ự","uh"],
    ["ưa","uao"],["ừa","uak"],["ửa","uav"],["ữa","uaw"],["ứa","uax"],["ựa","uah"],
    ["ức","ucx"],["ực","uch"],
    ["ưi","uio"],["ừi","uik"],["ửi","uiv"],["ữi","uiw"],["ứi","uix"],["ựi","uih"],
    ["ưm","umo"],["ừm","umk"],["ửm","umv"],["ữm","umw"],["ứm","umx"],["ựm","umh"],
    ["ưn","uno"],["ừn","unk"],["ửn","unv"],["ữn","unw"],["ứn","unx"],["ựn","unh"],
    ["ưng","ugo"],["ừng","ugk"],["ửng","ugv"],["ững","ugw"],["ứng","ugx"],["ựng","ugh"],
    ["ước","usx"],["ược","ush"],
    ["ươi","ujo"],["ười","ujk"],["ưởi","ujv"],["ưỡi","ujw"],["ưới","ujx"],["ượi","ujh"],
    ["ươm","uvo"],["ườm","uvk"],["ưởm","uvv"],["ưỡm","uvw"],["ướm","uvx"],["ượm","uvh"],
    ["ươn","ulo"],["ườn","ulk"],["ưởn","ulv"],["ưỡn","ulw"],["ướn","ulx"],["ượn","ulh"],
    ["ương","uzo"],["ường","uzk"],["ưởng","uzv"],["ưỡng","uzw"],["ướng","uzx"],["ượng","uzh"],
    ["ướp","ufx"],["ượp","ufh"],["ướt","udx"],["ượt","udh"],
    ["ươu","uwo"],["ườu","uwk"],["ưởu","uwv"],["ưỡu","uww"],["ướu","uwx"],["ượu","uwh"],
    ["ứt","utx"],["ựt","uth"],
    ["ưu","uuo"],["ừu","uuk"],["ửu","uuv"],["ữu","uuw"],["ứu","uux"],["ựu","uuh"],
    ["y","i"],["ỳ","il"],["ỷ","iz"],["ỹ","is"],["ý","ij"],["ỵ","ir"],
    ["ỳa","ial"],["ỷa","iaz"],["ỹa","ias"],["ýa","iaj"],["ỵa","iar"]
  ];

  const PATCH_54 = [
    ["uyêt","ydy"],["uyết","ydb"],["uyềt","ydd"],["uyểt","ydq"],["uyễt","ydg"],["uyệt","ydf"],
    ["uyên","yly"],["uyến","ylb"],["uyền","yld"],["uyển","ylq"],["uyễn","ylg"],["uyện","ylf"],
    ["iêt","idy"],["iết","idb"],["iềt","idd"],["iểt","idq"],["iễt","idg"],["iệt","idf"],
    ["iêp","ify"],["iếp","ifb"],["iềp","ifd"],["iểp","ifq"],["iễp","ifg"],["iệp","iff"],
    ["iêc","isy"],["iếc","isb"],["iềc","isd"],["iểc","isq"],["iễc","isg"],["iệc","isf"],
    ["iên","ily"],["iến","ilb"],["iền","ild"],["iển","ilq"],["iễn","ilg"],["iện","ilf"],
    ["iêm","ivy"],["iếm","ivb"],["iềm","ivd"],["iểm","ivq"],["iễm","ivg"],["iệm","ivf"],
    ["iêng","izy"],["iếng","izb"],["iềng","izd"],["iểng","izq"],["iễng","izg"],["iệng","izf"],
    ["iêu","iwy"],["iếu","iwb"],["iều","iwd"],["iểu","iwq"],["iễu","iwg"],["iệu","iwf"],
    ["yêt","idy"],["yết","idb"],["yềt","idd"],["yểt","idq"],["yễt","idg"],["yệt","idf"],
    ["yên","ily"],["yến","ilb"],["yền","ild"],["yển","ilq"],["yễn","ilg"],["yện","ilf"],
    ["yêm","ivy"],["yếm","ivb"],["yềm","ivd"],["yểm","ivq"],["yễm","ivg"],["yệm","ivf"],
    ["yêng","izy"],["yếng","izb"],["yềng","izd"],["yểng","izq"],["yễng","izg"],["yệng","izf"],
    ["yêu","iwy"],["yếu","iwb"],["yều","iwd"],["yểu","iwq"],["yễu","iwg"],["yệu","iwf"],
    ["uôt","udy"],["uốt","udb"],["uồt","udd"],["uổt","udq"],["uỗt","udg"],["uột","udf"],
    ["uôc","usy"],["uốc","usb"],["uồc","usd"],["uổc","usq"],["uỗc","usg"],["uộc","usf"],
    ["uôn","uly"],["uốn","ulb"],["uồn","uld"],["uổn","ulq"],["uỗn","ulg"],["uộn","ulf"],
    ["uôm","uvy"],["uốm","uvb"],["uồm","uvd"],["uổm","uvq"],["uỗm","uvg"],["uộm","uvf"],
    ["uông","uzy"],["uống","uzb"],["uồng","uzd"],["uổng","uzq"],["uỗng","uzg"],["uộng","uzf"],
    ["uôi","ujy"],["uối","ujb"],["uồi","ujd"],["uổi","ujq"],["uỗi","ujg"],["uội","ujf"],
    ["ươt","udo"],["ướt","udx"],["ườt","udk"],["ưởt","udv"],["ưỡt","udw"],["ượt","udh"],
    ["ươp","ufo"],["ướp","ufx"],["ườp","ufk"],["ưởp","ufv"],["ưỡp","ufw"],["ượp","ufh"],
    ["ươc","uso"],["ước","usx"],["ườc","usk"],["ưởc","usv"],["ưỡc","usw"],["ược","ush"],
    ["ươn","ulo"],["ướn","ulx"],["ườn","ulk"],["ưởn","ulv"],["ưỡn","ulw"],["ượn","ulh"],
    ["ươm","uvo"],["ướm","uvx"],["ườm","uvk"],["ưởm","uvv"],["ưỡm","uvw"],["ượm","uvh"],
    ["ương","uzo"],["ướng","uzx"],["ường","uzk"],["ưởng","uzv"],["ưỡng","uzw"],["ượng","uzh"],
    ["ươu","uwo"],["ướu","uwx"],["ườu","uwk"],["ưởu","uwv"],["ưỡu","uww"],["ượu","uwh"],
    ["ươi","ujo"],["ưới","ujx"],["ười","ujk"],["ưởi","ujv"],["ưỡi","ujw"],["ượi","ujh"],
    ["uât","ady"],["uất","adb"],["uầt","add"],["uẩt","adq"],["uẫt","adg"],["uật","adf"],
    ["uân","aly"],["uấn","alb"],["uần","ald"],["uẩn","alq"],["uẫn","alg"],["uận","alf"],
    ["uâng","azy"],["uấng","azb"],["uầng","azd"],["uẩng","azq"],["uẫng","azg"],["uậng","azf"],
    ["uây","ajy"],["uấy","ajb"],["uầy","ajd"],["uẩy","ajq"],["uẫy","ajg"],["uậy","ajf"],
    ["uơt","odo"],["uớt","odx"],["uờt","odk"],["uởt","odv"],["uỡt","odw"],["uợt","odh"],
    ["uơn","olo"],["uớn","olx"],["uờn","olk"],["uởn","olv"],["uỡn","olw"],["uợn","olh"],
    ["uơi","ojo"],["uới","ojx"],["uời","ojk"],["uởi","ojv"],["uỡi","ojw"],["uợi","ojh"],
    ["oăt","ado"],["oắt","adx"],["oằt","adk"],["oẳt","adv"],["oẵt","adw"],["oặt","adh"],
    ["oăp","afo"],["oắp","afx"],["oằp","afk"],["oẳp","afv"],["oẵp","afw"],["oặp","afh"],
    ["oăc","aso"],["oắc","asx"],["oằc","ask"],["oẳc","asv"],["oẵc","asw"],["oặc","ash"],
    ["oăn","alo"],["oắn","alx"],["oằn","alk"],["oẳn","alv"],["oẵn","alw"],["oặn","alh"],
    ["oăm","avo"],["oắm","avx"],["oằm","avk"],["oẳm","avv"],["oẵm","avw"],["oặm","avh"],
    ["oăng","azo"],["oắng","azx"],["oằng","azk"],["oẳng","azv"],["oẵng","azw"],["oặng","azh"],
    ["oet","ed"],["oét","edj"],["oèt","edl"],["oẻt","edz"],["oẽt","eds"],["oẹt","edr"],
    ["oen","elp"],["oén","elj"],["oèn","ell"],["oẻn","elz"],["oẽn","els"],["oẹn","elr"],
    ["oem","evp"],["oém","evj"],["oèm","evl"],["oẻm","evz"],["oẽm","evs"],["oẹm","evr"],
    ["oeo","ewp"],["oéo","ewj"],["oèo","ewl"],["oẻo","ewz"],["oẽo","ews"],["oẹo","ewr"],
    ["oat","od"],["oát","odj"],["oàt","odl"],["oảt","odz"],["oãt","ods"],["oạt","odr"],
    ["oap","of"],["oáp","ofj"],["oàp","ofl"],["oảp","ofz"],["oãp","ofs"],["oạp","ofr"],
    ["oac","os"],["oác","osj"],["oàc","osl"],["oảc","osz"],["oãc","oss"],["oạc","osr"],
    ["oan","olp"],["oán","olj"],["oàn","oll"],["oản","olz"],["oãn","ols"],["oạn","olr"],
    ["oam","ovp"],["oám","ovj"],["oàm","ovl"],["oảm","ovz"],["oãm","ovs"],["oạm","ovr"],
    ["oang","ozp"],["oáng","ozj"],["oàng","ozl"],["oảng","ozz"],["oãng","ozs"],["oạng","ozr"],
    ["oao","owp"],["oáo","owj"],["oào","owl"],["oảo","owz"],["oão","ows"],["oạo","owr"],
    ["oai","ojp"],["oái","ojj"],["oài","ojl"],["oải","ojz"],["oãi","ojs"],["oại","ojr"],
    ["oay","ajp"],["oáy","ajj"],["oày","ajl"],["oảy","ajz"],["oãy","ajs"],["oạy","ajr"]
  ];

  const PATCH_56 = [
    ["oec","es"],["oéc","esj"],["oèc","esl"],["oẻc","esz"],["oẽc","ess"],["oẹc","esr"],
    ["oeng","ezp"],["oéng","ezj"],["oèng","ezl"],["oẻng","ezz"],["oẽng","ezs"],["oẹng","ezr"]
  ];

  // =========================================================================
  // SHORT-CODE FIXES (5 collisions resolved by reassignment)
  // =========================================================================
  const SHORT_CODE_FIXES = Object.freeze({
    "od":"oad","odj":"oadj","odl":"oadl","odz":"oadz","ods":"oads","odr":"oadr",
    "ed":"oed","edj":"oedj","edl":"oedl","edz":"oedz","eds":"oeds","edr":"oedr",
    "es":"oec","esj":"oecj","esl":"oecl","esz":"oecz","ess":"oecs","esr":"oecr",
    "of":"oap","ofj":"oapj","ofl":"oapl","ofz":"oapz","ofs":"oaps","ofr":"oapr",
    "os":"oac","osj":"oacj","osl":"oacl","osz":"oacz","oss":"oacs","osr":"oacr"
  });

  // =========================================================================
  // INITIALS & VOWEL GROUPS
  // =========================================================================
  const INITIAL_PAIRS = Object.freeze([
    ["ngh","w"],["ng","w"],["ph","f"],["qu","q"],["kh","k"],["gi","j"],
    ["gh","g"],["k","c"],["d","z"],["đ","d"],["ch","ch"],["nh","nh"],
    ["th","th"],["tr","tr"],["b","b"],["c","c"],["g","g"],["h","h"],
    ["l","l"],["m","m"],["n","n"],["r","r"],["s","s"],["t","t"],
    ["v","v"],["x","x"]
  ]);
  const CVN_INITIALS = INITIAL_PAIRS.slice().sort((a,b)=>b[0].length-a[0].length);
  const CVN_CODE_INITIALS = Array.from(new Set(INITIAL_PAIRS.map(p=>p[1])))
    .sort((a,b)=>b.length-a.length);
  const CQN_TO_CVN = new Map(INITIAL_PAIRS);

  const BASE_VOWEL_GROUPS = Object.freeze([
    "aàảãáạ","ăằẳẵắặ","âầẩẫấậ","eèẻẽéẹ","êềểễếệ",
    "iìỉĩíị","oòỏõóọ","ôồổỗốộ","ơờởỡớợ",
    "uùủũúụ","ưừửữứự","yỳỷỹýỵ"
  ]);
  const I_TO_Y = { "i":"y","ì":"ỳ","ỉ":"ỷ","ĩ":"ỹ","í":"ý","ị":"ỵ" };
  const Y_TO_I = { "ỳ":"ì","ỷ":"ỉ","ỹ":"ĩ","ý":"í","ỵ":"ị" };

  // =========================================================================
  // TONE POSITION NORMALIZATION (old → new style 1984/2003)
  // =========================================================================
  const TONE_POSITION_MAP = [
    ["òa","oà"],["óa","oá"],["ỏa","oả"],["õa","oã"],["ọa","oạ"],
    ["ùy","uỳ"],["úy","uý"],["ủy","uỷ"],["ũy","uỹ"],["ụy","uỵ"],
    ["òe","oè"],["óe","oé"],["ỏe","oẻ"],["õe","oẽ"],["ọe","oẹ"]
  ];

  // =========================================================================
  // CASE HELPERS
  // =========================================================================
  function isAllUpper(word) {
    return /\p{L}/u.test(word) && word === word.toLocaleUpperCase("vi-VN");
  }
  function applyCase(source, value) {
    if (!value) return value;
    if (isAllUpper(source)) return value.toLocaleUpperCase("vi-VN");
    const first = source[0] || "";
    if (first === first.toLocaleUpperCase("vi-VN") && first !== first.toLocaleLowerCase("vi-VN")) {
      return value[0].toLocaleUpperCase("vi-VN") + value.slice(1);
    }
    return value;
  }
  function replaceCaseAware(text, from, to) {
    let s = text.split(from).join(to);
    s = s.split(from.toLocaleUpperCase("vi-VN")).join(to.toLocaleUpperCase("vi-VN"));
    const fT = from[0].toLocaleUpperCase("vi-VN") + from.slice(1);
    const tT = to[0].toLocaleUpperCase("vi-VN") + to.slice(1);
    s = s.split(fT).join(tT);
    return s;
  }

  // =========================================================================
  // NORMALIZER — to canonical form
  // =========================================================================
  function getBaseVowel(ch) {
    if (!ch) return "";
    const l = ch.toLocaleLowerCase("vi-VN");
    for (const g of BASE_VOWEL_GROUPS) if (g.includes(l)) return g[0];
    return l;
  }
  function splitCqnWord(word) {
    const l = word.toLocaleLowerCase("vi-VN");
    for (const [initial] of CVN_INITIALS) {
      if (l.startsWith(initial)) return { initial, vowel: l.slice(initial.length) };
    }
    return { initial: "", vowel: l };
  }
  function toCanonical(word) {
    let s = word.normalize("NFC");
    // 1. Tone position: old → new
    for (const [o, n] of TONE_POSITION_MAP) s = replaceCaseAware(s, o, n);
    const lower = s.toLocaleLowerCase("vi-VN");
    const { initial, vowel } = splitCqnWord(lower);
    // 2. After qu: i → y
    if (initial === "qu" && I_TO_Y[vowel[0]]) {
      return applyCase(word, "qu" + I_TO_Y[vowel[0]] + vowel.slice(1));
    }
    // 3. No onset normalization
    if (!initial) {
      const base0 = getBaseVowel(vowel[0]);
      // Spurious "ỳa" family → "ìa" family (not standard Vietnamese)
      if (Y_TO_I[vowel[0]] && vowel[1] === "a") {
        return applyCase(word, Y_TO_I[vowel[0]] + vowel.slice(1));
      }
      // Standalone i → y (single-letter form)
      if (base0 === "i" && vowel.length === 1 && I_TO_Y[vowel[0]]) {
        return applyCase(word, I_TO_Y[vowel[0]]);
      }
    }
    return s;
  }

  // =========================================================================
  // TRIE — longest-match initial parser
  // =========================================================================
  function buildTrie(pairs) {
    const root = {};
    for (const [k, v] of pairs) {
      let n = root;
      for (const ch of k) n = n[ch] || (n[ch] = {});
      n.$ = v;
    }
    return root;
  }
  const CQN_TRIE = buildTrie(INITIAL_PAIRS);
  const CODE_TRIE = buildTrie(Array.from(new Set(INITIAL_PAIRS.map(p => [p[1], p[1]]))));

  function matchTrie(word, trie) {
    let n = trie, best = null, len = 0;
    for (let i = 0; i < word.length; i++) {
      n = n[word[i]];
      if (!n) break;
      if (n.$) { best = n.$; len = i + 1; }
    }
    return best ? { value: best, length: len } : null;
  }

  // =========================================================================
  // TABLE BUILDER — bijective
  // =========================================================================
  const TABLE = (function buildTable() {
    const forward = new Map();
    const reverse = new Map();
    const conflicts = [];

    const add = (cqn, code, source) => {
      const canonical = toCanonical(cqn).toLocaleLowerCase("vi-VN");
      if (forward.has(canonical)) {
        const prev = forward.get(canonical);
        if (prev !== code) conflicts.push({ type: "fwd", cqn, canonical, prev, code, source });
        return;
      }
      if (reverse.has(code)) {
        const prev = reverse.get(code);
        if (prev !== canonical) conflicts.push({ type: "rev", cqn, code, prev, canonical, source });
        return;
      }
      forward.set(canonical, code);
      reverse.set(code, canonical);
    };

    for (const [cqn, code] of BASE_ROWS) add(cqn, code, "base");
    for (const [cqn, code] of PATCH_54) add(cqn, SHORT_CODE_FIXES[code] || code, "p54");
    for (const [cqn, code] of PATCH_56) add(cqn, SHORT_CODE_FIXES[code] || code, "p56");

    return { forward, reverse, conflicts };
  })();

  // =========================================================================
  // RESTORE INITIAL — CVN code → CQN initial
  // =========================================================================
  function restoreInitial(cvnInitial, cqnVowel) {
    const base = getBaseVowel(cqnVowel[0]);
    const isFront = "iêe".includes(base);
    if (cvnInitial === "q") return "qu";
    if (cvnInitial === "j") return "gi";
    if (cvnInitial === "z") return "d";
    if (cvnInitial === "d") return "đ";
    if (cvnInitial === "f") return "ph";
    if (cvnInitial === "k") return "kh";
    if (cvnInitial === "w") return isFront ? "ngh" : "ng";
    if (cvnInitial === "g") return isFront ? "gh" : "g";
    if (cvnInitial === "c") return isFront ? "k" : "c";
    return cvnInitial;
  }

  // =========================================================================
  // ENCODE / DECODE
  // =========================================================================
  function encodeWord(word) {
    const canonical = toCanonical(word).toLocaleLowerCase("vi-VN");
    if (TABLE.forward.has(canonical)) {
      return applyCase(word, TABLE.forward.get(canonical));
    }
    const split = splitCqnWord(canonical);
    if (split.initial) {
      const cvnInit = CQN_TO_CVN.get(split.initial) || split.initial;
      if (TABLE.forward.has(split.vowel)) {
        return applyCase(word, cvnInit + TABLE.forward.get(split.vowel));
      }
    }
    return word;
  }

  function decodeWord(code) {
    const l = code.toLocaleLowerCase("vi-VN");
    if (TABLE.reverse.has(l)) return applyCase(code, TABLE.reverse.get(l));

    const match = matchTrie(l, CODE_TRIE);
    if (match) {
      const rest = l.slice(match.length);
      if (TABLE.reverse.has(rest)) {
        const cqnVowel = TABLE.reverse.get(rest);
        return applyCase(code, restoreInitial(match.value, cqnVowel) + cqnVowel);
      }
    }
    return code;
  }

  // =========================================================================
  // STRICT MODE — preserve Unicode variants
  // =========================================================================
  const VARIANT_MAP = Object.freeze({
    "òa":"oà","óa":"oá","ỏa":"oả","õa":"oã","ọa":"oạ",
    "ùy":"uỳ","úy":"uý","ủy":"uỷ","ũy":"uỹ","ụy":"uỵ",
    "òe":"oè","óe":"oé","ỏe":"oẻ","õe":"oẽ","ọe":"oẹ",
    "ỳa":"ìa","ỷa":"ỉa","ỹa":"ĩa","ýa":"ía","ỵa":"ịa"
  });
  const VARIANT_REVERSE = Object.fromEntries(
    Object.entries(VARIANT_MAP).map(([v, c]) => [c, v])
  );

  function encodeStrict(word) {
    const l = word.toLocaleLowerCase("vi-VN");
    if (VARIANT_MAP[l]) return VARIANT_MARKER + encodeWord(VARIANT_MAP[l]);
    return encodeWord(word);
  }
  function decodeStrict(code) {
    if (code.startsWith(VARIANT_MARKER)) {
      const inner = code.slice(VARIANT_MARKER.length);
      const canonical = decodeWord(inner).toLocaleLowerCase("vi-VN");
      return applyCase(code, VARIANT_REVERSE[canonical] || canonical);
    }
    return decodeWord(code);
  }

  // =========================================================================
  // TOKENIZER + TEXT-LEVEL CONVERT
  // =========================================================================
  function tokenize(text) {
    return String(text == null ? "" : text).normalize("NFC").match(/[\p{L}]+|[^\p{L}]+/gu) || [];
  }
  function convertText(input, mode, strict) {
    const enc = strict ? encodeStrict : encodeWord;
    const dec = strict ? decodeStrict : decodeWord;
    const out = [];
    for (const tok of tokenize(input)) {
      if (!/^\p{L}+$/u.test(tok)) { out.push(tok); continue; }
      out.push(mode === "encode" ? enc(tok) : dec(tok));
    }
    return out.join("");
  }

  // =========================================================================
  // VERIFIER
  // =========================================================================
  function verifyBijection() {
    const errors = [];
    if (TABLE.conflicts.length) {
      for (const c of TABLE.conflicts) errors.push("conflict: " + JSON.stringify(c));
    }
    const seen = new Map();
    for (const [c, code] of TABLE.forward) {
      if (seen.has(code)) errors.push("code reused: " + code);
      seen.set(code, c);
    }
    for (const [code, c] of TABLE.reverse) {
      if (TABLE.forward.get(c) !== code) errors.push("reverse mismatch: " + code);
    }
    for (const c of TABLE.forward.keys()) {
      const e = encodeWord(c);
      const d = decodeWord(e).toLocaleLowerCase("vi-VN");
      if (d !== c) errors.push("roundtrip: " + c + " → " + e + " → " + d);
    }
    return { ok: errors.length === 0, size: TABLE.forward.size, errors: errors.slice(0, 50) };
  }

  // =========================================================================
  // LEGACY-COMPATIBLE API (returns {cqn, cvn, cvss} shape)
  // =========================================================================
  function convert(input, mode) {
    mode = mode || "cqn";
    if (!["cqn","cvn","cvss"].includes(mode)) throw new Error("Invalid mode");
    if (mode === "cqn") {
      const c = API.encode(input);
      return Object.freeze({ cqn: input, cvn: c, cvss: c });
    }
    const c = API.decode(input);
    return Object.freeze({ cqn: c, cvn: input, cvss: input });
  }

  // =========================================================================
  // AUDIT
  // =========================================================================
  function audit() {
    return Object.freeze({
      version: VERSION,
      baseRows: BASE_ROWS.length,
      patch54: PATCH_54.length,
      patch56: PATCH_56.length,
      tableSize: TABLE.forward.size,
      conflicts: TABLE.conflicts.length,
      shortCodeFixes: Object.keys(SHORT_CODE_FIXES).length,
      silentReverseOverwrite: 0
    });
  }

  // =========================================================================
  // INIT
  // =========================================================================
  if (VERIFY_ON_INIT) {
    const v = verifyBijection();
    if (!v.ok) {
      throw new Error("CVNSS bijection check failed: " + v.errors.slice(0, 5).join("; "));
    }
  }

  // =========================================================================
  // PUBLIC API
  // =========================================================================
  const API = {
    initialPairs: INITIAL_PAIRS,
    rows: [...BASE_ROWS, ...PATCH_54, ...PATCH_56],
    splitCqnWord,
    VERSION,
    // Primary bijective API
    encode: (t) => convertText(t, "encode", false),
    decode: (t) => convertText(t, "decode", false),
    encodeStrict: (t) => convertText(t, "encode", true),
    decodeStrict: (t) => convertText(t, "decode", true),
    encodeWord,
    decodeWord,
    toCanonical,
    // Legacy-compatible
    convert,
    fromCqn: (i) => convert(i, "cqn"),
    fromCvn: (i) => convert(i, "cvn"),
    fromCvss: (i) => convert(i, "cvss"),
    // Diagnostics
    verifyBijection,
    audit,
    getTable: () => TABLE,
    shortCodeFixes: SHORT_CODE_FIXES
  };

  // Export
  if (typeof module === "object" && module.exports) {
    module.exports = API;
    module.exports.CVNSS = API;
    module.exports.CVNSSConverter = API;
  }
  Object.freeze(API);
  if (root) {
    root.CVNSS = API;
    root.CVNSSConverter = API; // legacy alias
  }
})(typeof globalThis !== "undefined" ? globalThis : (typeof window !== "undefined" ? window : this));