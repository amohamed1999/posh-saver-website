export interface Step {
  icon: string;
  title: string;
  text: string;
}

export interface DataReceive {
  title: string;
  text: string;
  steps: Step[];
}
