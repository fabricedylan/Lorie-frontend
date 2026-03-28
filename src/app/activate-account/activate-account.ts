import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-activate-account',
  imports: [],
  templateUrl: './activate-account.html',
  styleUrl: './activate-account.css'
})
export class ActivateAccount implements OnInit {
  message ='';
  success =false;

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private router:Router
  ){}
ngOnInit():void{
  const code =this.route.snapshot.queryParamMap.get('code');
  if(code){
    this.http.post(
   `http://localhost:8080/api/auth/activate?code=${code}`,
      {},
      {responseType:'text'}
    ).subscribe({

    next:(res) => {
      this.success = true;
      this.message = res;
      setTimeout(() => this.router.navigate(['/login']),3000);
    },
    error: (err) => {
      this.success = false;
      this.message =err.error||'Erreur activation' ;

    }
    });
  } else{
    this.message ='lien invalide ou code manquant';
  }
  }
}
