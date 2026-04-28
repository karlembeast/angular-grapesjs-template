import { Component } from '@angular/core';
import grapesjs from 'grapesjs';

@Component({
  selector: 'app-grapes-editor',
  templateUrl: './grapes-editor.component.html',
  styleUrls: ['./grapes-editor.component.scss']
})
export class GrapesEditorComponent {
  private editor: any;

  ngAfterViewInit(): void {
    this.editor = grapesjs.init({
      container: '#gjs',
      fromElement: false,
      width: 'auto',
      height: '100vh',
      storageManager: false
    });

    // Example: load existing template or insert initial HTML
    this.editor.setComponents('<h1>Hello from GrapesJS in Angular!</h1>');

    this.registerBlocks();

    this.savePage();

    // Add a custom button
    this.editor.Panels.addButton('options', {
      id: 'save-button',
      className: 'fa fa-floppy-o',  // font-awesome floppy icon
      command: 'save-html',
      attributes: { title: 'Save Page' },
    });
  }

  registerBlocks(){
    const bm = this.editor.BlockManager;

    bm.add('heading', {
      label: 'Heading',
      category: 'Document', 
      content: { type: 'text', content: 'Document Title', tagName: 'h1', editable: true}
    })

    bm.add('paragraph', {
      label: 'Paragraph',
      category: 'Document', 
      content: { type: 'text', content: 'Type your paragraph here ...', tagName: 'p', editable: true}
    })

    bm.add('image', {
      label: 'Image',
      category: 'Document', 
      content: '<img src="https://via.placeholder.com/200" alt="Image"/>',
    })
  }

  savePage(){
   this.editor.Commands.add('save-html', {
    run: (editor: any) => {
      const html = editor.getHtml();
      const css = editor.getCss();

      alert('Saved! Check console for output!');
      console.log('HTML: ', html);
      console.log('CSS: ', css);
    }
   })
  }
}
