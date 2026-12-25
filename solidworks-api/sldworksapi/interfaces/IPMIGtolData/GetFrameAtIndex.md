---
type: method
interface: IPMIGtolData
member: GetFrameAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIGtolData.GetFrameAtIndex

Gets the data of the frame at the specified index of this PMI Gtol.

## Signature

```csharp
System.Object GetFrameAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Zero-based index of the frame to get

## Return Value

IPMIFrameData

## Remarks

Use IPMIGtolData::GetFrameCount to determine Index.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
