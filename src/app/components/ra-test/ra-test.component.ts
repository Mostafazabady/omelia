import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
import { LispTestComponent } from "../lisp-test/lisp-test.component";

@Component({
  selector: 'app-ra-test',
  standalone: true,
  imports: [CommonModule, LispTestComponent,],
  templateUrl: './ra-test.component.html',
  styleUrls: ['./ra-test.component.scss']
})


export class RaTestComponent {
  constructor(private location: Location) {}

  customGoBack() {
    this.location.back(); // يرجع للصفحة السابقة
  }
cardsData = [
  { title: "المقطع الصوتى الثانى", content: "رمان", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الأول", content: "شجرة", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الرابع", content: "عصفور", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الثالث", content: "سرير", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الخامس", content: "امر امير الامراء بحفر بئر في الصحراء", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
];


}
