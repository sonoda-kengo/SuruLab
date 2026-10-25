import axios from 'axios';
import { XMLParser } from 'fast-xml-parser';
import { IArticle } from 'type/types';

export const fetchArticles = async (): Promise<IArticle[]> => {
  try {
    const { data } = await axios.get('https://note.com/magn_kengo/rss', { timeout: 10000 });
    const parser = new XMLParser();
    const parsedData = parser.parse(data);

    const items = parsedData?.rss?.channel?.item;
    if (!items) return [];

    const itemList = Array.isArray(items) ? items : [items];
    return itemList.map((item: any) => ({
      title: item.title || '',
      thumbnail: item['media:thumbnail'] || null,
      description: item.description || '',
      link: item.link || '',
    }));
  } catch {
    console.warn('Unable to fetch the Note.com RSS feed; rendering without articles.');
    return [];
  }
};
