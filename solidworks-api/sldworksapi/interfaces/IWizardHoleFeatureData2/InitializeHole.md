---
type: method
interface: IWizardHoleFeatureData2
member: InitializeHole
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features]
---

# IWizardHoleFeatureData2.InitializeHole

Initializes a newly created Hole Wizard feature data object.

## Signature

```csharp
void InitializeHole(System.Int32 GenericHoleType, System.Int32 StdIndex, System.Int32 FastnerType, System.String SSize, System.Int32 EndType)
```

## Parameters

- `GenericHoleType` (System.Int32): Hole type as defined in swWzdGeneralHoleTypes_e
- `StdIndex` (System.Int32): Standard as defined in swWzdHoleStandards_e
- `FastnerType` (System.Int32): Screw type as defined in swWzdHoleStandardFastenerTypes_e
- `SSize` (System.String): Size of the hole
- `EndType` (System.Int32): End type as defined in swEndConditions_e

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
