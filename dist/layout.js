// Native pixel coordinates of the supplied 719 x 681 map. x = right, z = down.
// The same coordinates drive meshes, navigation, destination pins and map art.
export const MAP = {w:719, h:681, bottom:805};
export const HOME={x:191,z:465,bearing:.006};
const E=Math.PI/2, W=-E, N=Math.PI, S=0;
export const routes=[
 // Academic spine and courtyard links
 [11.5,[178,19],[183,146],[187,263],[191,390],[191,485],[193,566]],
 [7,[75,151],[116,150],[183,146],[235,142],[305,139]],
 [6,[156,92],[163,111],[171,118],[182,119]],
 [6,[164,248],[186,248],[213,248]],
 [7,[62,392],[102,392],[191,390]],
 [6.5,[51,162],[51,269],[54,383],[62,392],[64,482],[63,562],[65,656]],
 [6,[64,485],[104,488],[191,485]],
 [8.3,[191,485],[280,480],[369,470]],
 [9.5,[64,564],[151,569],[193,566],[257,565],[324,562]],
 [6,[150,568],[150,588]],
 [7,[192,565],[189,623],[186,659],[245,659],[273,660]],
 // Three linked junctions. Follow the slope of the approach in the image.
 [12.4,[234,790],[241,747],[251,710],[263,681],[278,649],[324,562],[369,470],[422,371]],
 [9,[191,390],[279,387],[379,384],[404,381],[422,371]],
 [7.6,[187,268],[238,269],[306,267],[358,265],[434,259]],
 // Northern hostels, guest house and pond
 [7,[303,24],[303,92],[305,139],[310,213],[312,265]],
 [6,[182,69],[253,67],[303,69],[328,69]],
 [6.4,[180,22],[251,20],[303,24],[349,23],[427,20]],
 [6.1,[303,92],[361,92],[428,95]],
 [6,[307,164],[367,160],[430,155]],
 [6,[310,214],[371,214],[432,212]],
 [5.8,[365,95],[367,160],[371,214],[372,262]],
 [7.8,[427,10],[428,95],[430,155],[434,259],[432,324],[422,371]],
 [6.2,[431,154],[498,150],[561,146]],
 [7.7,[434,259],[500,255],[563,250]],
 [5.7,[502,254],[497,150]],
 // East athletics strip and the east academic blocks
 [8,[561,83],[561,146],[563,250],[565,379]],
 [9.3,[422,371],[471,380],[565,379],[634,380],[695,381]],
 [7.5,[695,381],[695,465],[695,558],[696,648]],
 [8.5,[369,470],[468,472],[568,471],[646,467],[695,465]],
 [7.8,[471,380],[468,472],[469,550],[469,589],[469,649]],
 [7,[568,379],[568,471],[569,550]],
 [7,[469,550],[569,550],[644,545],[694,546]],
 [9.4,[324,562],[375,558],[450,556],[469,565]],
 [7,[469,589],[563,586],[643,585],[694,582]],
 [6,[644,585],[644,647]],
 [7,[273,660],[390,657],[469,649],[476,657],[565,655],[644,647],[696,648]],
 [6,[399,560],[401,584],[444,584],[469,589]]
];
export const circlesData=[[324,562,15.8,6],[369,470,14.4,4.35],[422,371,15.5,5.35]];
// name, footprint [left,top,right,bottom], storeys, facade, outward normal, category
export const blocks=[
 ['Newton Bhavan',[109,28,155,51],4,'standard',W],
 ['James Watt Bhavan',[69,55,87,146],4,'standard',W],
 ['Ramanujan Bhavan',[94,55,159,144],4,'glass',E],
 ['C. V. Raman Bhavan',[98,226,163,275],4,'standard',E],
 ['Visvesvaraya Bhavan',[104,301,168,386],4,'standard',E],
 ['Visvesvaraya West',[57,301,96,379],3,'standard',N],
 ['Bill Gates Bhavan',[106,399,173,484],5,'glass',E],
 ['K. L. Rao Bhavan',[113,493,175,548],4,'standard',E],
 ['Ratan Tata Bhavan',[72,572,110,654],4,'library',E],
 ['Cotton Bhavan',[119,579,179,648],4,'standard',E],
 ['Guest House',[303,35,327,54],2,'standard',S,'Campus life'],
 ['Abdul Kalam Bhavan',[497,395,551,462],5,'kalam',W],
 ['BBA Block',[593,414,647,462],4,'glass',W],
 ['Fleming Bhavan',[497,492,551,540],4,'standard',W],
 ['Pasteur Bhavan',[590,490,641,539],4,'standard',W],
 // Each accommodation compound consists of multiple wings, not a single slab.
 ['Boys’ Hostel',[318,169,362,208],5,'hall',W,'Hostels'],
 ['Boys’ Hostel',[375,167,420,205],5,'hall',E,'Hostels'],
 ['Boys’ Hostel',[321,221,367,258],5,'hall',W,'Hostels'],
 ['Boys’ Hostel',[378,219,424,254],5,'hall',E,'Hostels'],
 ['Boys’ Hostel',[256,215,302,261],5,'hall',W,'Hostels'],
 ['Boys’ Hostel',[314,100,360,155],4,'hall',E,'Hostels'],
 ['Boys’ Hostel',[372,111,418,147],4,'hall',E,'Hostels'],
 ['Girls’ Hostel',[482,600,521,651],5,'hall',N,'Hostels'],
 ['Girls’ Hostel',[526,598,596,646],5,'hall',N,'Hostels'],
 ['Girls’ Hostel',[599,594,638,641],5,'hall',N,'Hostels']
];
// Anchor is the map feature, separate from the safe arrival point on its approach.
export const poi=[
 ['Bill Gates Bhavan','Academic',139,441,191,441,E,'Bill Gates'],
 ['K. L. Rao Bhavan','Academic',144,521,192,521,E,'KL Rao'],
 ['Cotton Bhavan','Academic',149,616,189,614,E,'Cotton'],
 ['Ratan Tata Bhavan','Academic',91,612,92,564,N,'RTB'],
 ['Visvesvaraya Bhavan','Academic',133,345,190,344,E,'Visvesvaraya'],
 ['C. V. Raman Bhavan','Academic',129,251,186,250,E,'CV Raman'],
 ['Ramanujan Bhavan','Academic',126,102,181,100,E,'Ramanujan'],
 ['Newton Bhavan','Academic',132,40,96,40,W,'Newton'],
 ['James Watt Bhavan','Academic',78,91,54,99,W,'James Watt'],
 ['Abdul Kalam Bhavan','Academic',522,429,469,429,W,'Abdul Kalam'],
 ['BBA Block','Academic',620,439,568,438,W,'BBA Block'],
 ['Fleming Bhavan','Academic',524,516,469,516,W,'Fleming'],
 ['Pasteur Bhavan','Academic',614,516,568,515,W,'Pasteur'],
 ['Boys’ Hostel','Hostels',366,202,309,188,W,'Boys’ Hostel'],
 ['Girls’ Hostel','Hostels',561,620,562,586,N,'Girls’ Hostel'],
 ['Mango Garden','Landmarks',318,326,312,386,0,'Mango Garden'],
 ['Guest House','Campus life',314,43,315,68,0,'Guest House'],
 ['Pond','Landmarks',379,62,380,93,0,'Pond'],
 ['Bus Ground · Central','Campus life',285,430,283,430,E,'Bus Ground'],
 ['Bus Ground · East','Campus life',500,308,501,308,S,'Bus Ground'],
 ['Bus parking · South','Campus life',413,516,418,517,N,'Bus parking'],
 ['BPD Block','Sports',642,292,640,365,S,'BPD Block'],
 ['Ground','Sports',263,518,264,552,S,'Ground'],
 ['Volleyball court','Sports',222,518,222,552,S,'Volleyball'],
 ['Basketball court','Sports',307,519,307,542,S,'Basketball']
];
export const mango=[[197,277],[310,272],[395,270],[418,284],[410,350],[394,372],[287,379],[208,376],[198,355]];
export const lake=[[330,34],[389,33],[419,36],[423,63],[417,85],[379,88],[335,83],[330,71]];
export const greens=[
 [[206,154],[274,150],[274,204],[202,212]],
 [[440,160],[496,157],[497,244],[445,250]],
 [[505,156],[552,152],[556,243],[511,245]],
 [[432,392],[459,393],[458,453],[396,455]],
 [[333,579],[389,578],[389,618],[308,618]],
 [[198,579],[301,578],[279,621],[199,623]],
 [[445,13],[555,8],[555,73],[442,76]]
];
export const extra=[
 [437,90,491,144,4],[501,84,554,139,4],
 [650,492,664,538,4],[669,492,683,537,4],[649,552,685,578,2],
 [648,591,687,612,3],[650,619,687,636,2],
 [493,555,530,566,2],[603,555,636,571,2],
 [297,633,370,651,2],[32,165,44,217,1],[68,234,92,255,2],
 [201,633,254,646,1],[560,394,589,405,2],
 [392,21,419,27,1]
];
export const RUN=['K. L. Rao Bhavan','Bill Gates Bhavan','C. V. Raman Bhavan','Boys’ Hostel','BPD Block','Girls’ Hostel'];
