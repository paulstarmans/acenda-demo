# Acenda CRM Extensions

[![ServiceNow](https://img.shields.io/badge/ServiceNow-Now%20Platform-green.svg)](https://www.servicenow.com/)
[![Fluent](https://img.shields.io/badge/Fluent-4.2.0-blue.svg)](https://docs.servicenow.com/csh?topicname=now-sdk.html)

A ServiceNow scoped application for Australian financial services organizations, providing comprehensive adviser compliance tracking, accreditation management, and regulatory reporting capabilities.

## 🚀 Overview

The Acenda CRM Extensions application enhances ServiceNow's Customer Service Management (CSM) capabilities with specialized features for Australian Financial Services Organizations (FSOs), focusing on:

- **Adviser Accreditation Tracking**: Product-level accreditation management with automated expiry notifications
- **RG271 Compliance**: Automated CPD (Continuing Professional Development) hour tracking and status management
- **Retention Management**: Enhanced adviser profile data with tier-based categorization
- **Distribution Analytics**: Comprehensive reporting on adviser performance and compliance

## 📋 Features

### 🎯 Core Functionality

- **Automated Compliance Monitoring**: Real-time CPD hour tracking with intelligent status calculations
- **Accreditation Lifecycle Management**: Complete oversight of adviser certifications from issue to expiry
- **Proactive Notifications**: Automated alerts for compliance officers and BDMs on status changes
- **Australian Regulatory Integration**: FAR number tracking and ASIC verification management
- **Tiered Adviser Management**: Bronze, Silver, Gold, and Platinum tier classifications

### 🔧 Technical Features

- **Fluent DSL Implementation**: Modern ServiceNow development using TypeScript-based DSL
- **Automated Business Rules**: Server-side logic for compliance calculations and notifications
- **Scheduled Jobs**: Daily automated status checks and email notifications
- **Custom UI Components**: Tailored forms and lists for Australian financial services workflows
- **Related List Integration**: Seamless integration with base CSM external staff records

## 🏗️ Architecture

### Tables

#### `x_snc_acenda_crm_e_adviser_accreditation`
Tracks product-level accreditations for individual advisers with automated status management.

**Key Fields:**
- `adviser`: Reference to service organization external staff
- `product_type`: Life Insurance, Income Protection, TPD, Trauma, Superannuation types
- `accreditation_date` / `expiry_date`: Certification validity period
- `status`: Active, Expiring Soon, Expired, Suspended
- `certificate_number`: Unique certification identifier
- `accrediting_body`: Issuing organization

#### `x_snc_acenda_crm_e_sn_csm_service_organization_external_staff`
Extension table for enhanced adviser profile data supporting Australian compliance requirements.

**Key Fields:**
- `u_far_number`: Financial Adviser Register number from ASIC
- `u_authority_level`: General Advice Only, Personal Advice variations, SMSF Specialist
- `u_cpd_hours_ytd` / `u_cpd_hours_required`: CPD tracking with configurable requirements
- `u_compliance_status`: Compliant, At Risk, Non-Compliant, Suspended
- `u_adviser_tier`: Bronze, Silver, Gold, Platinum classifications
- `u_last_asic_check`: Regulatory verification tracking

### Business Rules

#### Compliance Automation
- **CPD Compliance Status Calculator**: Automatically updates compliance status based on CPD hour completion
- **Set Expiring Soon Status**: Flags accreditations nearing expiry (30-day window)
- **Set Expired Status**: Automatically marks expired certifications

#### Notifications
- **Notify BDM on Compliance Status Change**: Sends automated emails to Business Development Managers when advisers become non-compliant or at-risk
- **Daily Accreditation Status Job**: Scheduled automation for daily compliance checking and notification dispatch

### Lists and Views
- **Adviser Accreditation List**: Comprehensive accreditation overview with filtering capabilities
- **Adviser Compliance View**: CPD and regulatory compliance dashboard
- **Alva Pennington Workspace View**: Specialized workspace for compliance management

## 🛠️ Installation

### Prerequisites
- ServiceNow instance with Customer Service Management plugin activated
- ServiceNow SDK and Fluent development environment
- Node.js 16+ for local development

### Deployment Steps

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd acenda-crm-extensions
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Connection**
   ```bash
   # Configure your ServiceNow instance connection
   now-cli configure
   ```

4. **Build and Deploy**
   ```bash
   npm run build
   npm run install
   ```

### Post-Installation Configuration

1. **Assign Roles**: Ensure appropriate users have access to the scoped application
2. **Configure Email Templates**: Customize notification templates for your organization
3. **Set CPD Requirements**: Adjust default CPD hour requirements per your compliance needs
4. **Import Sample Data**: Optionally load demonstration data for testing

## 📊 Usage

### For Compliance Officers

1. **Monitor Dashboard**: Use the Adviser Compliance View to oversee all adviser compliance statuses
2. **Manage Accreditations**: Track and update product-level certifications through the accreditation records
3. **Review Notifications**: Respond to automated alerts for advisers requiring attention

### For Business Development Managers

1. **Receive Alerts**: Automatic email notifications when advisers in your portfolio become non-compliant
2. **Track Performance**: Monitor adviser tier progression and compliance metrics
3. **Plan Interventions**: Use compliance data to proactively support struggling advisers

### For System Administrators

1. **Scheduled Jobs**: Monitor the daily accreditation status job execution
2. **Customize Rules**: Modify business rule logic to match organizational policies
3. **Extend Functionality**: Add additional fields or processes as requirements evolve

## 🔧 Configuration

### Customizable Settings

#### CPD Requirements
- Default requirement: 40 hours annually
- Configurable per adviser through `u_cpd_hours_required` field
- Threshold settings: 75% completion triggers "At Risk" status

#### Notification Timing
- Expiring Soon: 30 days before expiry (configurable in business rule)
- Daily job execution: 6:00 AM daily (adjustable in scheduled job)

#### Tier Criteria
- Bronze/Silver/Gold/Platinum classifications
- Customizable based on organizational requirements

## 🔒 Security & Compliance

### Access Control
- Scoped application security model
- Role-based access to sensitive compliance data
- Audit trail for all compliance status changes

### Data Protection
- Encrypted storage of sensitive adviser information
- GDPR-compliant data handling practices
- Secure API endpoints for external integrations

## 🛠️ Development

### Local Development Setup

```bash
# Install ServiceNow SDK
npm install -g @servicenow/cli

# Create development workspace
now-cli create project --template=scoped-app

# Start development server
npm run dev
```

### Code Structure

```
src/
├── fluent/                     # Fluent DSL metadata definitions
│   ├── business-rules/         # Automated compliance logic
│   ├── lists/                  # Custom list views
│   ├── tables/                 # Data model definitions
│   └── index.now.ts           # Main application entry point
└── server/                     # Server-side JavaScript modules
    ├── accreditation_status_logic.js
    ├── cpd_compliance_logic.js
    ├── daily_accreditation_status_job.js
    └── notify_bdm_on_compliance_status_change.js
```

### Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📈 Roadmap

### Upcoming Features
- **API Integrations**: Direct ASIC register validation
- **Advanced Analytics**: Predictive compliance modeling
- **Mobile App Support**: Native mobile compliance tracking
- **Bulk Import Tools**: Streamlined data migration utilities

### Enhancement Requests
- Integration with external CPD tracking systems
- Advanced reporting dashboards
- Automated compliance report generation
- Multi-currency support for international advisers

## 🐛 Troubleshooting

### Common Issues

#### Business Rules Not Triggering
- Verify table permissions and ACLs
- Check business rule conditions and timing
- Review server logs for execution errors

#### Notification Emails Not Sending
- Confirm email configuration in ServiceNow instance
- Validate recipient email addresses
- Check outbound email logs

#### Data Import Problems
- Verify field mappings and data types
- Check for required field violations
- Review transform map configurations

### Support Resources
- [ServiceNow Documentation](https://docs.servicenow.com/)
- [Fluent API Reference](https://docs.servicenow.com/csh?topicname=now-sdk.html)
- [Community Forums](https://community.servicenow.com/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE.md](LICENSE.md) file for details.

## 🤝 Support

For support and questions:
- **Email**: support@acenda.com.au
- **Documentation**: [Internal Wiki](https://wiki.acenda.com.au/crm-extensions)
- **Issues**: Use GitHub Issues for bug reports and feature requests

---

**Built with ❤️ for Australian Financial Services Organizations**

*Ensuring compliance excellence through intelligent automation*