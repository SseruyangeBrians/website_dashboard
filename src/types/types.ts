export interface TeamMember {
  id?: number;
  name: string;
  position: string;
  team_category_id: number;
  image_url: string;
  facebook_url: string;
  linked_in_url: string;
  twitter_url: string;
}

export interface TeamCategoryModel{
  id?:string;
  team_name: string;
}