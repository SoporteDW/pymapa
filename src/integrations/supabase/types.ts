export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          activity_ref: string | null
          content_status: string
          created_at: string
          done_at: string | null
          done_by: string | null
          due_date: string | null
          id: string
          intervention_id: string
          mapping_status: string
          organization_id: string
          responsible_label: string | null
          state: Database["public"]["Enums"]["execution_state"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_ref?: string | null
          content_status?: string
          created_at?: string
          done_at?: string | null
          done_by?: string | null
          due_date?: string | null
          id?: string
          intervention_id: string
          mapping_status?: string
          organization_id: string
          responsible_label?: string | null
          state?: Database["public"]["Enums"]["execution_state"]
          title: string
          updated_at?: string
        }
        Update: {
          activity_ref?: string | null
          content_status?: string
          created_at?: string
          done_at?: string | null
          done_by?: string | null
          due_date?: string | null
          id?: string
          intervention_id?: string
          mapping_status?: string
          organization_id?: string
          responsible_label?: string | null
          state?: Database["public"]["Enums"]["execution_state"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "activities_intervention_id_fkey"
            columns: ["intervention_id"]
            isOneToOne: false
            referencedRelation: "interventions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activities_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_assisted_analyses: {
        Row: {
          analysis_type: string
          assessment_id: string
          capability_id: string
          contract_version: string
          created_at: string
          evidence_refs: NonNullable<Json>
          id: string
          input_refs: NonNullable<Json>
          items: NonNullable<Json>
          model: string
          organization_id: string
          provider: string
          rejected_items: NonNullable<Json>
          requested_by: string
          run_id: string | null
          service_version: string
        }
        ComputedFields: never
        Insert: {
          analysis_type?: string
          assessment_id: string
          capability_id: string
          contract_version: string
          created_at?: string
          evidence_refs?: NonNullable<Json>
          id?: string
          input_refs: NonNullable<Json>
          items: NonNullable<Json>
          model: string
          organization_id: string
          provider: string
          rejected_items?: NonNullable<Json>
          requested_by: string
          run_id?: string | null
          service_version: string
        }
        Update: {
          analysis_type?: string
          assessment_id?: string
          capability_id?: string
          contract_version?: string
          created_at?: string
          evidence_refs?: NonNullable<Json>
          id?: string
          input_refs?: NonNullable<Json>
          items?: NonNullable<Json>
          model?: string
          organization_id?: string
          provider?: string
          rejected_items?: NonNullable<Json>
          requested_by?: string
          run_id?: string | null
          service_version?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_assisted_analyses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_assisted_analysis_reviews: {
        Row: {
          accepted_action: string | null
          analysis_id: string
          created_at: string
          decision: string
          id: string
          item_id: string
          note: string
          organization_id: string
          reviewed_by: string
        }
        ComputedFields: never
        Insert: {
          accepted_action?: string | null
          analysis_id: string
          created_at?: string
          decision: string
          id?: string
          item_id: string
          note: string
          organization_id: string
          reviewed_by?: string
        }
        Update: {
          accepted_action?: string | null
          analysis_id?: string
          created_at?: string
          decision?: string
          id?: string
          item_id?: string
          note?: string
          organization_id?: string
          reviewed_by?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_assisted_analysis_reviews_analysis_id_fkey"
            columns: ["analysis_id"]
            isOneToOne: false
            referencedRelation: "ai_assisted_analyses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ai_assisted_analysis_reviews_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      assessment_snapshots: {
        Row: {
          assessment_id: string
          case_id: string
          created_at: string
          created_by: string | null
          engine_version: string
          id: string
          knowledge_version_id: string
          organization_id: string
          payload: NonNullable<Json>
          reason: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          case_id: string
          created_at?: string
          created_by?: string | null
          engine_version: string
          id?: string
          knowledge_version_id: string
          organization_id: string
          payload: NonNullable<Json>
          reason: string
        }
        Update: {
          assessment_id?: string
          case_id?: string
          created_at?: string
          created_by?: string | null
          engine_version?: string
          id?: string
          knowledge_version_id?: string
          organization_id?: string
          payload?: NonNullable<Json>
          reason?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessment_snapshots_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_snapshots_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_snapshots_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessment_snapshots_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      assessments: {
        Row: {
          case_id: string
          closed_at: string | null
          created_at: string
          id: string
          knowledge_version_id: string
          organization_id: string
          started_at: string | null
          type: Database["public"]["Enums"]["assessment_type"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          case_id: string
          closed_at?: string | null
          created_at?: string
          id?: string
          knowledge_version_id: string
          organization_id: string
          started_at?: string | null
          type?: Database["public"]["Enums"]["assessment_type"]
          updated_at?: string
        }
        Update: {
          case_id?: string
          closed_at?: string | null
          created_at?: string
          id?: string
          knowledge_version_id?: string
          organization_id?: string
          started_at?: string | null
          type?: Database["public"]["Enums"]["assessment_type"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assessments_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assessments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      assignments: {
        Row: {
          assessment_id: string
          created_at: string
          created_by: string | null
          delegated_from_assignment_id: string | null
          delegation_reason: string | null
          id: string
          organization_id: string
          respondent_id: string
          scope_ref: string
          scope_type: Database["public"]["Enums"]["assignment_scope_type"]
          status: Database["public"]["Enums"]["assignment_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          created_at?: string
          created_by?: string | null
          delegated_from_assignment_id?: string | null
          delegation_reason?: string | null
          id?: string
          organization_id: string
          respondent_id: string
          scope_ref: string
          scope_type: Database["public"]["Enums"]["assignment_scope_type"]
          status?: Database["public"]["Enums"]["assignment_status"]
          updated_at?: string
        }
        Update: {
          assessment_id?: string
          created_at?: string
          created_by?: string | null
          delegated_from_assignment_id?: string | null
          delegation_reason?: string | null
          id?: string
          organization_id?: string
          respondent_id?: string
          scope_ref?: string
          scope_type?: Database["public"]["Enums"]["assignment_scope_type"]
          status?: Database["public"]["Enums"]["assignment_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "assignments_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_delegated_from_assignment_id_fkey"
            columns: ["delegated_from_assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "assignments_respondent_id_fkey"
            columns: ["respondent_id"]
            isOneToOne: false
            referencedRelation: "respondents"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_events: {
        Row: {
          actor_user_id: string | null
          assessment_id: string | null
          created_at: string
          detail: Json | null
          event_type: Database["public"]["Enums"]["audit_event_type"]
          id: string
          organization_id: string
          subject_id: string | null
          subject_table: string
        }
        ComputedFields: never
        Insert: {
          actor_user_id?: string | null
          assessment_id?: string | null
          created_at?: string
          detail?: Json | null
          event_type: Database["public"]["Enums"]["audit_event_type"]
          id?: string
          organization_id: string
          subject_id?: string | null
          subject_table: string
        }
        Update: {
          actor_user_id?: string | null
          assessment_id?: string | null
          created_at?: string
          detail?: Json | null
          event_type?: Database["public"]["Enums"]["audit_event_type"]
          id?: string
          organization_id?: string
          subject_id?: string | null
          subject_table?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_events_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_events_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      cases: {
        Row: {
          created_at: string
          id: string
          name: string
          organization_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          organization_id: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          organization_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cases_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      coverage_canonical_acquisitions: {
        Row: {
          acquisition_ref: string
          capability_id: string
          knowledge_version_id: string
          pack_checksum: string
          pack_id: string
          pack_version: string
          source_text: string
          variable_refs: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          acquisition_ref: string
          capability_id: string
          knowledge_version_id: string
          pack_checksum: string
          pack_id: string
          pack_version: string
          source_text: string
          variable_refs: NonNullable<Json>
        }
        Update: {
          acquisition_ref?: string
          capability_id?: string
          knowledge_version_id?: string
          pack_checksum?: string
          pack_id?: string
          pack_version?: string
          source_text?: string
          variable_refs?: NonNullable<Json>
        }
        Relationships: []
      }
      coverage_criteria_catalog: {
        Row: {
          acquisition_ref: string
          approval_reference: string
          approval_status: string
          capability_id: string
          components: NonNullable<Json>
          criteria_version: string
          knowledge_version_id: string
          mapping_target_type: string
          proposal_detail: Json | null
        }
        ComputedFields: never
        Insert: {
          acquisition_ref: string
          approval_reference: string
          approval_status?: string
          capability_id: string
          components: NonNullable<Json>
          criteria_version: string
          knowledge_version_id: string
          mapping_target_type: string
          proposal_detail?: Json | null
        }
        Update: {
          acquisition_ref?: string
          approval_reference?: string
          approval_status?: string
          capability_id?: string
          components?: NonNullable<Json>
          criteria_version?: string
          knowledge_version_id?: string
          mapping_target_type?: string
          proposal_detail?: Json | null
        }
        Relationships: []
      }
      coverage_criteria_events: {
        Row: {
          acquisition_ref: string
          capability_id: string
          created_at: string
          criteria_version: string
          detail: NonNullable<Json>
          event_type: string
          id: string
          knowledge_version_id: string
        }
        ComputedFields: never
        Insert: {
          acquisition_ref: string
          capability_id: string
          created_at?: string
          criteria_version: string
          detail: NonNullable<Json>
          event_type: string
          id?: string
          knowledge_version_id: string
        }
        Update: {
          acquisition_ref?: string
          capability_id?: string
          created_at?: string
          criteria_version?: string
          detail?: NonNullable<Json>
          event_type?: string
          id?: string
          knowledge_version_id?: string
        }
        Relationships: []
      }
      coverage_decisions: {
        Row: {
          actor_user_id: string
          assessment_id: string
          created_at: string
          declaration: NonNullable<Json>
          id: string
          mapping_id: string
          organization_id: string
          result: NonNullable<Json>
          revision: number
        }
        ComputedFields: never
        Insert: {
          actor_user_id: string
          assessment_id: string
          created_at?: string
          declaration: NonNullable<Json>
          id: string
          mapping_id: string
          organization_id: string
          result: NonNullable<Json>
          revision: number
        }
        Update: {
          actor_user_id?: string
          assessment_id?: string
          created_at?: string
          declaration?: NonNullable<Json>
          id?: string
          mapping_id?: string
          organization_id?: string
          result?: NonNullable<Json>
          revision?: number
        }
        Relationships: [
          {
            foreignKeyName: "coverage_decisions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_decisions_mapping_id_fkey"
            columns: ["mapping_id"]
            isOneToOne: false
            referencedRelation: "fragment_mappings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_decisions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      coverage_pilot_authorizations: {
        Row: {
          acquisition_ref: string
          active: boolean
          assessment_id: string
          authorization_reference: string
          capability_id: string
          created_at: string
          criteria_version: string
          id: string
          knowledge_version_id: string
          organization_id: string
          synthetic_qa: boolean
        }
        ComputedFields: never
        Insert: {
          acquisition_ref: string
          active?: boolean
          assessment_id: string
          authorization_reference: string
          capability_id: string
          created_at?: string
          criteria_version: string
          id?: string
          knowledge_version_id: string
          organization_id: string
          synthetic_qa?: boolean
        }
        Update: {
          acquisition_ref?: string
          active?: boolean
          assessment_id?: string
          authorization_reference?: string
          capability_id?: string
          created_at?: string
          criteria_version?: string
          id?: string
          knowledge_version_id?: string
          organization_id?: string
          synthetic_qa?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "coverage_pilot_authorizations_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "coverage_pilot_authorizations_knowledge_version_id_capabil_fkey"
            columns: [
              "knowledge_version_id",
              "capability_id",
              "acquisition_ref",
              "criteria_version",
            ]
            isOneToOne: false
            referencedRelation: "coverage_criteria_catalog"
            referencedColumns: [
              "knowledge_version_id",
              "capability_id",
              "acquisition_ref",
              "criteria_version",
            ]
          },
          {
            foreignKeyName: "coverage_pilot_authorizations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      deliverables: {
        Row: {
          activity_id: string
          created_at: string
          evidence_id: string | null
          id: string
          note: string | null
          organization_id: string
          registered_at: string
          registered_by: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          created_at?: string
          evidence_id?: string | null
          id?: string
          note?: string | null
          organization_id: string
          registered_at?: string
          registered_by?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          activity_id?: string
          created_at?: string
          evidence_id?: string | null
          id?: string
          note?: string | null
          organization_id?: string
          registered_at?: string
          registered_by?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "deliverables_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverables_evidence_id_fkey"
            columns: ["evidence_id"]
            isOneToOne: false
            referencedRelation: "evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "deliverables_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      derived_dependency_references: {
        Row: {
          assessment_id: string
          cause: string
          created_at: string
          executable: boolean
          finding_id: string | null
          id: string
          note: string | null
          organization_id: string
          source_capability_id: string
          target_capability_id: string | null
          target_domain_id: string | null
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          cause: string
          created_at?: string
          executable?: boolean
          finding_id?: string | null
          id?: string
          note?: string | null
          organization_id: string
          source_capability_id: string
          target_capability_id?: string | null
          target_domain_id?: string | null
        }
        Update: {
          assessment_id?: string
          cause?: string
          created_at?: string
          executable?: boolean
          finding_id?: string | null
          id?: string
          note?: string | null
          organization_id?: string
          source_capability_id?: string
          target_capability_id?: string | null
          target_domain_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "derived_dependency_references_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "derived_dependency_references_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "derived_dependency_references_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      document_extractions: {
        Row: {
          completed_at: string | null
          created_at: string
          error_detail: Json | null
          evidence_version_id: string
          extraction_version: number
          id: string
          knowledge_version_id: string
          model_id: string
          model_provider: string
          organization_id: string
          prompt_ref: string
          started_at: string | null
          status: Database["public"]["Enums"]["extraction_status"]
          superseded_by_extraction_id: string | null
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          created_at?: string
          error_detail?: Json | null
          evidence_version_id: string
          extraction_version: number
          id?: string
          knowledge_version_id: string
          model_id: string
          model_provider: string
          organization_id: string
          prompt_ref: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["extraction_status"]
          superseded_by_extraction_id?: string | null
        }
        Update: {
          completed_at?: string | null
          created_at?: string
          error_detail?: Json | null
          evidence_version_id?: string
          extraction_version?: number
          id?: string
          knowledge_version_id?: string
          model_id?: string
          model_provider?: string
          organization_id?: string
          prompt_ref?: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["extraction_status"]
          superseded_by_extraction_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "document_extractions_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_extractions_organization_id_evidence_version_id_fkey"
            columns: ["organization_id", "evidence_version_id"]
            isOneToOne: false
            referencedRelation: "evidence_versions"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "document_extractions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "document_extractions_superseded_by_extraction_id_fkey"
            columns: ["superseded_by_extraction_id"]
            isOneToOne: false
            referencedRelation: "document_extractions"
            referencedColumns: ["id"]
          },
        ]
      }
      evaluation_runs: {
        Row: {
          assessment_id: string
          completed_at: string | null
          created_at: string
          engine_version: string
          id: string
          knowledge_version_id: string
          organization_id: string
          started_at: string | null
          status: Database["public"]["Enums"]["evaluation_run_status"]
          trigger: Database["public"]["Enums"]["evaluation_run_trigger"]
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          completed_at?: string | null
          created_at?: string
          engine_version: string
          id?: string
          knowledge_version_id: string
          organization_id: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["evaluation_run_status"]
          trigger: Database["public"]["Enums"]["evaluation_run_trigger"]
        }
        Update: {
          assessment_id?: string
          completed_at?: string | null
          created_at?: string
          engine_version?: string
          id?: string
          knowledge_version_id?: string
          organization_id?: string
          started_at?: string | null
          status?: Database["public"]["Enums"]["evaluation_run_status"]
          trigger?: Database["public"]["Enums"]["evaluation_run_trigger"]
        }
        Relationships: [
          {
            foreignKeyName: "evaluation_runs_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluation_runs_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evaluation_runs_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence: {
        Row: {
          assessment_id: string
          candidate_ref: string | null
          captured_at: string | null
          case_id: string
          created_at: string
          evidence_type: string
          external_reference: string | null
          id: string
          note: string | null
          organization_id: string
          respondent_id: string | null
          source: Database["public"]["Enums"]["evidence_source"]
          storage_bucket: string | null
          storage_path: string | null
          submitted_by: string | null
          title: string | null
          updated_at: string
          upload_context_capability_id: string | null
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          candidate_ref?: string | null
          captured_at?: string | null
          case_id: string
          created_at?: string
          evidence_type: string
          external_reference?: string | null
          id?: string
          note?: string | null
          organization_id: string
          respondent_id?: string | null
          source: Database["public"]["Enums"]["evidence_source"]
          storage_bucket?: string | null
          storage_path?: string | null
          submitted_by?: string | null
          title?: string | null
          updated_at?: string
          upload_context_capability_id?: string | null
        }
        Update: {
          assessment_id?: string
          candidate_ref?: string | null
          captured_at?: string | null
          case_id?: string
          created_at?: string
          evidence_type?: string
          external_reference?: string | null
          id?: string
          note?: string | null
          organization_id?: string
          respondent_id?: string | null
          source?: Database["public"]["Enums"]["evidence_source"]
          storage_bucket?: string | null
          storage_path?: string | null
          submitted_by?: string | null
          title?: string | null
          updated_at?: string
          upload_context_capability_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "evidence_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "evidence_respondent_id_fkey"
            columns: ["respondent_id"]
            isOneToOne: false
            referencedRelation: "respondents"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_fragments: {
        Row: {
          created_at: string
          extraction_id: string
          id: string
          locator: NonNullable<Json>
          organization_id: string
          sequence_index: number
          text_sha256: string
          verbatim_text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          extraction_id: string
          id?: string
          locator: NonNullable<Json>
          organization_id: string
          sequence_index: number
          text_sha256: string
          verbatim_text: string
        }
        Update: {
          created_at?: string
          extraction_id?: string
          id?: string
          locator?: NonNullable<Json>
          organization_id?: string
          sequence_index?: number
          text_sha256?: string
          verbatim_text?: string
        }
        Relationships: [
          {
            foreignKeyName: "evidence_fragments_organization_id_extraction_id_fkey"
            columns: ["organization_id", "extraction_id"]
            isOneToOne: false
            referencedRelation: "document_extractions"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "evidence_fragments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      evidence_versions: {
        Row: {
          byte_size: number | null
          content_sha256: string
          created_at: string
          created_by: string | null
          evidence_id: string
          id: string
          mime_type: string | null
          organization_id: string
          storage_bucket: string | null
          storage_path: string | null
          version_number: number
        }
        ComputedFields: never
        Insert: {
          byte_size?: number | null
          content_sha256: string
          created_at?: string
          created_by?: string | null
          evidence_id: string
          id?: string
          mime_type?: string | null
          organization_id: string
          storage_bucket?: string | null
          storage_path?: string | null
          version_number: number
        }
        Update: {
          byte_size?: number | null
          content_sha256?: string
          created_at?: string
          created_by?: string | null
          evidence_id?: string
          id?: string
          mime_type?: string | null
          organization_id?: string
          storage_bucket?: string | null
          storage_path?: string | null
          version_number?: number
        }
        Relationships: [
          {
            foreignKeyName: "evidence_versions_organization_id_evidence_id_fkey"
            columns: ["organization_id", "evidence_id"]
            isOneToOne: false
            referencedRelation: "evidence"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "evidence_versions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      finding_evidence: {
        Row: {
          created_at: string
          evidence_id: string
          finding_id: string
          id: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_id: string
          finding_id: string
          id?: string
          organization_id: string
        }
        Update: {
          created_at?: string
          evidence_id?: string
          finding_id?: string
          id?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "finding_evidence_evidence_id_fkey"
            columns: ["evidence_id"]
            isOneToOne: false
            referencedRelation: "evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finding_evidence_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finding_evidence_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      finding_observations: {
        Row: {
          created_at: string
          finding_id: string
          id: string
          observation_id: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          finding_id: string
          id?: string
          observation_id: string
          organization_id: string
        }
        Update: {
          created_at?: string
          finding_id?: string
          id?: string
          observation_id?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "finding_observations_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finding_observations_observation_id_fkey"
            columns: ["observation_id"]
            isOneToOne: false
            referencedRelation: "observations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finding_observations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      finding_resolution_states: {
        Row: {
          assessment_id: string
          capability_id: string
          created_at: string
          detail: Json | null
          evaluation_run_id: string
          evidence_ids: string[]
          finding_ref: string
          id: string
          knowledge_version_id: string
          observation_ids: string[]
          organization_id: string
          reason: string
          resolution_acquisition_refs: string[]
          resolution_requirement: string
          status: string
          unresolved_states: string[]
          variable_states: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          capability_id: string
          created_at?: string
          detail?: Json | null
          evaluation_run_id: string
          evidence_ids?: string[]
          finding_ref: string
          id?: string
          knowledge_version_id: string
          observation_ids?: string[]
          organization_id: string
          reason: string
          resolution_acquisition_refs?: string[]
          resolution_requirement: string
          status: string
          unresolved_states?: string[]
          variable_states?: NonNullable<Json>
        }
        Update: {
          assessment_id?: string
          capability_id?: string
          created_at?: string
          detail?: Json | null
          evaluation_run_id?: string
          evidence_ids?: string[]
          finding_ref?: string
          id?: string
          knowledge_version_id?: string
          observation_ids?: string[]
          organization_id?: string
          reason?: string
          resolution_acquisition_refs?: string[]
          resolution_requirement?: string
          status?: string
          unresolved_states?: string[]
          variable_states?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "finding_resolution_states_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finding_resolution_states_evaluation_run_id_fkey"
            columns: ["evaluation_run_id"]
            isOneToOne: false
            referencedRelation: "evaluation_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finding_resolution_states_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "finding_resolution_states_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      findings: {
        Row: {
          assessment_id: string
          capability_id: string
          case_id: string
          created_at: string
          detail: Json | null
          engine_version: string
          evaluation_run_id: string
          finding_ref: string
          id: string
          knowledge_pack_id: string
          knowledge_pack_version: string
          knowledge_version_id: string
          lifecycle_state: Database["public"]["Enums"]["finding_lifecycle_state"]
          organization_id: string
          polarity: Database["public"]["Enums"]["finding_polarity"]
          reviewed_at: string | null
          reviewed_by: string | null
          rule_refs: string[]
          severity_qualitative: string | null
          severity_reason: string
          superseded_by_finding_id: string | null
          updated_at: string
          variable_refs: string[]
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          capability_id: string
          case_id: string
          created_at?: string
          detail?: Json | null
          engine_version: string
          evaluation_run_id: string
          finding_ref: string
          id?: string
          knowledge_pack_id: string
          knowledge_pack_version: string
          knowledge_version_id: string
          lifecycle_state?: Database["public"]["Enums"]["finding_lifecycle_state"]
          organization_id: string
          polarity: Database["public"]["Enums"]["finding_polarity"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          rule_refs?: string[]
          severity_qualitative?: string | null
          severity_reason?: string
          superseded_by_finding_id?: string | null
          updated_at?: string
          variable_refs?: string[]
        }
        Update: {
          assessment_id?: string
          capability_id?: string
          case_id?: string
          created_at?: string
          detail?: Json | null
          engine_version?: string
          evaluation_run_id?: string
          finding_ref?: string
          id?: string
          knowledge_pack_id?: string
          knowledge_pack_version?: string
          knowledge_version_id?: string
          lifecycle_state?: Database["public"]["Enums"]["finding_lifecycle_state"]
          organization_id?: string
          polarity?: Database["public"]["Enums"]["finding_polarity"]
          reviewed_at?: string | null
          reviewed_by?: string | null
          rule_refs?: string[]
          severity_qualitative?: string | null
          severity_reason?: string
          superseded_by_finding_id?: string | null
          updated_at?: string
          variable_refs?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "findings_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "findings_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "findings_evaluation_run_id_fkey"
            columns: ["evaluation_run_id"]
            isOneToOne: false
            referencedRelation: "evaluation_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "findings_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "findings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "findings_superseded_by_finding_id_fkey"
            columns: ["superseded_by_finding_id"]
            isOneToOne: false
            referencedRelation: "findings"
            referencedColumns: ["id"]
          },
        ]
      }
      follow_ups: {
        Row: {
          activity_id: string
          case_id: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          evidence_id: string | null
          id: string
          note: string | null
          organization_id: string
          status: Database["public"]["Enums"]["follow_up_outcome"]
          updated_at: string
          validation_id: string
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          case_id: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          evidence_id?: string | null
          id?: string
          note?: string | null
          organization_id: string
          status?: Database["public"]["Enums"]["follow_up_outcome"]
          updated_at?: string
          validation_id: string
        }
        Update: {
          activity_id?: string
          case_id?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          evidence_id?: string | null
          id?: string
          note?: string | null
          organization_id?: string
          status?: Database["public"]["Enums"]["follow_up_outcome"]
          updated_at?: string
          validation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "follow_ups_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follow_ups_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follow_ups_evidence_id_fkey"
            columns: ["evidence_id"]
            isOneToOne: false
            referencedRelation: "evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follow_ups_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "follow_ups_validation_id_fkey"
            columns: ["validation_id"]
            isOneToOne: false
            referencedRelation: "validations"
            referencedColumns: ["id"]
          },
        ]
      }
      fragment_interpretations: {
        Row: {
          created_at: string
          fragment_id: string
          id: string
          model_id: string
          model_provider: string
          organization_id: string
          prompt_ref: string
          statement: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          fragment_id: string
          id?: string
          model_id: string
          model_provider: string
          organization_id: string
          prompt_ref: string
          statement: string
        }
        Update: {
          created_at?: string
          fragment_id?: string
          id?: string
          model_id?: string
          model_provider?: string
          organization_id?: string
          prompt_ref?: string
          statement?: string
        }
        Relationships: [
          {
            foreignKeyName: "fragment_interpretations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fragment_interpretations_organization_id_fragment_id_fkey"
            columns: ["organization_id", "fragment_id"]
            isOneToOne: false
            referencedRelation: "evidence_fragments"
            referencedColumns: ["organization_id", "id"]
          },
        ]
      }
      fragment_mappings: {
        Row: {
          admission_basis:
            | Database["public"]["Enums"]["mapping_admission_basis"]
            | null
          admission_rule_ref: string | null
          assessment_id: string
          capability_id: string
          coverage_acquisition_ref: string | null
          coverage_decided_at: string | null
          coverage_decided_by: string | null
          coverage_evaluation: Json | null
          coverage_justification: string | null
          coverage_revision: number
          coverage_scope: string
          created_at: string
          decision_note: string | null
          factual_correspondence_ref: string | null
          fragment_id: string
          id: string
          interpretation_id: string | null
          knowledge_pack_id: string
          knowledge_pack_version: string
          knowledge_version_id: string
          organization_id: string
          proposed_by: Database["public"]["Enums"]["mapping_proposer"]
          proposer_model_id: string | null
          status: Database["public"]["Enums"]["mapping_status"]
          supersedes_mapping_id: string | null
          target_ref: string
          target_type: Database["public"]["Enums"]["mapping_target_type"]
          updated_at: string
          validated_at: string | null
          validated_by: string | null
        }
        ComputedFields: never
        Insert: {
          admission_basis?:
            | Database["public"]["Enums"]["mapping_admission_basis"]
            | null
          admission_rule_ref?: string | null
          assessment_id: string
          capability_id: string
          coverage_acquisition_ref?: string | null
          coverage_decided_at?: string | null
          coverage_decided_by?: string | null
          coverage_evaluation?: Json | null
          coverage_justification?: string | null
          coverage_revision?: number
          coverage_scope?: string
          created_at?: string
          decision_note?: string | null
          factual_correspondence_ref?: string | null
          fragment_id: string
          id?: string
          interpretation_id?: string | null
          knowledge_pack_id: string
          knowledge_pack_version: string
          knowledge_version_id: string
          organization_id: string
          proposed_by: Database["public"]["Enums"]["mapping_proposer"]
          proposer_model_id?: string | null
          status?: Database["public"]["Enums"]["mapping_status"]
          supersedes_mapping_id?: string | null
          target_ref: string
          target_type: Database["public"]["Enums"]["mapping_target_type"]
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Update: {
          admission_basis?:
            | Database["public"]["Enums"]["mapping_admission_basis"]
            | null
          admission_rule_ref?: string | null
          assessment_id?: string
          capability_id?: string
          coverage_acquisition_ref?: string | null
          coverage_decided_at?: string | null
          coverage_decided_by?: string | null
          coverage_evaluation?: Json | null
          coverage_justification?: string | null
          coverage_revision?: number
          coverage_scope?: string
          created_at?: string
          decision_note?: string | null
          factual_correspondence_ref?: string | null
          fragment_id?: string
          id?: string
          interpretation_id?: string | null
          knowledge_pack_id?: string
          knowledge_pack_version?: string
          knowledge_version_id?: string
          organization_id?: string
          proposed_by?: Database["public"]["Enums"]["mapping_proposer"]
          proposer_model_id?: string | null
          status?: Database["public"]["Enums"]["mapping_status"]
          supersedes_mapping_id?: string | null
          target_ref?: string
          target_type?: Database["public"]["Enums"]["mapping_target_type"]
          updated_at?: string
          validated_at?: string | null
          validated_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fragment_mappings_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fragment_mappings_organization_id_assessment_id_fkey"
            columns: ["organization_id", "assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "fragment_mappings_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "fragment_mappings_organization_id_fragment_id_fkey"
            columns: ["organization_id", "fragment_id"]
            isOneToOne: false
            referencedRelation: "evidence_fragments"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "fragment_mappings_organization_id_interpretation_id_fkey"
            columns: ["organization_id", "interpretation_id"]
            isOneToOne: false
            referencedRelation: "fragment_interpretations"
            referencedColumns: ["organization_id", "id"]
          },
          {
            foreignKeyName: "fragment_mappings_supersedes_mapping_id_fkey"
            columns: ["supersedes_mapping_id"]
            isOneToOne: false
            referencedRelation: "fragment_mappings"
            referencedColumns: ["id"]
          },
        ]
      }
      information_need_states: {
        Row: {
          assessment_id: string
          created_at: string
          detail: Json | null
          evaluation_run_id: string | null
          id: string
          need_ref: string
          organization_id: string
          state: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          created_at?: string
          detail?: Json | null
          evaluation_run_id?: string | null
          id?: string
          need_ref: string
          organization_id: string
          state: string
          updated_at?: string
        }
        Update: {
          assessment_id?: string
          created_at?: string
          detail?: Json | null
          evaluation_run_id?: string | null
          id?: string
          need_ref?: string
          organization_id?: string
          state?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "information_need_states_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "information_need_states_evaluation_run_id_fkey"
            columns: ["evaluation_run_id"]
            isOneToOne: false
            referencedRelation: "evaluation_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "information_need_states_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      interventions: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          assessment_id: string
          case_id: string
          created_at: string
          finding_id: string | null
          id: string
          organization_id: string
          recommendation_candidate_id: string | null
          selection_note: string | null
          status: Database["public"]["Enums"]["intervention_status"]
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          assessment_id: string
          case_id: string
          created_at?: string
          finding_id?: string | null
          id?: string
          organization_id: string
          recommendation_candidate_id?: string | null
          selection_note?: string | null
          status?: Database["public"]["Enums"]["intervention_status"]
          title: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          assessment_id?: string
          case_id?: string
          created_at?: string
          finding_id?: string | null
          id?: string
          organization_id?: string
          recommendation_candidate_id?: string | null
          selection_note?: string | null
          status?: Database["public"]["Enums"]["intervention_status"]
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "interventions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interventions_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interventions_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interventions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "interventions_recommendation_candidate_id_fkey"
            columns: ["recommendation_candidate_id"]
            isOneToOne: false
            referencedRelation: "recommendation_candidates"
            referencedColumns: ["id"]
          },
        ]
      }
      invitations: {
        Row: {
          accepted_at: string | null
          assignment_id: string | null
          created_at: string
          created_by: string | null
          expires_at: string | null
          id: string
          organization_id: string
          respondent_id: string
          status: Database["public"]["Enums"]["invitation_status"]
          token_hash: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          assignment_id?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          organization_id: string
          respondent_id: string
          status?: Database["public"]["Enums"]["invitation_status"]
          token_hash: string
          updated_at?: string
        }
        Update: {
          accepted_at?: string | null
          assignment_id?: string | null
          created_at?: string
          created_by?: string | null
          expires_at?: string | null
          id?: string
          organization_id?: string
          respondent_id?: string
          status?: Database["public"]["Enums"]["invitation_status"]
          token_hash?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "invitations_assignment_id_fkey"
            columns: ["assignment_id"]
            isOneToOne: false
            referencedRelation: "assignments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "invitations_respondent_id_fkey"
            columns: ["respondent_id"]
            isOneToOne: false
            referencedRelation: "respondents"
            referencedColumns: ["id"]
          },
        ]
      }
      knowledge_versions: {
        Row: {
          checksum: string
          created_at: string
          id: string
          identifier: string
          published_at: string | null
          status: Database["public"]["Enums"]["knowledge_version_status"]
          updated_at: string
          version: string
        }
        ComputedFields: never
        Insert: {
          checksum: string
          created_at?: string
          id?: string
          identifier: string
          published_at?: string | null
          status?: Database["public"]["Enums"]["knowledge_version_status"]
          updated_at?: string
          version: string
        }
        Update: {
          checksum?: string
          created_at?: string
          id?: string
          identifier?: string
          published_at?: string | null
          status?: Database["public"]["Enums"]["knowledge_version_status"]
          updated_at?: string
          version?: string
        }
        Relationships: []
      }
      learning_candidates: {
        Row: {
          applied_to_master: boolean
          assessment_id: string | null
          case_id: string
          created_at: string
          created_by: string | null
          detail: Json | null
          id: string
          knowledge_version_id: string
          organization_id: string
          source_id: string | null
          source_table: string
          statement: string
          status: string
          updated_at: string
          validation_id: string | null
        }
        ComputedFields: never
        Insert: {
          applied_to_master?: boolean
          assessment_id?: string | null
          case_id: string
          created_at?: string
          created_by?: string | null
          detail?: Json | null
          id?: string
          knowledge_version_id: string
          organization_id: string
          source_id?: string | null
          source_table: string
          statement: string
          status?: string
          updated_at?: string
          validation_id?: string | null
        }
        Update: {
          applied_to_master?: boolean
          assessment_id?: string | null
          case_id?: string
          created_at?: string
          created_by?: string | null
          detail?: Json | null
          id?: string
          knowledge_version_id?: string
          organization_id?: string
          source_id?: string | null
          source_table?: string
          statement?: string
          status?: string
          updated_at?: string
          validation_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "learning_candidates_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_candidates_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_candidates_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_candidates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "learning_candidates_validation_id_fkey"
            columns: ["validation_id"]
            isOneToOne: false
            referencedRelation: "validations"
            referencedColumns: ["id"]
          },
        ]
      }
      memberships: {
        Row: {
          created_at: string
          id: string
          organization_id: string
          role: Database["public"]["Enums"]["membership_role"]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          organization_id: string
          role?: Database["public"]["Enums"]["membership_role"]
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["membership_role"]
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "memberships_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      observation_evidence: {
        Row: {
          created_at: string
          evidence_id: string
          id: string
          observation_id: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_id: string
          id?: string
          observation_id: string
          organization_id: string
        }
        Update: {
          created_at?: string
          evidence_id?: string
          id?: string
          observation_id?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "observation_evidence_evidence_id_fkey"
            columns: ["evidence_id"]
            isOneToOne: false
            referencedRelation: "evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "observation_evidence_observation_id_fkey"
            columns: ["observation_id"]
            isOneToOne: false
            referencedRelation: "observations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "observation_evidence_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      observations: {
        Row: {
          assessment_id: string
          created_at: string
          id: string
          organization_id: string
          respondent_id: string | null
          source_response_id: string | null
          updated_at: string
          value: NonNullable<Json>
          variable_ref: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          created_at?: string
          id?: string
          organization_id: string
          respondent_id?: string | null
          source_response_id?: string | null
          updated_at?: string
          value: NonNullable<Json>
          variable_ref: string
        }
        Update: {
          assessment_id?: string
          created_at?: string
          id?: string
          organization_id?: string
          respondent_id?: string | null
          source_response_id?: string | null
          updated_at?: string
          value?: NonNullable<Json>
          variable_ref?: string
        }
        Relationships: [
          {
            foreignKeyName: "observations_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "observations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "observations_respondent_id_fkey"
            columns: ["respondent_id"]
            isOneToOne: false
            referencedRelation: "respondents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "observations_source_response_id_fkey"
            columns: ["source_response_id"]
            isOneToOne: false
            referencedRelation: "responses"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          created_at: string
          id: string
          name: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      prescriptive_decisions: {
        Row: {
          actor: string
          assessment_id: string
          contract_id: string
          contract_version: string
          created_at: string
          emission_decision: string
          finding_id: string
          id: string
          organization_id: string
          payload: NonNullable<Json>
          prior_decision_ref: string | null
          request_id: string
        }
        ComputedFields: never
        Insert: {
          actor: string
          assessment_id: string
          contract_id?: string
          contract_version?: string
          created_at?: string
          emission_decision?: string
          finding_id: string
          id?: string
          organization_id: string
          payload: NonNullable<Json>
          prior_decision_ref?: string | null
          request_id: string
        }
        Update: {
          actor?: string
          assessment_id?: string
          contract_id?: string
          contract_version?: string
          created_at?: string
          emission_decision?: string
          finding_id?: string
          id?: string
          organization_id?: string
          payload?: NonNullable<Json>
          prior_decision_ref?: string | null
          request_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "prescriptive_decisions_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescriptive_decisions_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescriptive_decisions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "prescriptive_decisions_prior_decision_ref_fkey"
            columns: ["prior_decision_ref"]
            isOneToOne: false
            referencedRelation: "prescriptive_decisions"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_assessment_reviews: {
        Row: {
          assessment_id: string
          authority_id: string
          capability_id: string
          created_at: string
          decision: string
          id: string
          note: string
          organization_id: string
          reviewer_user_id: string
          version_id: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          authority_id: string
          capability_id: string
          created_at?: string
          decision: string
          id?: string
          note: string
          organization_id: string
          reviewer_user_id: string
          version_id: string
        }
        Update: {
          assessment_id?: string
          authority_id?: string
          capability_id?: string
          created_at?: string
          decision?: string
          id?: string
          note?: string
          organization_id?: string
          reviewer_user_id?: string
          version_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_assessment_reviews_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_assessment_reviews_authority_id_fkey"
            columns: ["authority_id"]
            isOneToOne: false
            referencedRelation: "professional_authorities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_assessment_reviews_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_assessment_reviews_version_id_fkey"
            columns: ["version_id"]
            isOneToOne: false
            referencedRelation: "professional_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_assessments: {
        Row: {
          assessment_id: string
          authority_id: string
          capability_id: string
          conclusion: string | null
          created_at: string
          evaluation_id: string
          evaluator_user_id: string
          evidence_ids: string[]
          id: string
          justification: string
          knowledge_version_id: string
          limitations: string
          organization_id: string
          origin: string
          pending_information: string
          previous_version_id: string | null
          response_ids: string[]
          review_state: string
          source_date: string
          source_snapshot: NonNullable<Json>
          sources: string
          state: string
          uncertainty: string
          valid_until: string
          version: number
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          authority_id: string
          capability_id: string
          conclusion?: string | null
          created_at?: string
          evaluation_id: string
          evaluator_user_id: string
          evidence_ids?: string[]
          id?: string
          justification: string
          knowledge_version_id: string
          limitations: string
          organization_id: string
          origin?: string
          pending_information: string
          previous_version_id?: string | null
          response_ids?: string[]
          review_state?: string
          source_date: string
          source_snapshot: NonNullable<Json>
          sources: string
          state: string
          uncertainty: string
          valid_until: string
          version: number
        }
        Update: {
          assessment_id?: string
          authority_id?: string
          capability_id?: string
          conclusion?: string | null
          created_at?: string
          evaluation_id?: string
          evaluator_user_id?: string
          evidence_ids?: string[]
          id?: string
          justification?: string
          knowledge_version_id?: string
          limitations?: string
          organization_id?: string
          origin?: string
          pending_information?: string
          previous_version_id?: string | null
          response_ids?: string[]
          review_state?: string
          source_date?: string
          source_snapshot?: NonNullable<Json>
          sources?: string
          state?: string
          uncertainty?: string
          valid_until?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "professional_assessments_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_assessments_authority_id_fkey"
            columns: ["authority_id"]
            isOneToOne: false
            referencedRelation: "professional_authorities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_assessments_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_assessments_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_assessments_previous_version_id_fkey"
            columns: ["previous_version_id"]
            isOneToOne: true
            referencedRelation: "professional_assessments"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_authorities: {
        Row: {
          approval_reference: string
          assessment_id: string | null
          authority_type: string
          capability_ids: string[]
          created_at: string
          evaluator_user_id: string
          governance_authority_id: string
          id: string
          issued_by: string
          organization_id: string
          valid_from: string
          valid_until: string
        }
        ComputedFields: never
        Insert: {
          approval_reference: string
          assessment_id?: string | null
          authority_type?: string
          capability_ids: string[]
          created_at?: string
          evaluator_user_id: string
          governance_authority_id: string
          id?: string
          issued_by: string
          organization_id: string
          valid_from: string
          valid_until: string
        }
        Update: {
          approval_reference?: string
          assessment_id?: string | null
          authority_type?: string
          capability_ids?: string[]
          created_at?: string
          evaluator_user_id?: string
          governance_authority_id?: string
          id?: string
          issued_by?: string
          organization_id?: string
          valid_from?: string
          valid_until?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_authorities_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_authorities_governance_authority_id_fkey"
            columns: ["governance_authority_id"]
            isOneToOne: false
            referencedRelation: "professional_governance_authorities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_authorities_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_authority_events: {
        Row: {
          actor_user_id: string
          authority_id: string
          created_at: string
          event_type: string
          governance_authority_id: string
          id: string
          note: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          actor_user_id: string
          authority_id: string
          created_at?: string
          event_type?: string
          governance_authority_id: string
          id?: string
          note: string
          organization_id: string
        }
        Update: {
          actor_user_id?: string
          authority_id?: string
          created_at?: string
          event_type?: string
          governance_authority_id?: string
          id?: string
          note?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_authority_events_authority_id_fkey"
            columns: ["authority_id"]
            isOneToOne: true
            referencedRelation: "professional_authorities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_authority_events_governance_authority_id_fkey"
            columns: ["governance_authority_id"]
            isOneToOne: false
            referencedRelation: "professional_governance_authorities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "professional_authority_events_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      professional_governance_authorities: {
        Row: {
          approval_reference: string
          created_at: string
          id: string
          user_id: string
          valid_from: string
          valid_until: string
        }
        ComputedFields: never
        Insert: {
          approval_reference: string
          created_at?: string
          id?: string
          user_id: string
          valid_from: string
          valid_until: string
        }
        Update: {
          approval_reference?: string
          created_at?: string
          id?: string
          user_id?: string
          valid_from?: string
          valid_until?: string
        }
        Relationships: []
      }
      professional_governance_revocations: {
        Row: {
          approval_reference: string
          authority_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          approval_reference: string
          authority_id: string
          created_at?: string
          id?: string
        }
        Update: {
          approval_reference?: string
          authority_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "professional_governance_revocations_authority_id_fkey"
            columns: ["authority_id"]
            isOneToOne: true
            referencedRelation: "professional_governance_authorities"
            referencedColumns: ["id"]
          },
        ]
      }
      recommendation_candidates: {
        Row: {
          assessment_id: string
          case_id: string
          content_status: string
          created_at: string
          decided_at: string | null
          decided_by: string | null
          decision_note: string | null
          detail: Json | null
          finding_id: string | null
          id: string
          mapping_status: string
          organization_id: string
          recommendation_ref: string
          status: Database["public"]["Enums"]["recommendation_selection_status"]
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assessment_id: string
          case_id: string
          content_status?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          detail?: Json | null
          finding_id?: string | null
          id?: string
          mapping_status?: string
          organization_id: string
          recommendation_ref: string
          status?: Database["public"]["Enums"]["recommendation_selection_status"]
          title?: string | null
          updated_at?: string
        }
        Update: {
          assessment_id?: string
          case_id?: string
          content_status?: string
          created_at?: string
          decided_at?: string | null
          decided_by?: string | null
          decision_note?: string | null
          detail?: Json | null
          finding_id?: string | null
          id?: string
          mapping_status?: string
          organization_id?: string
          recommendation_ref?: string
          status?: Database["public"]["Enums"]["recommendation_selection_status"]
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "recommendation_candidates_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recommendation_candidates_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recommendation_candidates_finding_id_fkey"
            columns: ["finding_id"]
            isOneToOne: false
            referencedRelation: "findings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "recommendation_candidates_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      respondents: {
        Row: {
          created_at: string
          created_by: string | null
          display_name: string | null
          email: string | null
          id: string
          organization_id: string
          role_label: string | null
          status: Database["public"]["Enums"]["respondent_status"]
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          organization_id: string
          role_label?: string | null
          status?: Database["public"]["Enums"]["respondent_status"]
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          display_name?: string | null
          email?: string | null
          id?: string
          organization_id?: string
          role_label?: string | null
          status?: Database["public"]["Enums"]["respondent_status"]
          updated_at?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "respondents_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      responses: {
        Row: {
          acquisition_ref: string
          assessment_id: string
          created_at: string
          id: string
          organization_id: string
          payload: NonNullable<Json>
          respondent_id: string | null
          submitted_by: string | null
        }
        ComputedFields: never
        Insert: {
          acquisition_ref: string
          assessment_id: string
          created_at?: string
          id?: string
          organization_id: string
          payload: NonNullable<Json>
          respondent_id?: string | null
          submitted_by?: string | null
        }
        Update: {
          acquisition_ref?: string
          assessment_id?: string
          created_at?: string
          id?: string
          organization_id?: string
          payload?: NonNullable<Json>
          respondent_id?: string | null
          submitted_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "responses_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "responses_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "responses_respondent_id_fkey"
            columns: ["respondent_id"]
            isOneToOne: false
            referencedRelation: "respondents"
            referencedColumns: ["id"]
          },
        ]
      }
      semantic_qa_attempts: {
        Row: {
          contradiction_count: number | null
          corpus_checksum: string
          created_at: string
          discarded_count: number | null
          document_id: string
          evidence_id: string | null
          execution_id: string
          file_sha256: string | null
          id: string
          model: string | null
          organization_id: string | null
          outcome: string
          prompt_version: string | null
          provider: string | null
          rejection_reason: string | null
          result_summary: Json | null
          run_id: string | null
          text_sha256: string | null
          user_id: string
          verified_count: number | null
        }
        ComputedFields: never
        Insert: {
          contradiction_count?: number | null
          corpus_checksum: string
          created_at?: string
          discarded_count?: number | null
          document_id: string
          evidence_id?: string | null
          execution_id: string
          file_sha256?: string | null
          id?: string
          model?: string | null
          organization_id?: string | null
          outcome: string
          prompt_version?: string | null
          provider?: string | null
          rejection_reason?: string | null
          result_summary?: Json | null
          run_id?: string | null
          text_sha256?: string | null
          user_id: string
          verified_count?: number | null
        }
        Update: {
          contradiction_count?: number | null
          corpus_checksum?: string
          created_at?: string
          discarded_count?: number | null
          document_id?: string
          evidence_id?: string | null
          execution_id?: string
          file_sha256?: string | null
          id?: string
          model?: string | null
          organization_id?: string | null
          outcome?: string
          prompt_version?: string | null
          provider?: string | null
          rejection_reason?: string | null
          result_summary?: Json | null
          run_id?: string | null
          text_sha256?: string | null
          user_id?: string
          verified_count?: number | null
        }
        Relationships: []
      }
      semantic_qa_authorizations: {
        Row: {
          active: boolean
          authorization_reference: string
          corpus_checksum: string
          corpus_version: string
          created_at: string
          execution_id: string
          organization_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          authorization_reference: string
          corpus_checksum: string
          corpus_version: string
          created_at?: string
          execution_id: string
          organization_id: string
        }
        Update: {
          active?: boolean
          authorization_reference?: string
          corpus_checksum?: string
          corpus_version?: string
          created_at?: string
          execution_id?: string
          organization_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "semantic_qa_authorizations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      synthetic_qa_ingestion_authorizations: {
        Row: {
          active: boolean
          authorization_reference: string
          created_at: string
          organization_id: string
          rule_set_version: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          authorization_reference: string
          created_at?: string
          organization_id: string
          rule_set_version: string
        }
        Update: {
          active?: boolean
          authorization_reference?: string
          created_at?: string
          organization_id?: string
          rule_set_version?: string
        }
        Relationships: [
          {
            foreignKeyName: "synthetic_qa_ingestion_authorizations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: true
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      transformation_decisions: {
        Row: {
          created_at: string
          decided_by: string
          decision: string
          id: string
          modified_action: string | null
          note: string
          organization_id: string
          proposal_key: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_by: string
          decision: string
          id?: string
          modified_action?: string | null
          note: string
          organization_id: string
          proposal_key: string
        }
        Update: {
          created_at?: string
          decided_by?: string
          decision?: string
          id?: string
          modified_action?: string | null
          note?: string
          organization_id?: string
          proposal_key?: string
        }
        Relationships: [
          {
            foreignKeyName: "transformation_decisions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      validation_evidence: {
        Row: {
          created_at: string
          evidence_id: string
          id: string
          organization_id: string
          validation_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          evidence_id: string
          id?: string
          organization_id: string
          validation_id: string
        }
        Update: {
          created_at?: string
          evidence_id?: string
          id?: string
          organization_id?: string
          validation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "validation_evidence_evidence_id_fkey"
            columns: ["evidence_id"]
            isOneToOne: false
            referencedRelation: "evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_evidence_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_evidence_validation_id_fkey"
            columns: ["validation_id"]
            isOneToOne: false
            referencedRelation: "validations"
            referencedColumns: ["id"]
          },
        ]
      }
      validation_requirement_cases: {
        Row: {
          created_at: string
          critical_assistance: boolean
          evidence_id: string | null
          executor_respondent_id: string
          id: string
          note: string | null
          occurred_at: string
          organization_id: string
          outcome: Database["public"]["Enums"]["validation_case_outcome"]
          registered_by: string | null
          sequence_index: number
          validation_requirement_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          critical_assistance?: boolean
          evidence_id?: string | null
          executor_respondent_id: string
          id?: string
          note?: string | null
          occurred_at?: string
          organization_id: string
          outcome: Database["public"]["Enums"]["validation_case_outcome"]
          registered_by?: string | null
          sequence_index: number
          validation_requirement_id: string
        }
        Update: {
          created_at?: string
          critical_assistance?: boolean
          evidence_id?: string | null
          executor_respondent_id?: string
          id?: string
          note?: string | null
          occurred_at?: string
          organization_id?: string
          outcome?: Database["public"]["Enums"]["validation_case_outcome"]
          registered_by?: string | null
          sequence_index?: number
          validation_requirement_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "validation_requirement_cases_evidence_id_fkey"
            columns: ["evidence_id"]
            isOneToOne: false
            referencedRelation: "evidence"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_requirement_cases_executor_respondent_id_fkey"
            columns: ["executor_respondent_id"]
            isOneToOne: false
            referencedRelation: "respondents"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_requirement_cases_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_requirement_cases_validation_requirement_id_fkey"
            columns: ["validation_requirement_id"]
            isOneToOne: false
            referencedRelation: "validation_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      validation_requirements: {
        Row: {
          activity_id: string | null
          activity_ref: string | null
          assessment_id: string
          case_id: string
          created_at: string
          created_by: string | null
          definition: string
          definition_source: string
          detail: Json | null
          engine_version: string
          id: string
          intervention_id: string
          knowledge_pack_id: string
          knowledge_pack_version: string
          knowledge_version_id: string
          organization_id: string
          primary_executor_respondent_id: string | null
          required_case_count: number | null
          requirement_ref: string | null
          status: Database["public"]["Enums"]["validation_requirement_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          activity_id?: string | null
          activity_ref?: string | null
          assessment_id: string
          case_id: string
          created_at?: string
          created_by?: string | null
          definition: string
          definition_source: string
          detail?: Json | null
          engine_version: string
          id?: string
          intervention_id: string
          knowledge_pack_id: string
          knowledge_pack_version: string
          knowledge_version_id: string
          organization_id: string
          primary_executor_respondent_id?: string | null
          required_case_count?: number | null
          requirement_ref?: string | null
          status?: Database["public"]["Enums"]["validation_requirement_status"]
          updated_at?: string
        }
        Update: {
          activity_id?: string | null
          activity_ref?: string | null
          assessment_id?: string
          case_id?: string
          created_at?: string
          created_by?: string | null
          definition?: string
          definition_source?: string
          detail?: Json | null
          engine_version?: string
          id?: string
          intervention_id?: string
          knowledge_pack_id?: string
          knowledge_pack_version?: string
          knowledge_version_id?: string
          organization_id?: string
          primary_executor_respondent_id?: string | null
          required_case_count?: number | null
          requirement_ref?: string | null
          status?: Database["public"]["Enums"]["validation_requirement_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "validation_requirements_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_requirements_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_requirements_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_requirements_intervention_id_fkey"
            columns: ["intervention_id"]
            isOneToOne: false
            referencedRelation: "interventions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_requirements_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_requirements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validation_requirements_primary_executor_respondent_id_fkey"
            columns: ["primary_executor_respondent_id"]
            isOneToOne: false
            referencedRelation: "respondents"
            referencedColumns: ["id"]
          },
        ]
      }
      validations: {
        Row: {
          activity_id: string | null
          assessment_id: string
          case_id: string
          created_at: string
          decision_reason: string | null
          detail: Json | null
          engine_version: string
          evaluation_run_id: string | null
          id: string
          intervention_id: string
          knowledge_version_id: string
          organization_id: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: Database["public"]["Enums"]["validation_status"]
          updated_at: string
          validation_requirement_id: string | null
        }
        ComputedFields: never
        Insert: {
          activity_id?: string | null
          assessment_id: string
          case_id: string
          created_at?: string
          decision_reason?: string | null
          detail?: Json | null
          engine_version: string
          evaluation_run_id?: string | null
          id?: string
          intervention_id: string
          knowledge_version_id: string
          organization_id: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["validation_status"]
          updated_at?: string
          validation_requirement_id?: string | null
        }
        Update: {
          activity_id?: string | null
          assessment_id?: string
          case_id?: string
          created_at?: string
          decision_reason?: string | null
          detail?: Json | null
          engine_version?: string
          evaluation_run_id?: string | null
          id?: string
          intervention_id?: string
          knowledge_version_id?: string
          organization_id?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: Database["public"]["Enums"]["validation_status"]
          updated_at?: string
          validation_requirement_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "validations_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validations_assessment_id_fkey"
            columns: ["assessment_id"]
            isOneToOne: false
            referencedRelation: "assessments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validations_case_id_fkey"
            columns: ["case_id"]
            isOneToOne: false
            referencedRelation: "cases"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validations_evaluation_run_id_fkey"
            columns: ["evaluation_run_id"]
            isOneToOne: false
            referencedRelation: "evaluation_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validations_intervention_id_fkey"
            columns: ["intervention_id"]
            isOneToOne: false
            referencedRelation: "interventions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validations_knowledge_version_id_fkey"
            columns: ["knowledge_version_id"]
            isOneToOne: false
            referencedRelation: "knowledge_versions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "validations_validation_requirement_id_fkey"
            columns: ["validation_requirement_id"]
            isOneToOne: false
            referencedRelation: "validation_requirements"
            referencedColumns: ["id"]
          },
        ]
      }
      variable_evaluations: {
        Row: {
          created_at: string
          detail: Json | null
          evaluation_run_id: string
          id: string
          organization_id: string
          state: string
          variable_ref: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: Json | null
          evaluation_run_id: string
          id?: string
          organization_id: string
          state: string
          variable_ref: string
        }
        Update: {
          created_at?: string
          detail?: Json | null
          evaluation_run_id?: string
          id?: string
          organization_id?: string
          state?: string
          variable_ref?: string
        }
        Relationships: [
          {
            foreignKeyName: "variable_evaluations_evaluation_run_id_fkey"
            columns: ["evaluation_run_id"]
            isOneToOne: false
            referencedRelation: "evaluation_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "variable_evaluations_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      approved_coverage_components: {
        Args: {
          _acquisition: string
          _capability: string
          _knowledge: string
          _version: string
        }
        Returns: Json
      }
      bootstrap_organization: { Args: { _name?: string }; Returns: string }
      epar_assert_authority: {
        Args: {
          _assessment: string
          _authority: string
          _capability: string
          _organization: string
        }
        Returns: undefined
      }
      epar_governance_id: { Args: Record<PropertyKey, never>; Returns: string }
      grant_professional_authority: {
        Args: {
          _approval: string
          _assessment: string
          _capabilities: string[]
          _evaluator: string
          _from: string
          _organization: string
          _until: string
        }
        Returns: string
      }
      register_professional_assessment: {
        Args: {
          _assessment: string
          _body: Json
          _capability: string
          _organization: string
        }
        Returns: string
      }
      review_professional_assessment: {
        Args: {
          _assessment: string
          _authority: string
          _capability: string
          _decision: string
          _note: string
          _organization: string
          _version: string
        }
        Returns: string
      }
      revoke_fragment_mapping: {
        Args: { _mapping_id: string; _note: string }
        Returns: undefined
      }
      revoke_professional_authority: {
        Args: { _authority: string; _note: string }
        Returns: string
      }
      set_fragment_mapping_coverage: {
        Args: {
          _acquisition_ref: string
          _justification: string
          _mapping_id: string
          _scope: string
        }
        Returns: undefined
      }
      set_structured_acquisition_coverage: {
        Args: { _declaration: Json }
        Returns: Json
      }
      set_structured_fragment_coverage: {
        Args: { _declaration: Json }
        Returns: Json
      }
      validate_fragment_mapping: {
        Args: {
          _basis: Database["public"]["Enums"]["mapping_admission_basis"]
          _decision: Database["public"]["Enums"]["mapping_status"]
          _mapping_id: string
          _note: string
          _rule_ref: string
        }
        Returns: undefined
      }
    }
    Enums: {
      assessment_type: "BASELINE" | "REASSESSMENT" | "FOLLOW_UP"
      assignment_scope_type:
        | "DOMAIN"
        | "CAPABILITY"
        | "INFORMATION_NEED"
        | "SECTION"
      assignment_status:
        | "PENDING"
        | "IN_PROGRESS"
        | "COMPLETED"
        | "DELEGATED"
        | "REVOKED"
      audit_event_type:
        | "FINDING_CREATED"
        | "FINDING_REVIEWED"
        | "FINDING_CONFIRMED"
        | "FINDING_DISMISSED"
        | "FINDING_SUPERSEDED"
        | "RECOMMENDATION_SELECTED"
        | "RECOMMENDATION_REJECTED"
        | "INTERVENTION_CREATED"
        | "ACTIVITY_STATE_CHANGED"
        | "DELIVERABLE_REGISTERED"
        | "ACTIVITY_MARKED_DONE"
        | "VALIDATION_REQUIREMENT_REGISTERED"
        | "VALIDATION_CASE_REGISTERED"
        | "VALIDATION_DECIDED"
        | "FOLLOW_UP_STARTED"
        | "FOLLOW_UP_DECIDED"
        | "REASSESSMENT_STARTED"
        | "SNAPSHOT_CREATED"
        | "LEARNING_CANDIDATE_CREATED"
        | "FRAGMENT_MAPPING_PROPOSED"
        | "FRAGMENT_MAPPING_VALIDATED"
        | "FRAGMENT_MAPPING_REJECTED"
        | "FRAGMENT_MAPPING_SUPERSEDED"
        | "EXTRACTION_SUPERSEDED"
        | "DOCUMENT_OBSERVATION_ADMITTED"
        | "DOCUMENT_OBSERVATION_INVALIDATED"
        | "FRAGMENT_MAPPING_COVERAGE_DECIDED"
        | "FINDING_SUPPORT_WITHDRAWN"
        | "SYNTHETIC_DOCUMENT_PROCESSED"
      evaluation_run_status:
        | "PENDING"
        | "PROCESSING"
        | "PROCESSED"
        | "FAILED"
        | "NEEDS_REVIEW"
      evaluation_run_trigger:
        | "RESPONSE_ACCEPTED"
        | "EVIDENCE_ADDED"
        | "OBSERVATION_UPDATED"
        | "CONTRADICTION_RESOLVED"
        | "MANUAL_REEVALUATION"
        | "REASSESSMENT_STARTED"
        | "VALIDATION_COMPLETED"
      evidence_source:
        | "HUMAN_RESPONDENT"
        | "DOCUMENT"
        | "SYSTEM_RECORD"
        | "OBSERVED_EXECUTION"
      execution_state:
        | "PENDING"
        | "EXECUTING"
        | "DELIVERABLE_PRODUCED"
        | "VALIDATED"
        | "FOLLOW_UP"
        | "CONSOLIDATED"
        | "NEEDS_ADJUSTMENT"
      extraction_status:
        | "PENDING"
        | "PROCESSING"
        | "COMPLETED"
        | "FAILED"
        | "SUPERSEDED"
      finding_lifecycle_state:
        | "CANDIDATE"
        | "NEEDS_REVIEW"
        | "CONFIRMED"
        | "SUPERSEDED"
        | "DISMISSED"
      finding_polarity: "ADVERSE" | "STRENGTH"
      follow_up_outcome: "OPEN" | "CONSOLIDATED" | "NEEDS_ADJUSTMENT"
      intervention_status: "PROPOSED" | "ACCEPTED" | "IN_EXECUTION"
      invitation_status: "PENDING" | "ACCEPTED" | "EXPIRED" | "REVOKED"
      knowledge_version_status:
        | "DRAFT"
        | "VALIDATED"
        | "PUBLISHED"
        | "SUPERSEDED"
      mapping_admission_basis: "GOVERNED_RULE" | "HUMAN_VALIDATION"
      mapping_proposer: "AI" | "HUMAN" | "DETERMINISTIC_RULE"
      mapping_status: "CANDIDATE" | "VALIDATED" | "REJECTED" | "SUPERSEDED"
      mapping_target_type:
        | "ACQUISITION"
        | "INFORMATION_NEED"
        | "VARIABLE"
        | "EVIDENCE_CRITERION"
      membership_role: "OWNER" | "ADMIN" | "MEMBER"
      recommendation_selection_status: "CANDIDATE" | "SELECTED" | "REJECTED"
      respondent_status: "INVITED" | "ACTIVE" | "REVOKED"
      validation_case_outcome: "CORRECT" | "INCORRECT"
      validation_requirement_status:
        | "VALIDATION_REQUIREMENT_NOT_EXPLICIT"
        | "PENDING"
        | "IN_PROGRESS"
        | "SATISFIED"
        | "NOT_SATISFIED"
      validation_status:
        | "PENDING"
        | "IN_REVIEW"
        | "VALIDATED"
        | "NOT_VALIDATED"
        | "INSUFFICIENT_EVIDENCE"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      assessment_type: ["BASELINE", "REASSESSMENT", "FOLLOW_UP"],
      assignment_scope_type: [
        "DOMAIN",
        "CAPABILITY",
        "INFORMATION_NEED",
        "SECTION",
      ],
      assignment_status: [
        "PENDING",
        "IN_PROGRESS",
        "COMPLETED",
        "DELEGATED",
        "REVOKED",
      ],
      audit_event_type: [
        "FINDING_CREATED",
        "FINDING_REVIEWED",
        "FINDING_CONFIRMED",
        "FINDING_DISMISSED",
        "FINDING_SUPERSEDED",
        "RECOMMENDATION_SELECTED",
        "RECOMMENDATION_REJECTED",
        "INTERVENTION_CREATED",
        "ACTIVITY_STATE_CHANGED",
        "DELIVERABLE_REGISTERED",
        "ACTIVITY_MARKED_DONE",
        "VALIDATION_REQUIREMENT_REGISTERED",
        "VALIDATION_CASE_REGISTERED",
        "VALIDATION_DECIDED",
        "FOLLOW_UP_STARTED",
        "FOLLOW_UP_DECIDED",
        "REASSESSMENT_STARTED",
        "SNAPSHOT_CREATED",
        "LEARNING_CANDIDATE_CREATED",
        "FRAGMENT_MAPPING_PROPOSED",
        "FRAGMENT_MAPPING_VALIDATED",
        "FRAGMENT_MAPPING_REJECTED",
        "FRAGMENT_MAPPING_SUPERSEDED",
        "EXTRACTION_SUPERSEDED",
        "DOCUMENT_OBSERVATION_ADMITTED",
        "DOCUMENT_OBSERVATION_INVALIDATED",
        "FRAGMENT_MAPPING_COVERAGE_DECIDED",
        "FINDING_SUPPORT_WITHDRAWN",
        "SYNTHETIC_DOCUMENT_PROCESSED",
      ],
      evaluation_run_status: [
        "PENDING",
        "PROCESSING",
        "PROCESSED",
        "FAILED",
        "NEEDS_REVIEW",
      ],
      evaluation_run_trigger: [
        "RESPONSE_ACCEPTED",
        "EVIDENCE_ADDED",
        "OBSERVATION_UPDATED",
        "CONTRADICTION_RESOLVED",
        "MANUAL_REEVALUATION",
        "REASSESSMENT_STARTED",
        "VALIDATION_COMPLETED",
      ],
      evidence_source: [
        "HUMAN_RESPONDENT",
        "DOCUMENT",
        "SYSTEM_RECORD",
        "OBSERVED_EXECUTION",
      ],
      execution_state: [
        "PENDING",
        "EXECUTING",
        "DELIVERABLE_PRODUCED",
        "VALIDATED",
        "FOLLOW_UP",
        "CONSOLIDATED",
        "NEEDS_ADJUSTMENT",
      ],
      extraction_status: [
        "PENDING",
        "PROCESSING",
        "COMPLETED",
        "FAILED",
        "SUPERSEDED",
      ],
      finding_lifecycle_state: [
        "CANDIDATE",
        "NEEDS_REVIEW",
        "CONFIRMED",
        "SUPERSEDED",
        "DISMISSED",
      ],
      finding_polarity: ["ADVERSE", "STRENGTH"],
      follow_up_outcome: ["OPEN", "CONSOLIDATED", "NEEDS_ADJUSTMENT"],
      intervention_status: ["PROPOSED", "ACCEPTED", "IN_EXECUTION"],
      invitation_status: ["PENDING", "ACCEPTED", "EXPIRED", "REVOKED"],
      knowledge_version_status: [
        "DRAFT",
        "VALIDATED",
        "PUBLISHED",
        "SUPERSEDED",
      ],
      mapping_admission_basis: ["GOVERNED_RULE", "HUMAN_VALIDATION"],
      mapping_proposer: ["AI", "HUMAN", "DETERMINISTIC_RULE"],
      mapping_status: ["CANDIDATE", "VALIDATED", "REJECTED", "SUPERSEDED"],
      mapping_target_type: [
        "ACQUISITION",
        "INFORMATION_NEED",
        "VARIABLE",
        "EVIDENCE_CRITERION",
      ],
      membership_role: ["OWNER", "ADMIN", "MEMBER"],
      recommendation_selection_status: ["CANDIDATE", "SELECTED", "REJECTED"],
      respondent_status: ["INVITED", "ACTIVE", "REVOKED"],
      validation_case_outcome: ["CORRECT", "INCORRECT"],
      validation_requirement_status: [
        "VALIDATION_REQUIREMENT_NOT_EXPLICIT",
        "PENDING",
        "IN_PROGRESS",
        "SATISFIED",
        "NOT_SATISFIED",
      ],
      validation_status: [
        "PENDING",
        "IN_REVIEW",
        "VALIDATED",
        "NOT_VALIDATED",
        "INSUFFICIENT_EVIDENCE",
      ],
    },
  },
} as const
