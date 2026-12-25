---
type: property
interface: IPMIFrameData
member: GeometricCharacteristic
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIFrameData.GeometricCharacteristic

Gets the geometric characteristic of this Gtol frame.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 GeometricCharacteristic {get; set;}
```

## Return Value

Geometric characteristic as defined in swGeometricCharacteristic_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
