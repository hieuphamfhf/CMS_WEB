import {Component, forwardRef, Inject, OnInit} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {AccountService} from 'src/app/api/account.service';
import {Router} from '@angular/router';
import {Observable} from 'rxjs';
import {Store} from '@ngrx/store';
import {accountSelector, AccountState} from 'src/app/store/selectors';
import {Login} from 'src/app/store/actions';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  isLoading = false;

  validateForm!: FormGroup;

  getState: Observable<any>;
  errorMessage: string = null;

  constructor(
    @Inject(forwardRef(() => FormBuilder)) private formBuilder: FormBuilder,
    private router: Router,
    private accountService: AccountService,
    private store: Store<AccountState>) {
    this.getState = store.select(accountSelector);
  }

  ngOnInit(): void {
    const self = this;
    const loginStatus = this.accountService.getLoginStatus();
    this.validateForm = this.formBuilder.group({
      id: [loginStatus === {} ? 'account' : this.accountService.getLoginStatus().id, [Validators.required]],
      password: [loginStatus === {} ? 'password' : this.accountService.getLoginStatus().password, [Validators.required]],
      remember: [loginStatus === {} ? true : this.accountService.getLoginStatus().remember]
    });

    this.getState.subscribe({
      next(state) {
        self.isLoading = false;
        self.errorMessage = state.errorMessage;
      }
    });
  }

  loginSubmit(): void {
    this.isLoading = true;
    this.store.dispatch(new Login(this.validateForm.value));
    // this.accountService.Login(this.validateForm.value)
    //   .pipe(
    //     tap(console.log),
    //     filter(x => x === 'Pass'),
    //     // delay(1000),
    //     concatMap(() => this.router.navigate(['/form/search']))
    //   )
    //   .subscribe({
    //     complete: () => {
    //       this.isLoading = false;
    //     }
    //   });
  }
}
