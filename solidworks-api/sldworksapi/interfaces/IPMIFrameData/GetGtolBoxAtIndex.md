---
type: method
interface: IPMIFrameData
member: GetGtolBoxAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# IPMIFrameData.GetGtolBoxAtIndex

Gets the specified tolerance box in this Gtol frame.

## Signature

```csharp
System.Object GetGtolBoxAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0 <= Gtol frame box index <= 2

## Return Value

IPMIGtolBoxData

## Remarks

Use IPMIFrameData::GetGtolBoxCount to determine Index.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [IAnnotation::GetPMIData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IAnnotation~GetPMIData.html)
