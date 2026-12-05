# JanSwar — Software Requirements

**Document Version:** 0.1  
**Project:** JanSwar  
**Status:** Initial Draft

## 1. Introduction

JanSwar is a multilingual, offline-first grievance redressal and public accountability platform designed for Gram Panchayats.

The platform aims to make reporting rural grievances accessible, simplify administrative complaint management, and improve public visibility of significant community issues.

## 2. User Groups

### 2.1 Citizens
Residents who report grievances, provide supporting information and track complaint progress.

### 2.2 Gram Panchayat Officials
Authorized personnel who receive, categorize, assign, manage and resolve complaints.

### 2.3 Journalists and Media Organizations
Registered media representatives who receive alerts about significant public-interest issues and investigate them independently.

### 2.4 System Administrators
Authorized personnel responsible for platform configuration, user management and system operations.

## 3. Functional Requirements

### A. Citizen Grievance Management

- FR-01: Citizens shall be able to register grievances.
- FR-02: Citizens shall be able to select an appropriate complaint category.
- FR-03: Citizens shall be able to provide descriptions and supporting evidence.
- FR-04: Citizens shall be able to track complaint status.
- FR-05: Citizens shall receive confirmation after successful server registration.
- FR-06: Citizens shall be able to receive updates regarding their complaints.

### B. Offline Accessibility

- FR-07: Citizens shall be able to prepare and save complaints without an active internet connection.
- FR-08: The system shall maintain a queue of complaints awaiting synchronization.
- FR-09: The system shall synchronize pending complaints when connectivity becomes available.
- FR-10: The system shall prevent duplicate submissions during synchronization.
- FR-11: The interface shall clearly distinguish locally saved complaints from officially registered complaints.

### C. Multilingual and Voice Interaction

- FR-12: The platform shall support multiple Indian languages.
- FR-13: Citizens shall be able to provide complaints using speech input.
- FR-14: The platform shall provide audio guidance and text-to-speech functionality.
- FR-15: The interface shall minimize dependence on manual typing.
- FR-16: Language support shall be considered across complaint submission, navigation and status tracking.

### D. Accessibility and User Experience

- FR-17: The platform shall provide icon-driven navigation.
- FR-18: The interface shall use clear visual indicators and simple instructions.
- FR-19: Important information shall be communicated through appropriate visual and audio feedback.
- FR-20: The platform shall accommodate users with limited reading and writing abilities.

### E. Geographical Identification

- FR-21: Citizens shall be able to identify the location of a reported issue.
- FR-22: The platform shall support geographical identification using GPS where available.
- FR-23: Citizens shall have an alternative manual location-selection method.
- FR-24: Location information shall help officials identify and address reported problems.

### F. Community Participation

- FR-25: Citizens shall be able to support existing complaints.
- FR-26: The system shall identify repeated complaints concerning the same or related issues.
- FR-27: The platform shall provide appropriate visibility into community-supported issues.
- FR-28: Public visibility shall respect citizen privacy and consent.

### G. Intelligent Issue Monitoring

- FR-29: The system shall evaluate the significance of reported issues.
- FR-30: Issue assessment shall consider severity, duration, geographical spread and community impact.
- FR-31: The system shall account for vulnerable populations and critical public-service concerns.
- FR-32: The platform shall support configurable issue severity levels.

### H. Panchayat Administration

- FR-33: Authorized officials shall be able to view received complaints.
- FR-34: Officials shall be able to categorize and assign complaints.
- FR-35: Officials shall be able to update complaint status.
- FR-36: Officials shall be able to record actions and resolution details.
- FR-37: The system shall maintain a history of complaint updates and administrative actions.

### I. Media Alert and Investigation

- FR-38: The system shall identify significant public-interest issues.
- FR-39: Registered media organizations shall receive alerts based on configured significance criteria.
- FR-40: Journalists shall have access to an overview of significant issues.
- FR-41: Authorized journalists shall be able to access additional investigation information subject to privacy and consent controls.
- FR-42: The system shall distinguish citizen-reported claims, official responses and independently verified findings.
- FR-43: Journalists shall retain editorial independence.

## 4. Non-Functional Requirements

- NFR-01: The platform should remain usable under unreliable network conditions.
- NFR-02: The interface should be responsive across desktop and mobile devices.
- NFR-03: The platform should prioritize usability and accessibility.
- NFR-04: Personal information and complaint evidence must be protected.
- NFR-05: Access to administrative and investigative information must be appropriately controlled.
- NFR-06: Complaint updates and administrative actions should be traceable.
- NFR-07: The system should be maintainable and scalable.
- NFR-08: Synchronization should be reliable and handle network interruptions gracefully.

## 5. Guiding Principles

1. Accessibility before complexity.
2. Offline-first functionality.
3. Privacy by design.
4. Transparency and accountability.
5. Inclusive multilingual interaction.
6. Responsible use of automation and AI.
7. Human oversight in important decisions.

## 6. Open Decisions

The following areas require further research and discussion:

- Final list of supported languages.
- Speech recognition and translation technologies.
- Complaint severity assessment methodology.
- Media alert thresholds and notification channels.
- Citizen consent and data-sharing mechanisms.
- Authentication and authorization approach.
- Database and backend architecture.
- Deployment and hosting strategy.

## 7. Document Status

This document represents the initial requirements draft. Requirements may be refined as research, stakeholder analysis and system design progress.
