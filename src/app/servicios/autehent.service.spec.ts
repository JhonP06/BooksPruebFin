import { TestBed } from '@angular/core/testing';

import { AutehentService } from './autehent.service';

describe('AutehentService', () => {
  let service: AutehentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(AutehentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
