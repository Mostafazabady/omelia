import { Component } from '@angular/core';
import { CommonModule,Location } from '@angular/common';
import { LispTestComponent } from "../lisp-test/lisp-test.component";

@Component({
  selector: 'app-zaay-test',
  standalone: true,
  imports: [CommonModule, LispTestComponent],
  templateUrl: './zaay-test.component.html',
  styleUrls: ['./zaay-test.component.scss']
})
export class ZaayTestComponent {

  constructor(private location: Location) {}

  customGoBack() {
    this.location.back(); // يرجع للصفحة السابقة
  }
cardsData = [
  { title: "المقطع الصوتى الثانى", content: "منزل", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الأول", content: "زرافة", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الرابع", content: "زلزال", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الثالث", content: "خبز", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الخامس", content: "ذهب زين و زينب الي الخباز", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
];

}
