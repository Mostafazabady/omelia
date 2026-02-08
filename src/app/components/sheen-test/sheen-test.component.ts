import { Component } from '@angular/core';
import { CommonModule,Location } from '@angular/common';
import { LispTestComponent } from "../lisp-test/lisp-test.component";

@Component({
  selector: 'app-sheen-test',
  standalone: true,
  imports: [CommonModule, LispTestComponent],
  templateUrl: './sheen-test.component.html',
  styleUrls: ['./sheen-test.component.scss']
})
export class SheenTestComponent {
  constructor(private location: Location) {}

  customGoBack() {
    this.location.back(); // يرجع للصفحة السابقة
  }
cardsData = [
  { title: "المقطع الصوتى الثانى", content: "شاطئ ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الأول", content: "حشرة", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الرابع", content: "كماش", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الثالث", content: "شاشة", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الخامس", content: "شاهد شاكر الماتش", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
];
}
