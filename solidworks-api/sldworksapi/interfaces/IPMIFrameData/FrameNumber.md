---
type: property
interface: IPMIFrameData
member: FrameNumber
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
readonly: false
---

# IPMIFrameData.FrameNumber

Gets the index of this Gtol frame.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Int32 FrameNumber {get; set;}
```

## Return Value

Zero-based index of this Gtol frame

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the IAnnotation::GetPMIData example.
