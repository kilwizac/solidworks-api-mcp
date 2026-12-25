---
type: property
interface: IPMIDatumFeature
member: Label
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions, features]
readonly: false
---

# IPMIDatumFeature.Label

Gets the non-numeric label of this PMI datum.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.String Label {get; set;}
```

## Return Value

Datum label

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
