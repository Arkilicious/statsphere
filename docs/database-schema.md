# STATSPHERE — Relational Database Blueprint

This is the target PostgreSQL logical schema. It is a blueprint, not a claim that production PostgreSQL tables or institutional data already exist.

## Conventions
- UUID primary keys unless a domain identifier must remain human-readable.
- created_at, updated_at and created_by on mutable business records.
- UTC timestamps; academic session labels are explicit domain values.
- Foreign keys and database constraints enforce ownership and referential integrity.
- Sensitive fields are minimized, encrypted where appropriate and never returned by public endpoints.
- Academic events and approvals retain history; do not overwrite official results without a traceable correction record.

## Identity and authorization
- users(id, email, phone, password_hash_or_identity_provider_id, display_name, account_status, email_verified_at, last_login_at)
- roles(id, code, name, description)
- permissions(id, code, description)
- user_roles(id, user_id, role_id, scope_type, scope_id, assigned_by, starts_at, ends_at)
- role_permissions(role_id, permission_id)
- user_consents(id, user_id, purpose, policy_version, granted_at, withdrawn_at)
- audit_logs(id, actor_user_id, action, resource_type, resource_id, before_json, after_json, ip_hash, user_agent_summary, created_at)

## Institutional structure
- institutions(id, name)
- faculties(id, institution_id, name)
- departments(id, faculty_id, name, slug, contact_email, public_profile_json)
- programmes(id, department_id, code, name, award, duration_years, status)
- academic_sessions(id, label, starts_on, ends_on, status)
- semesters(id, academic_session_id, name, sequence, starts_on, ends_on, status)
- academic_rulesets(id, programme_id, version, effective_from_session_id, grading_scale_json, standing_rules_json, approved_by, approved_at)

## Student and staff registry
- students(id, user_id, department_id, programme_id, matric_number, admission_year, admission_type, current_level, status, profile_visibility)
- student_biodata(student_id, date_of_birth, gender, state_of_origin, phone, address_json) — restricted fields
- student_status_history(id, student_id, old_status, new_status, reason, effective_at, changed_by)
- staff(id, user_id, department_id, staff_number, staff_category, job_title, status)
- lecturer_profiles(staff_id, academic_rank, qualifications_json, research_interests, office_location)
- staff_assignments(id, staff_id, responsibility, starts_at, ends_at)
- alumni_profiles(id, user_id, former_student_id, graduation_year, profession, organization, designation, location, biography, public_profile_consent)

## Curriculum and academic records
- courses(id, programme_id, code, title, description, credit_units, level, semester_sequence, status)
- course_prerequisites(course_id, prerequisite_course_id)
- course_offerings(id, course_id, semester_id, lecturer_staff_id, capacity, status)
- course_registrations(id, student_id, course_offering_id, registered_at, status, approved_by)
- assessments(id, course_offering_id, title, assessment_type, maximum_score, weight, due_at)
- assessment_submissions(id, assessment_id, student_id, file_id, submitted_at, score, feedback)
- result_components(id, course_registration_id, component_code, raw_score, entered_by, entered_at, verified_by, verified_at)
- course_results(id, course_registration_id, total_score, grade_code, grade_point, credit_units, result_status, version, approved_by, approved_at)
- result_change_log(id, course_result_id, previous_version_json, new_version_json, reason, changed_by, approved_by, changed_at)
- semester_gpa_snapshots(id, student_id, semester_id, ruleset_id, attempted_units, earned_units, quality_points, gpa, calculation_version, calculated_at, approved_at)
- cumulative_academic_snapshots(id, student_id, through_semester_id, ruleset_id, attempted_units, earned_units, quality_points, cgpa, standing_code, calculation_version, calculated_at)
- academic_standing_history(id, student_id, semester_id, standing_code, rationale_json, ruleset_id, approved_by, effective_at)
- progression_decisions(id, student_id, from_level, to_level, decision, ruleset_id, approved_by, approved_at)

## Public achievement controls
- achievement_types(id, code, name, description)
- student_achievements(id, student_id, achievement_type_id, academic_session_id, evidence_json, approval_status, approved_by, approved_at)
- public_recognition_consents(id, student_id, scope, consented_at, withdrawn_at)
- leaderboard_publications(id, period_label, level, published_by, published_at, visibility_policy_version)
- leaderboard_entries(id, publication_id, student_id, rank, approved_indicator, achievement_id)

