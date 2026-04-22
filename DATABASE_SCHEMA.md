# Database Schema: Medical Network MVP

The database is designed to handle users (Doctors, Patients, Insurer Staff), appointments, and medical records.

## Entities and Relationships

### 1. Users
Base table for authentication and shared profile data.
- `id`: UUID (PK)
- `email`: String (Unique)
- `hashed_password`: String
- `full_name`: String
- `role`: Enum (DOCTOR, PATIENT, INSURER, ADMIN)
- `is_active`: Boolean

### 2. Insurers
The entities that provide the catalog of doctors and handle payments.
- `id`: UUID (PK)
- `name`: String
- `api_key`: String (for catalog sync)

### 3. Doctors
Extends User with professional details.
- `id`: UUID (PK, FK to Users)
- `insurer_id`: UUID (FK to Insurers)
- `specialty`: String
- `license_number`: String
- `bio`: Text
- `latitude`: Float
- `longitude`: Float
- `address`: String
- `price_per_consultation`: Decimal
- `is_available`: Boolean

### 4. Patients
Extends User with health-related details.
- `id`: UUID (PK, FK to Users)
- `insurer_id`: UUID (FK to Insurers)
- `policy_number`: String
- `birth_date`: Date

### 5. Appointments
Connects Patients and Doctors.
- `id`: UUID (PK)
- `doctor_id`: UUID (FK to Doctors)
- `patient_id`: UUID (FK to Patients)
- `start_time`: DateTime
- `end_time`: DateTime
- `status`: Enum (PENDING, CONFIRMED, CANCELLED, COMPLETED)
- `payment_status`: Enum (UNPAID, PAID)
- `payment_id`: String (Reference to external payment gateway)

### 6. MedicalRecords (Expediente)
Clinical history and visit notes.
- `id`: UUID (PK)
- `appointment_id`: UUID (FK to Appointments, Unique)
- `patient_id`: UUID (FK to Patients)
- `doctor_id`: UUID (FK to Doctors)
- `diagnosis`: Text
- `treatment`: Text
- `notes`: Text
- `created_at`: DateTime

## Geo-Location Strategy
For the MVP, we will use `latitude` and `longitude` fields. To scale, we can migrate to **PostGIS** for optimized spatial queries (e.g., "Find all doctors within 5km").

## Workflow
1. **Insurer** provides the catalog (Sync via API or Admin panel).
2. **Patient** searches by specialty/location and books an appointment.
3. **Patient** pays for the appointment.
4. **Doctor** updates the **MedicalRecord** after the consultation.
5. **Insurer** accesses records/payment status for reconciliation.
