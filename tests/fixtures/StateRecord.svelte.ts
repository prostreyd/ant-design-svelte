/** A record of a class with `$state` fields: they are accessors of the class, and `{ ...record }` leaves them out. */
export class StateRecord {
  key = $state('');
  name = $state('');
  children: StateRecord[] | undefined = $state();

  constructor(key: string, name: string, children?: StateRecord[]) {
    this.key = key;
    this.name = name;
    this.children = children;
  }
}
