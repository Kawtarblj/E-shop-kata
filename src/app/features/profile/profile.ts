import { Component , inject } from '@angular/core';
import { AuthService } from '@core/services/auth.service';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-profile',
  imports: [RouterLink],
  templateUrl: './profile.html',
  styleUrl: './profile.scss',
})
export class Profile {
  private auth =inject(AuthService);
   user = this.auth.user;
   uploadAvatar(event: Event) {

  const input = event.target as HTMLInputElement;


  if(input.files && input.files.length > 0) {

    const file = input.files[0];


    const reader = new FileReader();


    reader.onload = () => {

      const imageUrl = reader.result as string;

      this.auth.updateAvatar(imageUrl);

    };


    reader.readAsDataURL(file);

  }

}
}
