export type NavLink = {
  label: string;
  to: string;
  title: string;
  position: 'linkAll' | 'linkMen' | 'linkWomen' | 'linkKids' | 'linkCustomize';
};

export const navLinks: NavLink[] = [
  { label: 'ALL CATG.', to: '/category', title: 'All Categories', position: 'linkAll' },
  { label: 'MEN', to: '/men', title: 'Men', position: 'linkMen' },
  { label: 'WOMEN', to: '/women', title: 'Women', position: 'linkWomen' },
  { label: 'KIDS', to: '/kids', title: 'Kids', position: 'linkKids' },
  { label: 'CUSTOMIZE', to: '/customize', title: 'Customize', position: 'linkCustomize' },
];
