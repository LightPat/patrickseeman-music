declare module 'ical.js' {
  type JCalComponent = [string, unknown[], JCalComponent[]];

  interface Time {
    toJSDate(): Date;
  }

  interface Component {
    getAllSubcomponents(name: string): Component[];
  }

  interface Event {
    readonly uid: string;
    readonly startDate: Time;
    readonly endDate: Time;
    readonly summary: string | null;
    readonly location: string | null;
  }

  const ICAL: {
    parse(input: string): JCalComponent;
    Component: new (jCal: JCalComponent) => Component;
    Event: new (component: Component) => Event;
  };

  export default ICAL;
}
