import { TestBed } from '@angular/core/testing';

import { Potter } from './potter';

describe('Potter', () => {
  let service: Potter;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Potter);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
