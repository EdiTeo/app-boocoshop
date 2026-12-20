import { Component, signal } from "@angular/core";
import {LucideSearch,
  LucideShoppingCart,
  LucideUserRound,
  LucideMenu,
} from '@lucide/angular';
import { RouterLink, RouterLinkActive } from "@angular/router";


type menuId  = 'explorar' | 'ocasion' | 'persona';
type HeaderMenu = menuId | null;
interface MenuConfig{
  id : menuId,
  label : string,
  options : string[]
}
 
@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [RouterLink,
    RouterLinkActive,
    LucideSearch,
    LucideShoppingCart,
    LucideUserRound,
    LucideMenu,
  ],
  templateUrl: "./site-header.html",
  styleUrl: "./site-header.css"
})
 
export class SiteHeader {
    readonly menus : MenuConfig[] = [ 
          {
              id: 'explorar',
              label: 'Explorar regalos',
              options: [
                'Tecnología y gadgets',
                'Moda urbana',
                'Accesorios',
                'Libros y papelería'
              ]
            },
            {
              id: 'ocasion',
              label: 'Por ocasión',
              options: [
                'Cumpleaños',
                'Aniversarios',
                'Graduaciones'
              ]
            },
            {
              id: 'persona',
              label: 'Para quién',
              options: [
                'Pareja',
                'Amigos',
                'Familiares'
              ]
            }
    ];
    readonly openMenu = signal<HeaderMenu>(null);

    readonly hoveredMenu = signal<menuId | null>(null);

    openOnHover(menu: menuId, event: PointerEvent): void{
      if(event.pointerType !== 'mouse') return;
      
      this.hoveredMenu.set(menu);
      this.openMenu.set(menu);
    }
    
    closeOnPointerLeave(event:PointerEvent): void{
      if(event.pointerType !== 'mouse') return;

      this.hoveredMenu.set(null);
      this.closeMenu();
    }
    onMenuClick(menu: menuId, event: MouseEvent):void{
      console.log(event.detail);
       console.log(menu);
      if(this.hoveredMenu() === menu && event.detail > 0)return;

        this.toggleMenu(menu);
    }

     toggleMenu(menu: Exclude<HeaderMenu,null>):void{
      this.openMenu.update(current => current===menu?null: menu);
    }
    closeMenu():void{
      this.openMenu.set(null)
    }
    onEscape(event: Event): void {
      const current = this.openMenu();

      if (current === null) return;

      const nav = event.currentTarget as HTMLElement;

      const trigger = nav.querySelector<HTMLButtonElement>(
        `[data-menu="${current}"]`
      );

      this.closeMenu();

      trigger?.focus();

      event.preventDefault();
    }

    onFocusOut(event: FocusEvent): void {
      const nav = event.currentTarget as HTMLElement;

      if (!nav.contains(event.relatedTarget as Node | null)) {
        this.closeMenu();
      }
    }
}