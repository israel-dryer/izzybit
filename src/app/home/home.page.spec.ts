import { ComponentFixture, TestBed } from '@angular/core/testing';

import { APPS } from './apps';
import { HomePage } from './home.page';

describe('HomePage', () => {
  let component: HomePage;
  let fixture: ComponentFixture<HomePage>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(HomePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link to every app', () => {
    const links = Array.from<HTMLAnchorElement>(fixture.nativeElement.querySelectorAll('a.app'));
    expect(links.map(link => link.getAttribute('href'))).toEqual(APPS.map(app => app.url));
  });
});
