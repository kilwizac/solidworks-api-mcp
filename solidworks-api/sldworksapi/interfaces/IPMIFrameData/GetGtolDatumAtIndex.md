---
type: method
interface: IPMIFrameData
member: GetGtolDatumAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIFrameData.GetGtolDatumAtIndex

Gets the specified datum box in this Gtol frame.

## Signature

```csharp
System.Object GetGtolDatumAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0 <= Gtol frame datum index <= 2

## Return Value

IPMIGtolFrameDatum

## Remarks

Use IPMIFrameData::GetGtolDatumCount to determine Index.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
