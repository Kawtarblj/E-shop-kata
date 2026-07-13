import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { App } from './app';
import { describe, it, expect, beforeEach } from 'vitest';
import { provideTranslateService } from '@ngx-translate/core';

describe('App', () => {

  beforeEach(async () => {
  await TestBed.configureTestingModule({
    imports: [
      App,
      RouterTestingModule
    ],
    providers: [
      provideTranslateService()
    ]
  }).compileComponents();
});


  it('creates the app', () => {
    const fixture = TestBed.createComponent(App);

    expect(fixture.componentInstance).toBeTruthy();
  });


  it('renders the title', async () => {
    const fixture = TestBed.createComponent(App);

    await fixture.whenStable();

    expect(fixture.componentInstance.title()).toBe('Gallery_kata');
  });

});