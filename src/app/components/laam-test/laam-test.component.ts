import { Component } from '@angular/core';
import { CommonModule,Location } from '@angular/common';
import { LispTestComponent } from "../lisp-test/lisp-test.component";

@Component({
  selector: 'app-laam-test',
  standalone: true,
  imports: [CommonModule, LispTestComponent],
  templateUrl: './laam-test.component.html',
  styleUrls: ['./laam-test.component.scss']
})
export class LaamTestComponent {
  constructor(private location: Location) {}

  customGoBack() {
    this.location.back(); // يرجع للصفحة السابقة
  }
cardsData = [
  { title: "المقطع الصوتى الثانى", content: "ليمون ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الأول", content: "قلم", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الرابع", content: "رمل", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الثالث", content: "فلفل", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الخامس", content: "اكل نبيل ليمون و فلفل", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
];
}
