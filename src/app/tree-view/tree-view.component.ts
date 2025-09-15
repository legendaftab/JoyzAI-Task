import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { TreeNode } from '../tree-node.model';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-tree-view',
  standalone: true,
  imports: [NgFor,NgIf],
  templateUrl: './tree-view.component.html',
  styleUrl: './tree-view.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class TreeViewComponent {

  @Input() nodes: TreeNode[] = [];

  trackByKey(_: number, node: TreeNode) {
    return node.key;
  }
}
