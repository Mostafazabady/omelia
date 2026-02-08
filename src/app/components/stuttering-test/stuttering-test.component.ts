import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { CommonModule, Location  } from '@angular/common';
import { NavbarAuthComponent } from "../navbar-auth/navbar-auth.component";
import { RouterModule } from '@angular/router';

interface Card {
  title: string;
  content: string;
  isRecording: boolean;
  isRecorded: boolean;
  audioChunks: Blob[];
  mediaRecorder: MediaRecorder | null;
  audioUrl: string | null;
  animationId: number | null;
  audioContext: AudioContext | null;
  analyser: AnalyserNode | any;
  dataArray: Uint8Array | any
}

@Component({
  selector: 'app-stuttering-test',
  standalone: true,
  imports: [CommonModule, NavbarAuthComponent, RouterModule],
  templateUrl: './stuttering-test.component.html',
  styleUrls: ['./stuttering-test.component.scss']
})
export class StutteringTestComponent {
  @Input() testTitle: string = 'اختبار التلعثم';
  @Input() description: string = 'استمع إلى المقاطع الصوتية التالية جيداً وكررها في التسجيل';
   @Input() cards: Card[] = [
    { title: "المقطع الصوتى الثانى", content: " كانت جعانة جدًا", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    { title: "المقطع الصوتى الأول", content: "كان يا ما كان، كان فيه حشرة صغيرة خرجت من عشها", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    { title: "المقطع الصوتى الرابع", content: "واستيقظت صباح اليوم التالي بنشاط، عشان تأكل حبة توت", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    { title: "المقطع الصوتى الثالث", content: "قررت إنها تأكل ورقة شجرة في اليوم الأول", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    { title: "المقطع الصوتى الخامس", content: "في اليوم الثالث اكلت تفاحتين", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    // { title: "المقطع الصوتى الخامس", content: "و في اليوم الرابع استمتعت بتناول ثلاث برتقالات لكي تشبع جوعها ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    // { title: "المقطع الصوتى الخامس", content: "استمرت في استكشاف الغابة و كل يوم كانت تكتشف اشياء جديدة ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    // { title: "المقطع الصوتى الخامس", content: "وصلت الي مرحلة ان معدتها بدات تؤلمها و شعرت بالتعب و عدم قدرتها علي الاكل ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    // { title: "المقطع الصوتى الخامس", content: "قضت يومين بدون ان تاكل اي شئ ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    // { title: "المقطع الصوتى الخامس", content: "و حتي وصلت في يوم اضطرت ان تاكل اوراق الشجر و استراجت بطنها و حست بالارتياح ", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
    // { title: "المقطع الصوتى الخامس", content: "سوهاج", isRecording: false, isRecorded: false, audioChunks: [], mediaRecorder: null, audioUrl: null, animationId: null, audioContext: null, analyser: null, dataArray: null },
  ];
  @Input() previousButtonText: string = 'السابق';
  @Input() nextButtonText: string = 'اظهار النتيجة';
  @Input() icons: string = 'fas fa-arrow-right';
  @Input() nextRoute: string = '/stuttering-result';
  // @Input() goBackFn!: () => void; // استقبال الدالة من المكون الأب

  @ViewChild('waveCanvas') waveCanvas!: ElementRef<HTMLCanvasElement>;


  constructor(private location: Location) {} // حقن خدمة Location

  goBack() {
    this.location.back(); // الرجوع للصفحة السابقة
  }

  
  async startRecording(index: number) {
    const card = this.cards[index];
    card.isRecording = true;
    card.isRecorded = true;
    card.audioChunks = [];
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      card.mediaRecorder = new MediaRecorder(stream);
      card.mediaRecorder.ondataavailable = (event) => card.audioChunks.push(event.data);
      card.mediaRecorder.onstop = () => this.onRecordingStop(index);
      card.mediaRecorder.start();

      card.audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const source = card.audioContext.createMediaStreamSource(stream);
      card.analyser = card.audioContext.createAnalyser();
      card.analyser.fftSize = 256;
      source.connect(card.analyser);

      card.dataArray = new Uint8Array(card.analyser.frequencyBinCount);
      this.startWaveAnimation(card); // بدء رسم تأثير الموجة
    } catch (error) {
      console.error('خطأ أثناء بدء التسجيل:', error);
    }
  }

  stopRecording(index: number) {
    const card = this.cards[index];
    if (card.mediaRecorder && card.isRecording) {
      card.mediaRecorder.stop();
      card.isRecording = false;
      if (card.audioContext) card.audioContext.close();
      if (card.animationId) cancelAnimationFrame(card.animationId);
    }
  }

  playRecording(index: number) {
    const card = this.cards[index];
    if (card.audioUrl) {
      const audio = new Audio(card.audioUrl);
      audio.play();
    }
  }

  deleteRecording(index: number) {
    const card = this.cards[index];
    card.audioUrl = null;
    card.isRecorded = false;
  }

  private onRecordingStop(index: number) {
    const card = this.cards[index];
    const audioBlob = new Blob(card.audioChunks, { type: 'audio/webm' });
    card.audioUrl = URL.createObjectURL(audioBlob);
    card.isRecorded = true;
  }

  private startWaveAnimation(card: Card) {
    if (!card.analyser || !card.dataArray || !this.waveCanvas) return;
    const canvas = this.waveCanvas.nativeElement;
    const context = canvas.getContext('2d');
    const animate = () => {
      card.animationId = requestAnimationFrame(animate);
      card.analyser.getByteTimeDomainData(card.dataArray!);
      context?.clearRect(0, 0, canvas.width, canvas.height);
      context?.beginPath();
      for (let i = 0; i < card.dataArray.length; i++) {
        const x = (i / card.dataArray.length) * canvas.width;
        const y = (card.dataArray[i] / 128) * canvas.height / 2;
        i === 0 ? context?.moveTo(x, y) : context?.lineTo(x, y);
      }
      context?.stroke();
    };
    animate();
  }

}