## Learning, content and research
- resources(id, owner_user_id, title, description, category, course_id, level, publication_year, visibility, moderation_status, file_id, created_at)
- resource_keywords(resource_id, keyword)
- resource_download_events(id, resource_id, user_id, created_at)
- research_publications(id, title, abstract, publication_type, subject_area, methodology, publication_date, doi, external_url, status, submitted_by, approved_by, approved_at)
- publication_authors(id, publication_id, user_id, author_order, author_name_snapshot, affiliation_snapshot)
- thesis_records(id, student_id, supervisor_staff_id, title, abstract, year, file_id, status, approved_by)
- citations(id, publication_id, citation_style, citation_text)
- files(id, owner_user_id, storage_key, original_name, media_type, byte_size, checksum, scan_status, visibility, created_at)

## Learning management
- course_pages(id, course_offering_id, overview, learning_objectives_json)
- course_materials(id, course_offering_id, resource_id, week_number, published_at)
- quizzes(id, course_offering_id, title, settings_json, published_at)
- quiz_questions(id, quiz_id, question_type, prompt, options_json, answer_key_private, points)
- quiz_attempts(id, quiz_id, student_id, started_at, submitted_at, score)
- assignment_submissions(id, assessment_id, student_id, file_id, submitted_at, status, feedback)

## Community and communication
- conversations(id, conversation_type, created_by, created_at)
- conversation_members(conversation_id, user_id, joined_at, last_read_at)
- messages(id, conversation_id, sender_user_id, body, attachment_file_id, created_at, edited_at, deleted_at)
- message_receipts(message_id, user_id, delivered_at, read_at)
- study_groups(id, title, description, course_id, level, created_by, visibility, status)
- study_group_members(group_id, user_id, membership_role, joined_at)
- discussion_threads(id, author_user_id, title, body, category, visibility, moderation_status, created_at)
- discussion_comments(id, thread_id, author_user_id, body, moderation_status, created_at)
- moderation_reports(id, reporter_user_id, resource_type, resource_id, reason, status, reviewed_by)

## Student Union, alumni and events
- leadership_terms(id, organization_type, department_id, starts_at, ends_at, status)
- leadership_positions(id, code, title, sort_order)
- leadership_members(id, term_id, position_id, user_id, biography, public_contact, photo_file_id)
- union_documents(id, title, document_type, file_id, published_by, published_at)
- alumni_events(id, title, description, starts_at, venue, registration_url, status)
- mentorship_profiles(id, user_id, mentor_status, interests_json, availability_json)
- mentorship_matches(id, mentor_user_id, mentee_user_id, focus, status, matched_at)

## Events, notices and careers
- announcements(id, title, body, audience_rules_json, published_by, published_at, expires_at)
- events(id, title, description, starts_at, ends_at, venue, organizer_user_id, status)
- event_registrations(id, event_id, user_id, status, registered_at)
- event_attendance(id, event_id, user_id, checked_in_at, checked_in_by)
- notifications(id, user_id, category, title, body, target_url, read_at, created_at)
- notification_preferences(user_id, category, in_app_enabled, email_enabled)
- opportunities(id, title, organization, opportunity_type, description, application_url, closes_at, submitted_by, verification_status)

## AI and statistical tools
- ai_conversations(id, user_id, title, created_at, retention_policy)
- ai_messages(id, conversation_id, role, content, citations_json, model_id, created_at)
- ai_usage_records(id, user_id, feature, input_tokens, output_tokens, cost_units, created_at)
- knowledge_documents(id, resource_id, chunking_version, access_policy_snapshot, indexing_status)
- knowledge_chunks(id, knowledge_document_id, chunk_index, content, embedding_ref, metadata_json)
- statistical_tool_sessions(id, user_id, tool_code, input_schema_version, input_json, output_json, created_at)

## Constraints and indexes
- Unique users.email (case-insensitive) and students.matric_number.
- Unique course code within programme and unique course registration per student/course offering.
- Score constraints: raw score >= 0 and <= assessment maximum; approved totals obey the active ruleset.
- Course units and grade points must be non-negative and bounded by approved policy.
- Index foreign keys and frequent filters: student_id, academic_session_id, semester_id, course_id, status, publication_date, moderation_status.
- Full-text indexes for approved public resources, research titles, abstracts and keywords.
- Conversation message index on (conversation_id, created_at).
- Audit log indexes on (resource_type, resource_id, created_at) and (actor_user_id, created_at).
- Enforce unique active academic ruleset per programme/session scope.
- Use transactions for result approval, GPA snapshot generation and progression decisions.
- Never calculate public rankings from unapproved results.
- Use row-level/object-level authorization in addition to UI visibility.
