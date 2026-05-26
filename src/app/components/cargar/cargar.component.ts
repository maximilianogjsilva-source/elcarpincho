import { Component, ElementRef, Input, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ProductSave, ProductSaveBuilder } from '../../models/new/product';
import { ProductService } from '../../services/new/product.service';

@Component({
  selector: 'app-cargar',
  imports: [FormsModule, RouterModule],
  templateUrl: './cargar.component.html',
  styleUrl: './cargar.component.css'
})
export class CargarComponent {

  @Input() productSave!: ProductSave;
  @Input() newCat!: string;
  @ViewChild('imageInput') imageInput!: ElementRef;
  categories: string[];
  imageFile!: File;
  imagePreview!: String | null;

  constructor(private productService: ProductService) {
    this.productSave = new ProductSaveBuilder().build();
    this.categories = [];
  }

  addCat() {
    const c = this.newCat.trim();
    if (c && !this.categories.includes(c)) {
      this.categories.push(c);
      this.newCat = '';
    }
  }
  removeCat(label: string) {
    this.categories = this.categories.filter(c => c !== label);
  }
  onFileSelected(event: any) {
    const f = event.target.files[0];
    this.imageFile = f ? f : undefined;

    const reader = new FileReader();
    reader.onload = () => {
      this.imagePreview = reader.result as string;
    }
    reader.readAsDataURL(f);
  }

  clean() {
    this.productSave = new ProductSaveBuilder().build();
    this.newCat = '';
    this.categories = [];
    this.imagePreview = null;
    this.imageInput.nativeElement.value = '';
  }

  submit() {

    console.log(this.imageFile.name + this.imageFile.type);

    this.productSave.categories = this.categories;

    this.productService.save(this.productSave, this.imageFile)
      .subscribe({
        next: (res) => {
          console.log('Product save: ' + res);
          this.clean();
        },
        error: (err) => {
          console.error(err);
        }
      });
  }


}
