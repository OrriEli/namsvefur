// HTML-hjálp fyrir gagnaskrár. Í HTML er „<“ á undan bókstaf lesið sem upphaf merkis, svo stærðfræði eins og
// \(0<x<2\) eða \(P(3<X\le 6)\) klippir textann (vafrinn gleypir allt að næsta „>“). KaTeX les textann eftir að
// vafrinn hefur þáttað hann, svo &lt; birtist rétt sem <.

export const TAGS = 'ol|li|p|b|i|u|s|span|table|tr|td|th|thead|tbody|tfoot|div|pre|code|br|sup|sub|ul|mark|em|strong|h[1-6]|small|kbd|details|summary|svg|path|line|rect|circle|text|g|polyline|polygon|img|a|hr|caption|colgroup|col|label|input|button|section|header|footer|var|figure|figcaption';
/** „<“ á undan bókstaf sem er ekki þekkt HTML-merki. */
export const BARE_LT = new RegExp(`<(?=[A-Za-z])(?!(?:${TAGS})\\b)`, 'g');

/** Ver „<“ í stærðfræði: \(0<x<2\) → \(0&lt;x&lt;2\). HTML-merki standa óbreytt. */
export const ltSafe = s => typeof s === 'string' ? s.replace(BARE_LT, '&lt;') : s;
