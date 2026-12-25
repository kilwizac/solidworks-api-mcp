---
type: property
interface: IPMIDatumFeature
member: LeaderAnchorStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions, features]
readonly: false
---

# IPMIDatumFeature.LeaderAnchorStyle

Gets the PMI datum leader anchor style.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 LeaderAnchorStyle {get; set;}
```

## Return Value

PMI datum leader anchor style as defined in swPMIDatumAnchorStyle_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
