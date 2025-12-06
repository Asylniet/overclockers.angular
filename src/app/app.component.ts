import { Component, CUSTOM_ELEMENTS_SCHEMA, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AppComponent implements OnInit {
  title = 'pc_builder_angular';

  ready = false;

  async ngOnInit() {
    await this.loadCss('https://over-shop.kz/_FTP/zoomos1/react-app/pc_builder_front.css');
    await this.loadScript('https://over-shop.kz/_FTP/zoomos1/react-app/react-app.js');
    this.ready = true;
  }

  loadScript(src: string) {
    return new Promise<void>((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();

      const script = document.createElement('script');
      script.src = src;
      script.onload = () => resolve();
      script.onerror = reject;
      document.body.appendChild(script);
    });
  }

  loadCss(href: string) {
    return new Promise<void>((resolve, reject) => {
      if (document.querySelector(`link[href="${href}"]`)) return resolve();

      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      link.onload = () => resolve();
      link.onerror = reject;
      document.head.appendChild(link);
    });
  }
}
