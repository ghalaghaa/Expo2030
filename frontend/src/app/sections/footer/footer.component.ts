import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  year = new Date().getFullYear();
  columns = [
    { title: 'كن جزءًا من الحدث', links: ['فرص المشاركة', 'الشراكات التجارية', 'تسجيل الموردين'] },
    { title: 'اكتشف إكسبو', links: ['عن إكسبو 2030 الرياض', 'الأخبار والمستجدات', 'الأسئلة الشائعة', 'تواصل معنا'] },
    { title: 'تابعنا', links: ['لينكدإن ↗', 'إنستغرام ↗', 'منصة إكس ↗'] },
  ];
}
