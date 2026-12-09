export type Project = {
  id:string; title:string; title_ar:string; slug:string; category:string; category_ar:string;
  summary:string; summary_ar:string; description:string; description_ar:string;
  cover_url:string|null; gallery:string[]; featured:boolean; published:boolean; created_at:string;
};
export type Service = {
  id:string; title:string; title_ar:string; slug:string; description:string; description_ar:string;
  icon:string; published:boolean; sort_order:number;
};
export type Inquiry = {
  id:string; name:string; email:string; company:string|null; service:string|null; budget:string|null;
  message:string; status:"new"|"contacted"|"in_progress"|"closed"; created_at:string;
};
export type SiteSetting = {key:string;value:string};
