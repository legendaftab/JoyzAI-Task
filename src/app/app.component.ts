import { Component } from '@angular/core';
import { TreeNode } from './tree-node.model';
import { TreeViewComponent } from "./tree-view/tree-view.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TreeViewComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'tree-demo';

  treeNodes: TreeNode[] = [buildTree("a", tree)];
}

export function buildTree(rootKey: string, treeObj: Record<string, string[]>): TreeNode {
  const node: TreeNode = { key: rootKey };
  if (treeObj[rootKey]) {
    node.children = treeObj[rootKey].map(childKey => buildTree(childKey, treeObj));
  }
  return node;
}

export const tree = {
  a: ["b", "c"],
  b: ["d", "e"],
  c: ["f", "g"],
  e: ["h", "i"],
  f: ["j", "k"]
};

