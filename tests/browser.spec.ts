import {test,expect} from '@playwright/test';
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 test('navigation and local watchlist '+viewport.width,async({page})=>{
 await page.setViewportSize(viewport);
 await page.goto('http://127.0.0.1:3000');
 await expect(page.getByRole('heading',{level:1})).toBeVisible();
 await page.getByRole('button',{name:'+ Watchlist',exact:true}).click();
 await expect(page.getByRole('button',{name:'✓ Saved',exact:true})).toBeVisible();
 await page.reload();
 await expect(page.getByRole('button',{name:'✓ Saved',exact:true})).toBeVisible();
 await page.getByRole('button',{name:'Watchlist (1)',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Your watchlist'})).toBeVisible();
 await page.getByRole('button',{name:'Movies',exact:true}).click();
 await page.getByRole('textbox',{name:'Search'}).fill('Interstellar');
 await expect(page.locator('.tile').filter({hasText:'Interstellar'}).first()).toBeVisible();
 await page.getByRole('button',{name:'TV Shows',exact:true}).click();
 await expect(page.getByRole('textbox',{name:'Search'})).toHaveValue('');
 await page.getByRole('button',{name:'Anime',exact:true}).click();
 await expect(page.getByRole('heading',{name:'Popular titles'})).toBeVisible();
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1)).toBeTruthy();
 });
}
