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

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
