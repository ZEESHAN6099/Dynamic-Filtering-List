import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'filter',
})
export class FilterPipe implements PipeTransform {
  transform(items: any[], searchText: string): string[] {
    if (!items) {
      return [];
    }
    if (!searchText || !items) {
      return items;
    }

    searchText = searchText.toLowerCase();
    return items.filter((item) => item.toLowerCase().includes(searchText));
  }
}
