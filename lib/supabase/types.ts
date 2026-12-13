/**
 * Database types for supabase-js. Hand-written to match
 * supabase/migrations/20261202000000_init_schema.sql.
 * Regenerate with: npx supabase gen types typescript --project-id <id> > lib/supabase/types.ts
 */
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[];

type Timestamps = { created_at: string; updated_at: string };

export type ProfileRow = { id: string; full_name: string | null; email: string | null } & Timestamps;
export type CourseRow = {
  id: string;
  slug: string;
  title: string;
  subtitle: string | null;
  description: string;
  overview_html: string | null;
  outcome: string | null;
  duration_label: string | null;
  price_zar: number;
  is_free: boolean;
  order: number;
  cover_image_url: string | null;
} & Timestamps;
export type LessonRow = {
  id: string;
  course_id: string;
  slug: string;
  title: string;
  summary: string | null;
  content_html: string;
  video_url: string | null;
  video_type: "youtube" | "mp4" | null;
  order: number;
  duration_minutes: number | null;
} & Timestamps;
export type LessonOutlineRow = {
  id: string;
  course_id: string;
  slug: string;
  title: string;
  summary: string | null;
  order: number;
  duration_minutes: number | null;
  has_video: boolean;
};
export type EnrollmentRow = {
  id: string;
  user_id: string;
  course_id: string;
  status: "active" | "cancelled";
  source: "free" | "payfast";
  payment_reference: string | null;
  paid_at: string | null;
  amount_zar: number;
} & Timestamps;
export type OrderStatus = "pending" | "paid" | "failed" | "cancelled";
export type OrderRow = {
  id: string;
  order_id: string;
  user_id: string | null;
  /** Exactly one of course_id and kit_id is set (orders_one_product_chk). */
  course_id: string | null;
  kit_id: string | null;
  amount_zar: number;
  status: OrderStatus;
  payfast_payment_id: string | null;
  payfast_signature: string | null;
  raw_payload: Json | null;
} & Timestamps;
export type UserProgressRow = {
  id: string;
  user_id: string;
  course_id: string;
  lesson_id: string;
  completed_at: string;
  created_at: string;
};

export type EventType = "workshop" | "setup_day";
export type EventRegistrationStatus = "registered" | "payment_link_sent" | "paid" | "attended" | "no_show" | "cancelled";
export type EventRegistrationRow = {
  id: string;
  event_type: EventType;
  event_start: string | null;
  full_name: string;
  email: string;
  whatsapp: string;
  business_name: string | null;
  business_type: string | null;
  area: string | null;
  privacy_ack_at: string;
  marketing_opt_in: boolean;
  status: EventRegistrationStatus;
  notes: string | null;
} & Timestamps;

export type StudioNeed = "website" | "automation" | "software" | "marketing" | "not_sure";
export type StudioHeardFrom = "free_course" | "paid_course" | "workshop" | "setup_day" | "google" | "referral" | "other";
export type StudioEnquiryStatus = "new" | "contacted" | "call_booked" | "quoted" | "won" | "lost" | "closed";
/** Table added by supabase/migrations/20261211000000_studio_enquiries.sql. */
export type StudioEnquiryRow = {
  id: string;
  full_name: string;
  email: string;
  whatsapp: string;
  business_name: string | null;
  needs: StudioNeed[];
  message: string | null;
  heard_from: StudioHeardFrom;
  status: StudioEnquiryStatus;
  notes: string | null;
} & Timestamps;

export type ReceptionistTrade =
  | "plumber"
  | "electrician"
  | "appliance_repair"
  | "handyman"
  | "pest_control"
  | "cleaning"
  | "other";
export type ReceptionistMissedCalls = "0-5" | "6-15" | "16+" | "not_sure";
export type ReceptionistWaitlistStatus = "waiting" | "invited" | "onboarded" | "not_interested" | "removed";
/** Tables added by supabase/migrations/20261212000000_receptionist_waitlist.sql. */
export type ReceptionistWaitlistRow = {
  id: string;
  full_name: string;
  business_name: string;
  trade: ReceptionistTrade;
  trade_other: string | null;
  area: string;
  email: string;
  mobile: string;
  missed_calls: ReceptionistMissedCalls;
  wants: string | null;
  consent_at: string;
  status: ReceptionistWaitlistStatus;
  notes: string | null;
} & Timestamps;
export type ReceptionistEventKind = "page_view" | "cta_click" | "submit";
export type ReceptionistEventRow = { id: number; kind: ReceptionistEventKind; source: string | null; created_at: string };

/** Table added by supabase/migrations/20261214000000_local_interest.sql (not yet applied). */
export type LocalInterestRow = {
  id: string;
  business_name: string;
  full_name: string;
  mobile: string;
  email: string | null;
  category: "trade" | "beauty" | "learning" | "pets" | "food" | "other";
  suburb: "pinelands" | "thornton" | "other";
  plan_interest: "not_sure" | "listing" | "starter" | "pro" | "plus";
  message: string | null;
  consent_at: string;
  status: "new" | "contacted" | "founding_member" | "not_interested" | "removed";
  notes: string | null;
} & Timestamps;

