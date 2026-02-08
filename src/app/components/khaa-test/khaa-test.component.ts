import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { LispTestComponent } from "../lisp-test/lisp-test.component";

@Component({
  selector: 'app-khaa-test',
  standalone: true,
  imports: [CommonModule, LispTestComponent],
  templateUrl: './khaa-test.component.html',
  styleUrls: ['./khaa-test.component.scss']
})
export class KhaaTestComponent {
  constructor(private location: Location) {}

  customGoBack() {
    this.location.back(); // يرجع للصفحة السابقة
  }
cardsData = [
  { title: "المقطع الصوتى الثانى", content: "خروف ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الأول", content: "مخترع", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الرابع", content: "بطيخ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الثالث", content: "خوخ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  { title: "المقطع الصوتى الخامس", content: "اشتري مختار بطيخ و خوخ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
];
}
