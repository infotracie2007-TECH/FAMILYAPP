# Google Sheets Database Schema

Use one Google Spreadsheet as the low-cost database for the first version of
the Family Heritage System. Share the spreadsheet with the Google service
account email used by the backend.

## `users`

| Column | Purpose |
| --- | --- |
| `id` | Backend-generated UUID |
| `phone` | Login phone number |
| `name` | Optional display name |
| `created_at` | ISO timestamp |

## `family_members`

| Column | Purpose |
| --- | --- |
| `id` | Backend-generated UUID |
| `owner_user_id` | User UUID that owns the record |
| `full_name` | Required family member name |
| `preferred_name` | Optional shorter name |
| `gender` | Optional gender value |
| `birth_date` | Optional date |
| `death_date` | Optional date |
| `birth_place` | Optional location |
| `biography` | Optional story text |
| `photo_url` | Optional hosted media URL |
| `created_at` | ISO timestamp |
| `updated_at` | ISO timestamp |

## `family_relationships`

| Column | Purpose |
| --- | --- |
| `id` | Backend-generated UUID |
| `owner_user_id` | User UUID that owns the relationship |
| `from_member_id` | Source family member UUID |
| `to_member_id` | Target family member UUID |
| `relationship_type` | `parent`, `child`, `spouse`, `sibling`, or `guardian` |
| `notes` | Optional notes |
| `created_at` | ISO timestamp |