/** Tables added by supabase/migrations/20261213000000_business_kits.sql. */
export type KitRow = {
  id: string;
  slug: string;
  title: string;
  price_zar: number;
  on_sale: boolean;
  file_path: string | null;
  sort_order: number;
} & Timestamps;
export type KitPurchaseRow = {
  id: string;
  user_id: string;
  kit_id: string;
  order_id: string | null;
  amount_zar: number;
  purchased_at: string;
};

type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
type Table<Row, Insert, Rels extends unknown[] = []> = {
  Row: Row;
  Insert: Insert;
  Update: Partial<Insert>;
  Relationships: Rels;
};

export type Database = {
  public: {
    Tables: {
      profiles: Table<ProfileRow, Optional<ProfileRow, "full_name" | "email" | "created_at" | "updated_at">>;
      courses: Table<
        CourseRow,
        Optional<
          CourseRow,
          | "id"
          | "subtitle"
          | "description"
          | "overview_html"
          | "outcome"
          | "duration_label"
          | "price_zar"
          | "is_free"
          | "order"
          | "cover_image_url"
          | "created_at"
          | "updated_at"
        >
      >;
      lessons: Table<
        LessonRow,
        Optional<LessonRow, "id" | "summary" | "video_url" | "video_type" | "duration_minutes" | "created_at" | "updated_at">,
        [
          {
            foreignKeyName: "lessons_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
        ]
      >;
      enrollments: Table<
        EnrollmentRow,
        Optional<EnrollmentRow, "id" | "status" | "payment_reference" | "paid_at" | "amount_zar" | "created_at" | "updated_at">,
        [
          {
            foreignKeyName: "enrollments_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
        ]
      >;
      orders: Table<
        OrderRow,
        Optional<
          OrderRow,
          | "id"
          | "user_id"
          | "course_id"
          | "kit_id"
          | "status"
          | "payfast_payment_id"
          | "payfast_signature"
          | "raw_payload"
          | "created_at"
          | "updated_at"
        >,
        [
          {
            foreignKeyName: "orders_course_id_fkey";
            columns: ["course_id"];
            isOneToOne: false;
            referencedRelation: "courses";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "orders_kit_id_fkey";
            columns: ["kit_id"];
            isOneToOne: false;
            referencedRelation: "kits";
            referencedColumns: ["id"];
          },
        ]
      >;
      kits: Table<KitRow, Optional<KitRow, "id" | "on_sale" | "file_path" | "sort_order" | "created_at" | "updated_at">>;
      kit_purchases: Table<
        KitPurchaseRow,
        Optional<KitPurchaseRow, "id" | "order_id" | "purchased_at">,
        [
          {
            foreignKeyName: "kit_purchases_kit_id_fkey";
            columns: ["kit_id"];
            isOneToOne: false;
            referencedRelation: "kits";
            referencedColumns: ["id"];
          },
        ]
      >;
      user_progress: Table<
        UserProgressRow,
        Optional<UserProgressRow, "id" | "completed_at" | "created_at">,
        [
          {
            foreignKeyName: "user_progress_lesson_id_fkey";
            columns: ["lesson_id"];
            isOneToOne: false;
            referencedRelation: "lessons";
            referencedColumns: ["id"];
          },
        ]
      >;
      event_registrations: Table<
        EventRegistrationRow,
        Optional<
          EventRegistrationRow,
          | "id"
          | "event_start"
          | "business_name"
          | "business_type"
          | "area"
          | "privacy_ack_at"
          | "marketing_opt_in"
          | "status"
          | "notes"
          | "created_at"
          | "updated_at"
        >
      >;
      studio_enquiries: Table<
        StudioEnquiryRow,
        Optional<StudioEnquiryRow, "id" | "business_name" | "message" | "status" | "notes" | "created_at" | "updated_at">
      >;
      receptionist_waitlist: Table<
        ReceptionistWaitlistRow,
        Optional<
          ReceptionistWaitlistRow,
          "id" | "trade_other" | "wants" | "consent_at" | "status" | "notes" | "created_at" | "updated_at"
        >
      >;
      receptionist_events: Table<ReceptionistEventRow, Optional<ReceptionistEventRow, "id" | "source" | "created_at">>;
      local_interest: Table<
        LocalInterestRow,
        Optional<LocalInterestRow, "id" | "email" | "message" | "consent_at" | "status" | "notes" | "created_at" | "updated_at">
      >;
    };
    Views: {
      lesson_outlines: { Row: LessonOutlineRow; Relationships: [] };
    };
    Functions: {
      has_course_access: { Args: { p_course_id: string }; Returns: boolean };
      enrol_in_free_course: { Args: { p_course_id: string }; Returns: undefined };
    };
    Enums: { [_ in never]: never };
    CompositeTypes: { [_ in never]: never };
  };
};
