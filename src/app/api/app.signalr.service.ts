import {Injectable, OnDestroy} from '@angular/core';
import {HubConnection, HubConnectionBuilder, HubConnectionState} from '@microsoft/signalr';
import {environment} from '../../environments/environment';
import {BehaviorSubject, Subject} from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AppSignalRService implements OnDestroy {
  domain = environment.domain;
  filesChanged$ = new Subject();
  connectionEstablished$ = new BehaviorSubject<boolean>(false);

  private hubConnection: HubConnection;

  constructor() {
    this.createConnection();
    this.registerOnServerEvents();
    // this.startConnection();
  }

  ngOnDestroy(): void {
  }


  private createConnection() {
    this.hubConnection = new HubConnectionBuilder()
      .withUrl(`${this.domain}:7002/SignalR`)
      .withAutomaticReconnect()
      .build();
  }

  private startConnection() {
    if (this.hubConnection.state === HubConnectionState.Connected) {
      return;
    }

    this.hubConnection.start().then(
      () => {
        console.log('Connected');
        this.connectionEstablished$.next(true);
      },
      error => console.error(error)
    );
  }

  private registerOnServerEvents(): void {
    this.hubConnection.on('filesChanged', (data) => {
      this.filesChanged$.next(data);
    });
  }
}
