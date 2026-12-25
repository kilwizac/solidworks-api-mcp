---
type: property
interface: IWizardHoleFeatureData2
member: HoleFit
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
readonly: false
---

# IWizardHoleFeatureData2.HoleFit

Gets or sets the Hole Wizard feature fit information.

## Signature

```csharp
System.Int32 HoleFit {get; set;}
```

## Return Value

Fit information as defined by swWzdHoleScrewClearanceTypes_e

## Remarks

When this property is changed, the diameter of the Hole Wizard feature is changed as per the database. This property applies to counterbore and countersink Hole Wizard features only.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
